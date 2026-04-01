import { useState, useEffect, useCallback } from 'react';
import { supabase } from '../lib/supabase';
import { useAuthStore } from '../stores/authStore';

export interface DripContentSchedule {
  moduleId: string;
  moduleName: string;
  releaseDate: string | null;
  releaseAfterDays: number | null;
  isAvailable: boolean;
  daysUntilAvailable: number;
}

export function useDripContent(courseId?: string) {
  const { user } = useAuthStore();
  const [schedule, setSchedule] = useState<DripContentSchedule[]>([]);
  const [isLoading, setIsLoading] = useState(false);

  const fetchSchedule = useCallback(async () => {
    if (!courseId || !user) return;

    setIsLoading(true);
    try {
      // Get enrollment date
      const { data: enrollment, error: enrollmentError } = await supabase
        .from('enrollments')
        .select('created_at')
        .eq('course_id', courseId)
        .eq('user_id', user.id)
        .single();

      if (enrollmentError) throw enrollmentError;

      const enrollmentDate = new Date(enrollment.created_at);

      // Get modules with drip settings
      const { data: modules, error: modulesError } = await supabase
        .from('modules')
        .select('id, title, release_date, release_after_days, sort_order')
        .eq('course_id', courseId)
        .order('sort_order');

      if (modulesError) throw modulesError;

      // Calculate availability for each module
      const now = new Date();
      const scheduleData: DripContentSchedule[] = (modules || []).map((module: any) => {
        let isAvailable = true;
        let daysUntilAvailable = 0;

        if (module.release_date) {
          const releaseDate = new Date(module.release_date);
          isAvailable = now >= releaseDate;
          daysUntilAvailable = Math.ceil((releaseDate.getTime() - now.getTime()) / (1000 * 60 * 60 * 24));
        } else if (module.release_after_days !== null) {
          const releaseDate = new Date(enrollmentDate);
          releaseDate.setDate(releaseDate.getDate() + module.release_after_days);
          isAvailable = now >= releaseDate;
          daysUntilAvailable = Math.ceil((releaseDate.getTime() - now.getTime()) / (1000 * 60 * 60 * 24));
        }

        return {
          moduleId: module.id,
          moduleName: module.title,
          releaseDate: module.release_date,
          releaseAfterDays: module.release_after_days,
          isAvailable,
          daysUntilAvailable: Math.max(0, daysUntilAvailable),
        };
      });

      setSchedule(scheduleData);
    } catch (err) {
      console.error('Error fetching drip schedule:', err);
    } finally {
      setIsLoading(false);
    }
  }, [courseId, user]);

  // Check if a specific lesson is available
  const isLessonAvailable = useCallback(async (lessonId: string): Promise<boolean> => {
    if (!courseId || !user) return false;

    try {
      // Get lesson's module
      const { data: lesson, error: lessonError } = await supabase
        .from('lessons')
        .select('module_id')
        .eq('id', lessonId)
        .single();

      if (lessonError) return false;

      // Check if module is available
      const moduleSchedule = schedule.find(s => s.moduleId === lesson.module_id);
      return moduleSchedule?.isAvailable ?? true;
    } catch (err) {
      console.error('Error checking lesson availability:', err);
      return false;
    }
  }, [courseId, user, schedule]);

  useEffect(() => {
    fetchSchedule();
  }, [fetchSchedule]);

  return {
    schedule,
    isLoading,
    isLessonAvailable,
    refresh: fetchSchedule,
  };
}
