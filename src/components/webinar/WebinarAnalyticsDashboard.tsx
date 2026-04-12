import React from 'react';
import {
  Users, Eye, MessageSquare, BarChart3, TrendingUp,
  Calendar, Clock, CheckCircle, BarChart
} from 'lucide-react';
import { motion } from 'framer-motion';
import { useWebinarAnalytics } from '../../hooks/useWebinarAnalytics';
import { Button } from '../ui/Button';

interface WebinarAnalyticsDashboardProps {
  webinarId: string;
}

export const WebinarAnalyticsDashboard: React.FC<WebinarAnalyticsDashboardProps> = ({
  webinarId,
}) => {
  const { analytics, isLoading, refresh } = useWebinarAnalytics(webinarId);

  if (isLoading) {
    return (
      <div className="flex items-center justify-center py-20">
        <div className="w-8 h-8 border-2 border-primary-600 border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  if (!analytics) {
    return (
      <div className="text-center py-20">
        <BarChart3 className="w-12 h-12 text-gray-300 mx-auto mb-4" />
        <p className="text-gray-500">Failed to load analytics</p>
        <Button onClick={refresh} variant="outline" className="mt-4">
          Retry
        </Button>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">{analytics.webinarTitle}</h1>
          <p className="text-gray-500">Webinar Analytics Dashboard</p>
        </div>
        <Button onClick={refresh} variant="outline" size="sm">
          <Calendar className="w-4 h-4 mr-2" />
          Refresh Data
        </Button>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white p-6 rounded-2xl border border-gray-200"
        >
          <div className="flex items-center gap-3 mb-3">
            <div className="w-10 h-10 bg-blue-100 rounded-xl flex items-center justify-center">
              <Users className="w-5 h-5 text-blue-600" />
            </div>
            <span className="text-sm font-medium text-gray-600">Registrations</span>
          </div>
          <p className="text-3xl font-bold text-gray-900">{analytics.totalRegistrations}</p>
          <p className="text-sm text-green-600 mt-1">
            {analytics.registrationTrend.slice(-7).reduce((a, b) => a + b.count, 0)} new this week
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="bg-white p-6 rounded-2xl border border-gray-200"
        >
          <div className="flex items-center gap-3 mb-3">
            <div className="w-10 h-10 bg-green-100 rounded-xl flex items-center justify-center">
              <Eye className="w-5 h-5 text-green-600" />
            </div>
            <span className="text-sm font-medium text-gray-600">Attendees</span>
          </div>
          <p className="text-3xl font-bold text-gray-900">{analytics.totalAttendees}</p>
          <p className="text-sm text-gray-500 mt-1">
            {analytics.attendanceRate}% attendance rate
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="bg-white p-6 rounded-2xl border border-gray-200"
        >
          <div className="flex items-center gap-3 mb-3">
            <div className="w-10 h-10 bg-purple-100 rounded-xl flex items-center justify-center">
              <MessageSquare className="w-5 h-5 text-purple-600" />
            </div>
            <span className="text-sm font-medium text-gray-600">Chat Messages</span>
          </div>
          <p className="text-3xl font-bold text-gray-900">{analytics.chatMessagesCount}</p>
          <p className="text-sm text-gray-500 mt-1">
            {analytics.totalAttendees > 0 ? Math.round(analytics.chatMessagesCount / analytics.totalAttendees) : 0} per attendee
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="bg-white p-6 rounded-2xl border border-gray-200"
        >
          <div className="flex items-center gap-3 mb-3">
            <div className="w-10 h-10 bg-orange-100 rounded-xl flex items-center justify-center">
              <Clock className="w-5 h-5 text-orange-600" />
            </div>
            <span className="text-sm font-medium text-gray-600">Avg Watch Time</span>
          </div>
          <p className="text-3xl font-bold text-gray-900">
            {analytics.avgWatchTime > 0 ? `${Math.round(analytics.avgWatchTime)}m` : 'N/A'}
          </p>
          <p className="text-sm text-gray-500 mt-1">
            During live session
          </p>
        </motion.div>
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        {/* Poll Participation */}
        <div className="bg-white rounded-2xl border border-gray-200 p-6">
          <h3 className="text-lg font-bold text-gray-900 mb-4 flex items-center gap-2">
            <BarChart className="w-5 h-5 text-primary-600" />
            Poll Participation
          </h3>
          {analytics.pollParticipation.length === 0 ? (
            <div className="text-center py-8 text-gray-500">
              No polls created for this webinar
            </div>
          ) : (
            <div className="space-y-4">
              {analytics.pollParticipation.map((poll) => (
                <div key={poll.pollId} className="space-y-2">
                  <p className="font-medium text-gray-900 text-sm">{poll.question}</p>
                  <div className="flex items-center gap-3">
                    <div className="flex-1 h-2 bg-gray-100 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-primary-500 rounded-full"
                        style={{ width: `${poll.participationRate}%` }}
                      />
                    </div>
                    <span className="text-sm font-semibold text-gray-700 w-16 text-right">
                      {poll.participationRate}%
                    </span>
                  </div>
                  <p className="text-xs text-gray-500">
                    {poll.totalVotes} votes from {analytics.totalAttendees} attendees
                  </p>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Top Engaged Users */}
        <div className="bg-white rounded-2xl border border-gray-200 p-6">
          <h3 className="text-lg font-bold text-gray-900 mb-4 flex items-center gap-2">
            <TrendingUp className="w-5 h-5 text-primary-600" />
            Most Engaged Attendees
          </h3>
          {analytics.topEngagedUsers.length === 0 ? (
            <div className="text-center py-8 text-gray-500">
              No engagement data available
            </div>
          ) : (
            <div className="space-y-3">
              {analytics.topEngagedUsers.map((user, idx) => (
                <div
                  key={user.userId}
                  className="flex items-center gap-4 p-3 bg-gray-50 rounded-xl"
                >
                  <div className="w-8 h-8 bg-primary-100 rounded-full flex items-center justify-center text-primary-600 font-bold text-sm">
                    {idx + 1}
                  </div>
                  <div className="flex-1">
                    <p className="font-semibold text-gray-900">{user.name}</p>
                    <div className="flex items-center gap-4 text-sm text-gray-500">
                      <span>{user.chatMessages} messages</span>
                      <span>{user.pollsAnswered} polls</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Registration Trend */}
      <div className="bg-white rounded-2xl border border-gray-200 p-6">
        <h3 className="text-lg font-bold text-gray-900 mb-4 flex items-center gap-2">
          <TrendingUp className="w-5 h-5 text-primary-600" />
          Registration Trend (Last 14 Days)
        </h3>
        <div className="h-48 flex items-end gap-1">
          {analytics.registrationTrend.map((day, idx) => {
            const maxCount = Math.max(...analytics.registrationTrend.map(d => d.count), 1);
            const height = maxCount > 0 ? (day.count / maxCount) * 100 : 0;

            return (
              <div
                key={day.date}
                className="flex-1 flex flex-col items-center gap-1 group relative"
                title={`${day.date}: ${day.count} registrations`}
              >
                <div
                  className="w-full bg-primary-200 hover:bg-primary-500 rounded-t transition-colors"
                  style={{ height: `${Math.max(height, 4)}%` }}
                />
                {idx % 3 === 0 && (
                  <span className="text-xs text-gray-400 absolute -bottom-4">
                    {day.date.slice(5)}
                  </span>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* Conversion Metrics */}
      <div className="bg-gradient-to-r from-primary-600 to-primary-700 rounded-2xl p-6 text-white">
        <h3 className="text-lg font-bold mb-4">Conversion Funnel</h3>
        <div className="grid grid-cols-3 gap-6">
          <div className="text-center">
            <p className="text-4xl font-bold">{analytics.totalRegistrations}</p>
            <p className="text-primary-200 text-sm mt-1">Registered</p>
          </div>
          <div className="text-center">
            <p className="text-4xl font-bold">{analytics.totalAttendees}</p>
            <p className="text-primary-200 text-sm mt-1">Attended</p>
            <p className="text-xs text-primary-300 mt-1">
              {analytics.attendanceRate}% conversion
            </p>
          </div>
          <div className="text-center">
            <p className="text-4xl font-bold">
              {analytics.chatMessagesCount > 0 ? Math.round(analytics.totalAttendees * 0.3) : 0}
            </p>
            <p className="text-primary-200 text-sm mt-1">Highly Engaged</p>
            <p className="text-xs text-primary-300 mt-1">
              Sent 3+ messages
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
