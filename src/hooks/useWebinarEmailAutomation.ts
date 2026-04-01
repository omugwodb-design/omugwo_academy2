import { useState, useEffect, useCallback } from 'react';
import { supabase } from '../lib/supabase';
import { useAuthStore } from '../stores/authStore';
import { toast } from 'react-hot-toast';

export interface EmailReminder {
  id: string;
  webinar_id: string;
  user_id: string;
  reminder_type: '24h' | '1h' | '15m' | 'custom';
  scheduled_at: string;
  is_sent: boolean;
  created_at: string;
}

export interface WebinarEmailTemplate {
  id: string;
  webinar_id: string;
  template_type: 'registration_confirmation' | 'reminder_24h' | 'reminder_1h' | 'reminder_15m' | 'follow_up' | 'replay_available';
  subject: string;
  body: string;
  is_enabled: boolean;
}

export function useWebinarEmailAutomation(webinarId: string) {
  const { user } = useAuthStore();
  const [reminders, setReminders] = useState<EmailReminder[]>([]);
  const [templates, setTemplates] = useState<WebinarEmailTemplate[]>([]);
  const [isLoading, setIsLoading] = useState(false);

  // Fetch email templates for webinar
  const fetchTemplates = useCallback(async () => {
    if (!webinarId) return;

    try {
      const { data, error } = await supabase
        .from('webinar_email_templates')
        .select('*')
        .eq('webinar_id', webinarId);

      if (error) throw error;
      setTemplates(data || []);
    } catch (err) {
      console.error('Error fetching email templates:', err);
    }
  }, [webinarId]);

  // Fetch user's reminders for this webinar
  const fetchReminders = useCallback(async () => {
    if (!user || !webinarId) return;

    try {
      const { data, error } = await supabase
        .from('webinar_email_reminders')
        .select('*')
        .eq('webinar_id', webinarId)
        .eq('user_id', user.id);

      if (error) throw error;
      setReminders(data || []);
    } catch (err) {
      console.error('Error fetching reminders:', err);
    }
  }, [user, webinarId]);

  // Set up automated reminders for a webinar
  const setupReminders = useCallback(async (webinarDate: string, webinarTime: string) => {
    if (!user || !webinarId) {
      toast.error('Please login to set up reminders');
      return;
    }

    setIsLoading(true);
    try {
      const webinarDateTime = new Date(`${webinarDate}T${webinarTime}`);
      const now = new Date();

      // Calculate reminder times
      const remindersToCreate = [
        {
          webinar_id: webinarId,
          user_id: user.id,
          reminder_type: '24h' as const,
          scheduled_at: new Date(webinarDateTime.getTime() - 24 * 60 * 60 * 1000).toISOString(),
        },
        {
          webinar_id: webinarId,
          user_id: user.id,
          reminder_type: '1h' as const,
          scheduled_at: new Date(webinarDateTime.getTime() - 60 * 60 * 1000).toISOString(),
        },
        {
          webinar_id: webinarId,
          user_id: user.id,
          reminder_type: '15m' as const,
          scheduled_at: new Date(webinarDateTime.getTime() - 15 * 60 * 1000).toISOString(),
        },
      ].filter(r => new Date(r.scheduled_at) > now); // Only create future reminders

      if (remindersToCreate.length === 0) {
        toast.success('Webinar is too soon for automated reminders');
        return;
      }

      // Delete existing reminders first
      await supabase
        .from('webinar_email_reminders')
        .delete()
        .eq('webinar_id', webinarId)
        .eq('user_id', user.id);

      // Create new reminders
      const { error } = await supabase
        .from('webinar_email_reminders')
        .insert(remindersToCreate);

      if (error) throw error;

      await fetchReminders();
      toast.success(`Set up ${remindersToCreate.length} email reminders`);
    } catch (err) {
      console.error('Error setting up reminders:', err);
      toast.error('Failed to set up reminders');
    } finally {
      setIsLoading(false);
    }
  }, [user, webinarId, fetchReminders]);

  // Cancel all reminders
  const cancelReminders = useCallback(async () => {
    if (!user || !webinarId) return;

    try {
      const { error } = await supabase
        .from('webinar_email_reminders')
        .delete()
        .eq('webinar_id', webinarId)
        .eq('user_id', user.id);

      if (error) throw error;

      setReminders([]);
      toast.success('Email reminders cancelled');
    } catch (err) {
      console.error('Error cancelling reminders:', err);
      toast.error('Failed to cancel reminders');
    }
  }, [user, webinarId]);

  // Update email template (admin only)
  const updateTemplate = useCallback(async (templateId: string, updates: Partial<WebinarEmailTemplate>) => {
    try {
      const { error } = await supabase
        .from('webinar_email_templates')
        .update(updates)
        .eq('id', templateId);

      if (error) throw error;

      await fetchTemplates();
      toast.success('Template updated');
    } catch (err) {
      console.error('Error updating template:', err);
      toast.error('Failed to update template');
    }
  }, [fetchTemplates]);

  useEffect(() => {
    fetchTemplates();
    fetchReminders();
  }, [fetchTemplates, fetchReminders]);

  return {
    reminders,
    templates,
    isLoading,
    setupReminders,
    cancelReminders,
    updateTemplate,
    hasReminders: reminders.length > 0,
    refresh: () => {
      fetchTemplates();
      fetchReminders();
    },
  };
}
