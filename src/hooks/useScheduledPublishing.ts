import { useState, useEffect, useCallback } from 'react';
import { supabase } from '../lib/supabase';
import { toast } from 'react-hot-toast';

export function useScheduledPublishing() {
  const [scheduledPages, setScheduledPages] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(false);

  const fetchScheduled = useCallback(async () => {
    setIsLoading(true);
    try {
      const { data, error } = await supabase
        .from('site_pages')
        .select('*')
        .not('scheduled_publish_at', 'is', null)
        .eq('status', 'draft')
        .order('scheduled_publish_at', { ascending: true });

      if (error) throw error;
      setScheduledPages(data || []);
    } catch (err) {
      console.error('Error fetching scheduled pages:', err);
    } finally {
      setIsLoading(false);
    }
  }, []);

  const schedulePublish = useCallback(async (pageId: string, publishAt: Date) => {
    try {
      const { error } = await supabase
        .from('site_pages')
        .update({ scheduled_publish_at: publishAt.toISOString() })
        .eq('id', pageId);

      if (error) throw error;

      toast.success(`Page scheduled for ${publishAt.toLocaleString()}`);
      await fetchScheduled();
    } catch (err) {
      console.error('Error scheduling:', err);
      toast.error('Failed to schedule');
    }
  }, [fetchScheduled]);

  const cancelSchedule = useCallback(async (pageId: string) => {
    try {
      await supabase
        .from('site_pages')
        .update({ scheduled_publish_at: null })
        .eq('id', pageId);

      await fetchScheduled();
      toast.success('Schedule cancelled');
    } catch (err) {
      console.error('Error cancelling schedule:', err);
    }
  }, [fetchScheduled]);

  useEffect(() => {
    fetchScheduled();
  }, [fetchScheduled]);

  return {
    scheduledPages,
    isLoading,
    schedulePublish,
    cancelSchedule,
    refresh: fetchScheduled,
  };
}
