import { useState, useEffect, useCallback } from 'react';
import { supabase } from '../lib/supabase';
import { toast } from 'react-hot-toast';

export interface CourseAnalytics {
  courseId: string;
  courseTitle: string;
  totalStudents: number;
  completedStudents: number;
  averageProgress: number;
  completionRate: number;
  lessonCompletions: {
    lessonId: string;
    lessonTitle: string;
    completionCount: number;
    averageWatchTime: number;
  }[];
  enrollmentTrend: {
    date: string;
    count: number;
  }[];
  assignmentStats: {
    assignmentId: string;
    title: string;
    submissionCount: number;
    averageGrade: number;
  }[];
  engagementMetrics: {
    totalComments: number;
    totalDiscussions: number;
    activeStudents: number;
  };
}

export function useCourseAnalytics(courseId?: string) {
  const [analytics, setAnalytics] = useState<CourseAnalytics | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const fetchAnalytics = useCallback(async () => {
    if (!courseId) return;

    setIsLoading(true);
    try {
      // Fetch course info
      const { data: courseData, error: courseError } = await supabase
        .from('courses')
        .select('title')
        .eq('id', courseId)
        .single();

      if (courseError) throw courseError;

      // Fetch total enrollments
      const { data: enrollments, error: enrollmentError } = await supabase
        .from('enrollments')
        .select('user_id, status, enrolled_at')
        .eq('course_id', courseId);

      if (enrollmentError) throw enrollmentError;

      // Fetch lesson IDs via modules (lessons don't have course_id directly)
      const { data: modulesData } = await supabase
        .from('modules')
        .select('id')
        .eq('course_id', courseId);
      const moduleIds = (modulesData || []).map(m => m.id);

      let lessonIdsData: any[] = [];
      if (moduleIds.length > 0) {
        const { data } = await supabase
          .from('lessons')
          .select('id')
          .in('module_id', moduleIds);
        lessonIdsData = data || [];
      }
      const lessonIds = (lessonIdsData || []).map(l => l.id);
      
      let progressData: any[] = [];
      if (lessonIds.length > 0) {
        const { data, error: progressError } = await supabase
          .from('lesson_progress')
          .select('lesson_id, user_id, is_completed, watch_time_seconds')
          .in('lesson_id', lessonIds);

        if (progressError) throw progressError;
        progressData = data || [];
      }

      // Fetch lessons with title for stats (via modules)
      let lessons: any[] = [];
      if (moduleIds.length > 0) {
        const { data: lessonsData, error: lessonsError } = await supabase
          .from('lessons')
          .select('id, title, module_id')
          .in('module_id', moduleIds);
        if (lessonsError) throw lessonsError;
        lessons = lessonsData || [];
      }

      // Fetch assignment submissions (assignments are linked via lesson_id → modules → course)
      let assignments: any[] = [];
      if (lessonIds.length > 0) {
        const { data: assignData, error: assignmentError } = await supabase
          .from('assignments')
          .select('id, title')
          .in('lesson_id', lessonIds);
        if (assignmentError) throw assignmentError;
        assignments = assignData || [];
      }

      const assignmentIds = assignments?.map(a => a.id) || [];
      let submissions: any[] = [];
      
      if (assignmentIds.length > 0) {
        const { data: subData, error: subError } = await supabase
          .from('assignment_submissions')
          .select('assignment_id, grade')
          .in('assignment_id', assignmentIds);
        
        if (!subError) submissions = subData || [];
      }

      // Fetch discussions count (via lesson_id)
      let discussions: any[] = [];
      if (lessonIds.length > 0) {
        const { data: discData, error: discError } = await supabase
          .from('lesson_discussions')
          .select('id, user_id')
          .in('lesson_id', lessonIds);
        if (discError) throw discError;
        discussions = discData || [];
      }

      // Calculate metrics
      const totalStudents = enrollments?.length || 0;
      const completedStudents = enrollments?.filter(e => e.status === 'completed').length || 0;
      const completionRate = totalStudents > 0 ? (completedStudents / totalStudents) * 100 : 0;

      // Calculate average progress per student
      const studentProgress: Record<string, number> = {};
      progressData?.forEach(p => {
        if (!studentProgress[p.user_id]) studentProgress[p.user_id] = 0;
        if (p.is_completed) studentProgress[p.user_id]++;
      });
      
      const totalLessons = lessons?.length || 1;
      const averageProgress = totalStudents > 0
        ? Object.values(studentProgress).reduce((a, b) => a + b, 0) / totalStudents / totalLessons * 100
        : 0;

      // Lesson completion stats
      const lessonCompletions = lessons?.map(lesson => {
        const lessonProgress = progressData?.filter(p => p.lesson_id === lesson.id) || [];
        const completions = lessonProgress.filter(p => p.is_completed).length;
        const avgWatchTime = lessonProgress.length > 0
          ? lessonProgress.reduce((sum, p) => sum + (p.watch_time_seconds || 0), 0) / lessonProgress.length
          : 0;

        return {
          lessonId: lesson.id,
          lessonTitle: lesson.title,
          completionCount: completions,
          averageWatchTime: Math.round(avgWatchTime),
        };
      }) || [];

      // Enrollment trend (last 30 days)
      const last30Days = Array.from({ length: 30 }, (_, i) => {
        const date = new Date();
        date.setDate(date.getDate() - (29 - i));
        return date.toISOString().split('T')[0];
      });

      const enrollmentTrend = last30Days.map(date => ({
        date,
        count: enrollments?.filter(e => e.enrolled_at?.startsWith(date)).length || 0,
      }));

      // Assignment stats
      const assignmentStats = assignments?.map(assignment => {
        const assignmentSubs = submissions.filter(s => s.assignment_id === assignment.id);
        const grades = assignmentSubs.filter(s => s.grade !== null).map(s => s.grade);
        const avgGrade = grades.length > 0
          ? grades.reduce((a, b) => a + b, 0) / grades.length
          : 0;

        return {
          assignmentId: assignment.id,
          title: assignment.title,
          submissionCount: assignmentSubs.length,
          averageGrade: Math.round(avgGrade * 10) / 10,
        };
      }) || [];

      // Engagement metrics
      const uniqueActiveStudents = new Set(progressData?.map(p => p.user_id) || []).size;

      setAnalytics({
        courseId,
        courseTitle: courseData.title,
        totalStudents,
        completedStudents,
        averageProgress: Math.round(averageProgress * 10) / 10,
        completionRate: Math.round(completionRate * 10) / 10,
        lessonCompletions,
        enrollmentTrend,
        assignmentStats,
        engagementMetrics: {
          totalComments: 0, // Would need to fetch lesson_discussions replies
          totalDiscussions: discussions?.length || 0,
          activeStudents: uniqueActiveStudents,
        },
      });
    } catch (err) {
      console.error('Error fetching analytics:', err);
      toast.error('Failed to load analytics');
    } finally {
      setIsLoading(false);
    }
  }, [courseId]);

  useEffect(() => {
    fetchAnalytics();
  }, [fetchAnalytics]);

  return {
    analytics,
    isLoading,
    refresh: fetchAnalytics,
  };
}
