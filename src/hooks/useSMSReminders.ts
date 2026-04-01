import { useState, useCallback } from 'react';
import { supabase } from '../lib/supabase';
import { useAuthStore } from '../stores/authStore';
import { toast } from 'react-hot-toast';

export interface SMSReminder {
  id: string;
  webinar_id: string;
  user_id: string;
  phone_number: string;
  reminder_type: '24h' | '1h' | '15m';
  scheduled_at: string;
  is_sent: boolean;
  sent_at: string | null;
}

export function useSMSReminders(webinarId: string) {
  const { user } = useAuthStore();
  const [isLoading, setIsLoading] = useState(false);

  const setupSMSReminder = useCallback(async (
    phoneNumber: string,
    webinarDate: string,
    webinarTime: string
  ) => {
    if (!user) {
      toast.error('Please login to set up SMS reminders');
      return;
    }

    setIsLoading(true);
    try {
      const webinarDateTime = new Date(`${webinarDate}T${webinarTime}`);
      const now = new Date();

      // Create reminders
      const reminders = [
        {
          webinar_id: webinarId,
          user_id: user.id,
          phone_number: phoneNumber,
          reminder_type: '24h' as const,
          scheduled_at: new Date(webinarDateTime.getTime() - 24 * 60 * 60 * 1000).toISOString(),
        },
        {
          webinar_id: webinarId,
          user_id: user.id,
          phone_number: phoneNumber,
          reminder_type: '1h' as const,
          scheduled_at: new Date(webinarDateTime.getTime() - 60 * 60 * 1000).toISOString(),
        },
      ].filter(r => new Date(r.scheduled_at) > now);

      if (reminders.length === 0) {
        toast.success('Webinar is too soon for SMS reminders');
        return;
      }

      // Delete existing SMS reminders
      await supabase
        .from('webinar_sms_reminders')
        .delete()
        .eq('webinar_id', webinarId)
        .eq('user_id', user.id);

      // Create new reminders
      const { error } = await supabase
        .from('webinar_sms_reminders')
        .insert(reminders);

      if (error) throw error;

      toast.success(`SMS reminders set for ${reminders.length} times`);
    } catch (err) {
      console.error('Error setting up SMS reminders:', err);
      toast.error('Failed to set up SMS reminders');
    } finally {
      setIsLoading(false);
    }
  }, [user, webinarId]);

  const cancelSMSReminders = useCallback(async () => {
    if (!user) return;

    try {
      await supabase
        .from('webinar_sms_reminders')
        .delete()
        .eq('webinar_id', webinarId)
        .eq('user_id', user.id);

      toast.success('SMS reminders cancelled');
    } catch (err) {
      console.error('Error cancelling SMS reminders:', err);
    }
  }, [user, webinarId]);

  const validatePhoneNumber = useCallback((phone: string): boolean => {
    // Basic Nigerian phone number validation
    const regex = /^(\+234|0)[7-9][0-1][0-9]{8}$/;
    return regex.test(phone);
  }, []);

  return {
    isLoading,
    setupSMSReminder,
    cancelSMSReminders,
    validatePhoneNumber,
  };
}
