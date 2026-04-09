import { useState, useEffect, useCallback } from 'react';
import { supabase } from '../lib/supabase';
import { useAuthStore } from '../stores/authStore';

export interface Prerequisite {
  id: string;
  lesson_id: string;
  prerequisite_lesson_id: string;
  is_required: boolean;
  prerequisite_lesson?: {
    id: string;
    title: string;
    module_id: string;
  };
}

export interface LessonProgress {
  lesson_id: string;
  is_completed: boolean;
  watch_time_seconds: number;
}

export function useLessonGating(courseId: string) {
  const { user } = useAuthStore();
  const [prerequisites, setPrerequisites] = useState<Prerequisite[]>([]);
  const [lessonProgress, setLessonProgress] = useState<LessonProgress[]>([]);
  const [isLoading, setIsLoading] = useState(false);

  // Fetch prerequisites for all lessons in the course
  const fetchPrerequisites = useCallback(async () => {
    if (!courseId) return;

    try {
      const { data, error } = await supabase
        .from('lesson_prerequisites')
        .select(`
          id,
          lesson_id,
          prerequisite_lesson_id,
          is_required,
          prerequisite_lesson:prerequisite_lesson_id (id, title, module_id)
        `)
        .eq('course_id', courseId);

      if (error) throw error;
      // Supabase returns array for joined relations, take first item
      const formattedData = (data || []).map(item => ({
        ...item,
        prerequisite_lesson: item.prerequisite_lesson?.[0] || null
      }));
      setPrerequisites(formattedData);
    } catch (err) {
      console.error('Error fetching prerequisites:', err);
    }
  }, [courseId]);

  // Fetch user's lesson progress
  const fetchLessonProgress = useCallback(async () => {
    if (!user || !courseId) return;

    try {
      // First get lesson IDs for this course via modules
      const { data: modules } = await supabase
        .from('modules')
        .select('id, lessons(id)')
        .eq('course_id', courseId);
      
      const lessonIds = (modules || []).flatMap((m: any) => (m.lessons || []).map((l: any) => l.id));
      if (lessonIds.length === 0) {
        setLessonProgress([]);
        return;
      }
      
      const { data, error } = await supabase
        .from('lesson_progress')
        .select('lesson_id, is_completed, watch_time_seconds')
        .eq('user_id', user.id)
        .in('lesson_id', lessonIds);

      if (error) throw error;
      setLessonProgress(data || []);
    } catch (err) {
      console.error('Error fetching lesson progress:', err);
    }
  }, [user, courseId]);

  // Check if a specific lesson is accessible
  const isLessonAccessible = useCallback((lessonId: string): boolean => {
    const lessonPrereqs = prerequisites.filter(p => p.lesson_id === lessonId && p.is_required);
    
    // If no prerequisites, lesson is accessible
    if (lessonPrereqs.length === 0) return true;

    // Check if all prerequisites are completed
    return lessonPrereqs.every(prereq => {
      const progress = lessonProgress.find(p => p.lesson_id === prereq.prerequisite_lesson_id);
      return progress?.is_completed === true;
    });
  }, [prerequisites, lessonProgress]);

  // Get missing prerequisites for a lesson
  const getMissingPrerequisites = useCallback((lessonId: string): Prerequisite[] => {
    const lessonPrereqs = prerequisites.filter(p => p.lesson_id === lessonId && p.is_required);
    
    return lessonPrereqs.filter(prereq => {
      const progress = lessonProgress.find(p => p.lesson_id === prereq.prerequisite_lesson_id);
      return !progress?.is_completed;
    });
  }, [prerequisites, lessonProgress]);

  // Calculate course completion percentage
  const getCourseProgress = useCallback((): number => {
    if (prerequisites.length === 0) return 0;
    
    const uniqueLessons = [...new Set(prerequisites.map(p => p.lesson_id))];
    const accessibleCount = uniqueLessons.filter(id => isLessonAccessible(id)).length;
    
    return Math.round((accessibleCount / uniqueLessons.length) * 100);
  }, [prerequisites, isLessonAccessible]);

  useEffect(() => {
    setIsLoading(true);
    Promise.all([fetchPrerequisites(), fetchLessonProgress()]).finally(() => {
      setIsLoading(false);
    });
  }, [fetchPrerequisites, fetchLessonProgress]);

  // Subscribe to progress changes
  useEffect(() => {
    if (!user || !courseId) return;

    const subscription = supabase
      .channel(`lesson_progress:${user.id}:${courseId}`)
      .on(
        'postgres_changes',
        {
          event: '*',
          schema: 'public',
          table: 'lesson_progress',
          filter: `user_id=eq.${user.id}`,
        },
        () => {
          fetchLessonProgress();
        }
      )
      .subscribe();

    return () => {
      subscription.unsubscribe();
    };
  }, [user, courseId, fetchLessonProgress]);

  return {
    prerequisites,
    lessonProgress,
    isLoading,
    isLessonAccessible,
    getMissingPrerequisites,
    getCourseProgress,
    refresh: () => {
      fetchPrerequisites();
      fetchLessonProgress();
    },
  };
}
