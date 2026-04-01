import React from 'react';
import {
  Users, GraduationCap, TrendingUp, Clock, BookOpen,
  MessageSquare, CheckCircle, BarChart3, Calendar
} from 'lucide-react';
import { motion } from 'framer-motion';
import { useCourseAnalytics } from '../../hooks/useCourseAnalytics';
import { Button } from '../ui/Button';
import { formatDuration } from '../../lib/utils';

interface CourseAnalyticsDashboardProps {
  courseId: string;
}

export const CourseAnalyticsDashboard: React.FC<CourseAnalyticsDashboardProps> = ({
  courseId,
}) => {
  const { analytics, isLoading, refresh } = useCourseAnalytics(courseId);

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
          <h1 className="text-2xl font-bold text-gray-900">{analytics.courseTitle}</h1>
          <p className="text-gray-500">Course Analytics Dashboard</p>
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
            <span className="text-sm font-medium text-gray-600">Total Students</span>
          </div>
          <p className="text-3xl font-bold text-gray-900">{analytics.totalStudents}</p>
          <p className="text-sm text-green-600 mt-1">
            {analytics.enrollmentTrend.slice(-7).reduce((a, b) => a + b.count, 0)} new this week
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
              <CheckCircle className="w-5 h-5 text-green-600" />
            </div>
            <span className="text-sm font-medium text-gray-600">Completion Rate</span>
          </div>
          <p className="text-3xl font-bold text-gray-900">{analytics.completionRate}%</p>
          <p className="text-sm text-gray-500 mt-1">
            {analytics.completedStudents} students completed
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
              <TrendingUp className="w-5 h-5 text-purple-600" />
            </div>
            <span className="text-sm font-medium text-gray-600">Avg Progress</span>
          </div>
          <p className="text-3xl font-bold text-gray-900">{analytics.averageProgress}%</p>
          <p className="text-sm text-gray-500 mt-1">
            Across all students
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
              <MessageSquare className="w-5 h-5 text-orange-600" />
            </div>
            <span className="text-sm font-medium text-gray-600">Engagement</span>
          </div>
          <p className="text-3xl font-bold text-gray-900">{analytics.engagementMetrics.totalDiscussions}</p>
          <p className="text-sm text-gray-500 mt-1">
            {analytics.engagementMetrics.activeStudents} active students
          </p>
        </motion.div>
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        {/* Lesson Completions */}
        <div className="bg-white rounded-2xl border border-gray-200 p-6">
          <h3 className="text-lg font-bold text-gray-900 mb-4 flex items-center gap-2">
            <BookOpen className="w-5 h-5 text-primary-600" />
            Lesson Completion Rates
          </h3>
          <div className="space-y-4">
            {analytics.lessonCompletions.map((lesson) => {
              const percentage = analytics.totalStudents > 0
                ? (lesson.completionCount / analytics.totalStudents) * 100
                : 0;

              return (
                <div key={lesson.lessonId} className="space-y-2">
                  <div className="flex items-center justify-between text-sm">
                    <span className="font-medium text-gray-900 truncate flex-1">
                      {lesson.lessonTitle}
                    </span>
                    <span className="text-gray-500 ml-4">
                      {lesson.completionCount}/{analytics.totalStudents}
                    </span>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="flex-1 h-2 bg-gray-100 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-primary-500 rounded-full transition-all duration-500"
                        style={{ width: `${percentage}%` }}
                      />
                    </div>
                    <span className="text-sm font-semibold text-gray-700 w-12 text-right">
                      {Math.round(percentage)}%
                    </span>
                  </div>
                  <p className="text-xs text-gray-500">
                    Avg watch time: {formatDuration(lesson.averageWatchTime)}
                  </p>
                </div>
              );
            })}
          </div>
        </div>

        {/* Assignment Stats */}
        <div className="bg-white rounded-2xl border border-gray-200 p-6">
          <h3 className="text-lg font-bold text-gray-900 mb-4 flex items-center gap-2">
            <GraduationCap className="w-5 h-5 text-primary-600" />
            Assignment Performance
          </h3>
          {analytics.assignmentStats.length === 0 ? (
            <div className="text-center py-8 text-gray-500">
              No assignments in this course
            </div>
          ) : (
            <div className="space-y-4">
              {analytics.assignmentStats.map((assignment) => (
                <div
                  key={assignment.assignmentId}
                  className="flex items-center justify-between p-4 bg-gray-50 rounded-xl"
                >
                  <div className="flex-1">
                    <p className="font-semibold text-gray-900">{assignment.title}</p>
                    <p className="text-sm text-gray-500">
                      {assignment.submissionCount} submissions
                    </p>
                  </div>
                  <div className="text-right">
                    {assignment.averageGrade > 0 ? (
                      <>
                        <p className="text-2xl font-bold text-gray-900">
                          {assignment.averageGrade}
                        </p>
                        <p className="text-xs text-gray-500">avg grade</p>
                      </>
                    ) : (
                      <p className="text-sm text-gray-500">Not graded</p>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Enrollment Trend */}
      <div className="bg-white rounded-2xl border border-gray-200 p-6">
        <h3 className="text-lg font-bold text-gray-900 mb-4 flex items-center gap-2">
          <TrendingUp className="w-5 h-5 text-primary-600" />
          Enrollment Trend (Last 30 Days)
        </h3>
        <div className="h-48 flex items-end gap-1">
          {analytics.enrollmentTrend.map((day, idx) => {
            const maxCount = Math.max(...analytics.enrollmentTrend.map(d => d.count), 1);
            const height = maxCount > 0 ? (day.count / maxCount) * 100 : 0;

            return (
              <div
                key={day.date}
                className="flex-1 flex flex-col items-center gap-1 group relative"
                title={`${day.date}: ${day.count} enrollments`}
              >
                <div
                  className="w-full bg-primary-200 hover:bg-primary-500 rounded-t transition-colors"
                  style={{ height: `${Math.max(height, 4)}%` }}
                />
                {idx % 5 === 0 && (
                  <span className="text-xs text-gray-400 absolute -bottom-4">
                    {day.date.slice(5)}
                  </span>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
