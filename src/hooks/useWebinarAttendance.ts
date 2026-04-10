import { useState, useEffect, useCallback } from 'react';
import { supabase } from '../lib/supabase';
import { useAuthStore } from '../stores/authStore';
import { toast } from 'react-hot-toast';

export interface AttendanceRecord {
  id: string;
  webinar_id: string;
  user_id: string;
  joined_at: string;
  left_at: string | null;
  watch_time_seconds: number;
  is_active: boolean;
}

export function useWebinarAttendance(webinarId: string) {
  const { user } = useAuthStore();
  const [attendance, setAttendance] = useState<AttendanceRecord | null>(null);
  const [isJoining, setIsJoining] = useState(false);

  // Mark attendance when joining webinar
  const joinWebinar = useCallback(async () => {
    if (!user || !webinarId) return;

    setIsJoining(true);
    try {
      const { data, error } = await supabase
        .from('webinar_attendance')
        .insert({
          webinar_id: webinarId,
          user_id: user.id,
          joined_at: new Date().toISOString(),
          is_active: true,
          watch_time_seconds: 0,
        })
        .select('id, webinar_id, user_id, joined_at, is_active, watch_time_seconds, left_at')
        .single();

      if (error) throw error;

      setAttendance(data);
      
      // Update registration to mark as attended
      await supabase
        .from('webinar_registrations')
        .update({ attended: true })
        .eq('webinar_id', webinarId)
        .eq('user_id', user.id);

    } catch (err) {
      console.error('Error joining webinar:', err);
    } finally {
      setIsJoining(false);
    }
  }, [user, webinarId]);

  // Leave webinar - update attendance record
  const leaveWebinar = useCallback(async () => {
    if (!attendance) return;

    try {
      const now = new Date();
      const joinedAt = new Date(attendance.joined_at);
      const watchTimeSeconds = Math.floor((now.getTime() - joinedAt.getTime()) / 1000);

      await supabase
        .from('webinar_attendance')
        .update({
          left_at: now.toISOString(),
          is_active: false,
          watch_time_seconds: watchTimeSeconds,
        })
        .eq('id', attendance.id);

    } catch (err) {
      console.error('Error leaving webinar:', err);
    }
  }, [attendance]);

  // Update watch time periodically while active
  useEffect(() => {
    if (!attendance?.is_active) return;

    const interval = setInterval(async () => {
      const now = new Date();
      const joinedAt = new Date(attendance.joined_at);
      const watchTimeSeconds = Math.floor((now.getTime() - joinedAt.getTime()) / 1000);

      await supabase
        .from('webinar_attendance')
        .update({ watch_time_seconds: watchTimeSeconds })
        .eq('id', attendance.id);
    }, 60000); // Update every minute

    return () => clearInterval(interval);
  }, [attendance]);

  return {
    attendance,
    isJoining,
    joinWebinar,
    leaveWebinar,
  };
}
