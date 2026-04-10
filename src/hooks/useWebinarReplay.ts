import { useState, useEffect, useCallback } from 'react';
import { supabase } from '../lib/supabase';
import { useAuthStore } from '../stores/authStore';
import { toast } from 'react-hot-toast';

export interface WebinarReplay {
  id: string;
  webinar_id: string;
  video_url: string;
  thumbnail_url: string | null;
  duration_seconds: number;
  upload_status: 'pending' | 'uploading' | 'completed' | 'failed';
  uploaded_at: string | null;
  expires_at: string | null;
  view_count: number;
  is_public: boolean;
}

export function useWebinarReplay(webinarId: string, isHost: boolean = false) {
  const { user } = useAuthStore();
  const [replay, setReplay] = useState<WebinarReplay | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);

  const fetchReplay = useCallback(async () => {
    try {
      const { data, error } = await supabase
        .from('webinar_replays')
        .select('*')
        .eq('webinar_id', webinarId)
        .single();

      if (error && error.code !== 'PGRST116') throw error;

      setReplay(data || null);
    } catch (err) {
      console.error('Error fetching replay:', err);
    }
  }, [webinarId]);

  // Upload replay video
  const uploadReplay = useCallback(async (file: File) => {
    if (!isHost || !user) {
      toast.error('Only hosts can upload replays');
      return;
    }

    setIsLoading(true);
    setUploadProgress(0);

    try {
      // Validate file
      if (!file.type.startsWith('video/')) {
        toast.error('Please upload a video file');
        return;
      }

      if (file.size > 2 * 1024 * 1024 * 1024) { // 2GB limit
        toast.error('File size exceeds 2GB limit');
        return;
      }

      // Create replay record
      const { data: replayRecord, error: replayError } = await supabase
        .from('webinar_replays')
        .insert({
          webinar_id: webinarId,
          upload_status: 'uploading',
          view_count: 0,
          is_public: false,
        })
        .select('id, webinar_id, upload_status, view_count, is_public, created_at')
        .single();

      if (replayError) throw replayError;

      // Upload to storage
      const fileExt = file.name.split('.').pop();
      const filePath = `webinars/${webinarId}/replay-${Date.now()}.${fileExt}`;

      const { error: uploadError } = await supabase.storage
        .from('webinar-replays')
        .upload(filePath, file, {
          cacheControl: '3600',
          upsert: false,
          onUploadProgress: (progress) => {
            setUploadProgress(Math.round((progress.loaded / progress.total) * 100));
          },
        });

      if (uploadError) {
        await supabase
          .from('webinar_replays')
          .update({ upload_status: 'failed' })
          .eq('id', replayRecord.id);
        throw uploadError;
      }

      // Get public URL
      const { data: { publicUrl } } = supabase.storage
        .from('webinar-replays')
        .getPublicUrl(filePath);

      // Update replay record
      const { error: updateError } = await supabase
        .from('webinar_replays')
        .update({
          video_url: publicUrl,
          upload_status: 'completed',
          uploaded_at: new Date().toISOString(),
          expires_at: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString(), // 30 days
        })
        .eq('id', replayRecord.id);

      if (updateError) throw updateError;

      await fetchReplay();
      toast.success('Replay uploaded successfully!');
    } catch (err) {
      console.error('Error uploading replay:', err);
      toast.error('Failed to upload replay');
    } finally {
      setIsLoading(false);
      setUploadProgress(0);
    }
  }, [webinarId, isHost, user, fetchReplay]);

  // Auto-upload from streaming provider
  const autoUploadFromProvider = useCallback(async (streamKey: string) => {
    if (!isHost) return;

    try {
      // Call edge function to trigger auto-upload from provider
      const { data, error } = await supabase.functions.invoke('auto-upload-webinar-replay', {
        body: {
          webinarId,
          streamKey,
          provider: 'mux', // or cloudflare
        },
      });

      if (error) throw error;

      if (data?.success) {
        toast.success('Auto-upload initiated. Replay will be available shortly.');
        await fetchReplay();
      }
    } catch (err) {
      console.error('Error auto-uploading replay:', err);
    }
  }, [webinarId, isHost, fetchReplay]);

  // Update replay settings
  const updateSettings = useCallback(async (
    updates: Partial<Pick<WebinarReplay, 'is_public' | 'expires_at'>>
  ) => {
    if (!isHost || !replay) return;

    try {
      await supabase
        .from('webinar_replays')
        .update(updates)
        .eq('id', replay.id);

      await fetchReplay();
      toast.success('Settings updated');
    } catch (err) {
      console.error('Error updating settings:', err);
      toast.error('Failed to update settings');
    }
  }, [replay, isHost, fetchReplay]);

  // Track replay view
  const trackView = useCallback(async () => {
    if (!replay || !user) return;

    try {
      await supabase.rpc('increment_replay_views', { replay_id: replay.id });
    } catch (err) {
      console.error('Error tracking view:', err);
    }
  }, [replay, user]);

  // Delete replay
  const deleteReplay = useCallback(async () => {
    if (!isHost || !replay) return;

    try {
      // Extract path from URL
      const path = replay.video_url.split('/webinar-replays/')[1];
      if (path) {
        await supabase.storage.from('webinar-replays').remove([path]);
      }

      await supabase
        .from('webinar_replays')
        .delete()
        .eq('id', replay.id);

      setReplay(null);
      toast.success('Replay deleted');
    } catch (err) {
      console.error('Error deleting replay:', err);
      toast.error('Failed to delete replay');
    }
  }, [replay, isHost]);

  // Check if replay has expired
  const isExpired = useCallback((): boolean => {
    if (!replay?.expires_at) return false;
    return new Date() > new Date(replay.expires_at);
  }, [replay]);

  useEffect(() => {
    fetchReplay();

    // Subscribe to changes
    const subscription = supabase
      .channel(`webinar_replay:${webinarId}`)
      .on(
        'postgres_changes',
        {
          event: '*',
          schema: 'public',
          table: 'webinar_replays',
          filter: `webinar_id=eq.${webinarId}`,
        },
        () => {
          fetchReplay();
        }
      )
      .subscribe();

    return () => {
      subscription.unsubscribe();
    };
  }, [webinarId, fetchReplay]);

  return {
    replay,
    isLoading,
    uploadProgress,
    isExpired: isExpired(),
    uploadReplay,
    autoUploadFromProvider,
    updateSettings,
    trackView,
    deleteReplay,
    refresh: fetchReplay,
  };
}
