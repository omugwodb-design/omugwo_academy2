import React from 'react';
import { Bell, BellOff, Clock, Calendar, Check, Mail } from 'lucide-react';
import { motion } from 'framer-motion';
import { useWebinarEmailAutomation } from '../../hooks/useWebinarEmailAutomation';
import { Button } from '../ui/Button';

interface WebinarReminderSetupProps {
  webinarId: string;
  webinarDate: string;
  webinarTime: string;
  isRegistered: boolean;
}

export const WebinarReminderSetup: React.FC<WebinarReminderSetupProps> = ({
  webinarId,
  webinarDate,
  webinarTime,
  isRegistered,
}) => {
  const {
    reminders,
    isLoading,
    setupReminders,
    cancelReminders,
    hasReminders,
  } = useWebinarEmailAutomation(webinarId);

  if (!isRegistered) return null;

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-gradient-to-br from-primary-50 to-primary-100 border border-primary-200 rounded-xl p-4"
    >
      <div className="flex items-start gap-3">
        <div className="w-10 h-10 bg-primary-600 rounded-xl flex items-center justify-center text-white shrink-0">
          <Mail className="w-5 h-5" />
        </div>
        
        <div className="flex-1">
          <h4 className="font-bold text-gray-900">Email Reminders</h4>
          <p className="text-sm text-gray-600 mt-1">
            Get notified before the webinar starts so you don't miss it.
          </p>

          {hasReminders ? (
            <div className="mt-3 space-y-2">
              <div className="flex items-center gap-2 text-sm text-gray-700">
                <Check className="w-4 h-4 text-green-500" />
                <span>Reminders configured</span>
              </div>
              <div className="flex flex-wrap gap-2">
                {reminders.map((reminder) => (
                  <span
                    key={reminder.id}
                    className="inline-flex items-center gap-1 px-2 py-1 bg-white rounded-lg text-xs text-gray-600 border border-gray-200"
                  >
                    <Clock className="w-3 h-3" />
                    {reminder.reminder_type === '24h' && '24 hours before'}
                    {reminder.reminder_type === '1h' && '1 hour before'}
                    {reminder.reminder_type === '15m' && '15 minutes before'}
                  </span>
                ))}
              </div>
              <Button
                variant="outline"
                size="sm"
                onClick={cancelReminders}
                disabled={isLoading}
                className="mt-2"
              >
                <BellOff className="w-4 h-4 mr-2" />
                Cancel Reminders
              </Button>
            </div>
          ) : (
            <div className="mt-3">
              <div className="flex items-center gap-2 text-sm text-gray-500 mb-3">
                <Calendar className="w-4 h-4" />
                <span>We'll remind you at:</span>
              </div>
              <ul className="space-y-1 text-sm text-gray-600 mb-3 ml-6">
                <li>• 24 hours before</li>
                <li>• 1 hour before</li>
                <li>• 15 minutes before</li>
              </ul>
              <Button
                size="sm"
                onClick={() => setupReminders(webinarDate, webinarTime)}
                disabled={isLoading}
              >
                <Bell className="w-4 h-4 mr-2" />
                Set Up Reminders
              </Button>
            </div>
          )}
        </div>
      </div>
    </motion.div>
  );
};
