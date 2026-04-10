import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { queryKeys, invalidateQueries } from '@/lib/query-client';
import apiClient from '@/lib/api-client';
import logger from '@/lib/logger';
import type { Course } from '@/types';

// Fetch all courses
export function useCourses(filters?: { category?: string; status?: string; search?: string }) {
  return useQuery({
    queryKey: queryKeys.courses.list(filters || {}),
    queryFn: async () => {
      const { data: courses, error } = await apiClient.from('courses')
        .select('*')
        .eq('status', filters?.status || 'published')
        .order('created_at', { ascending: false });
      
      if (error) throw error;
      return courses || [];
    },
    staleTime: 5 * 60 * 1000,
    placeholderData: (previousData) => previousData,
  });
}

// Fetch single course
export function useCourse(courseId: string) {
  return useQuery({
    queryKey: queryKeys.courses.detail(courseId),
    queryFn: async () => {
      const { data, error } = await apiClient.from('courses')
        .select('*, modules(*, lessons(*))')
        .eq('id', courseId)
        .single();
      
      if (error) throw error;
      return data;
    },
    enabled: !!courseId,
    staleTime: 5 * 60 * 1000,
    retry: 2,
  });
}

// Fetch course modules
export function useCourseModules(courseId: string) {
  return useQuery({
    queryKey: queryKeys.courses.modules(courseId),
    queryFn: async () => {
      const { data, error } = await apiClient.from('modules')
        .select('*, lessons(*)')
        .eq('course_id', courseId)
        .order('sort_order');
      
      if (error) throw error;
      return data || [];
    },
    enabled: !!courseId,
    staleTime: 5 * 60 * 1000,
  });
}

// Create course mutation
export function useCreateCourse() {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationKey: ['createCourse'],
    mutationFn: async (courseData: Partial<Course>) => {
      const { data, error } = await apiClient.from('courses')
        .insert(courseData)
        .select('id, title, slug, description, price, thumbnail_url, category, difficulty_level, is_published, instructor_id, created_at')
        .single();
      
      if (error) throw error;
      return data;
    },
    onSuccess: () => {
      invalidateQueries.courses();
    },
    onError: (error) => {
      logger.error('Failed to create course', error instanceof Error ? error : new Error(String(error)));
    },
  });
}

// Update course mutation
export function useUpdateCourse(courseId: string) {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationKey: ['updateCourse', courseId],
    mutationFn: async (courseData: Partial<Course>) => {
      const { data, error } = await apiClient.from('courses')
        .update({ ...courseData, updated_at: new Date().toISOString() })
        .eq('id', courseId)
        .select('id, title, slug, description, price, thumbnail_url, category, difficulty_level, is_published, instructor_id, updated_at')
        .single();
      
      if (error) throw error;
      return data;
    },
    onSuccess: () => {
      invalidateQueries.course(courseId);
    },
    onError: (error) => {
      logger.error('Failed to update course', error instanceof Error ? error : new Error(String(error)));
    },
  });
}

// Delete course mutation
export function useDeleteCourse() {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationKey: ['deleteCourse'],
    mutationFn: async (courseId: string) => {
      const { error } = await apiClient.from('courses')
        .delete()
        .eq('id', courseId);
      
      if (error) throw error;
      return courseId;
    },
    onSuccess: () => {
      invalidateQueries.courses();
    },
    onError: (error) => {
      logger.error('Failed to delete course', error instanceof Error ? error : new Error(String(error)));
    },
  });
}

// Fetch user enrollments
export function useUserEnrollments(userId: string) {
  return useQuery({
    queryKey: queryKeys.enrollments.list(userId),
    queryFn: async () => {
      const { data, error } = await apiClient.from('enrollments')
        .select('*, course:courses(*)')
        .eq('user_id', userId)
        .order('created_at', { ascending: false });
      
      if (error) throw error;
      return data || [];
    },
    enabled: !!userId,
    staleTime: 2 * 60 * 1000,
  });
}

// Create enrollment mutation
export function useCreateEnrollment() {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationKey: ['createEnrollment'],
    mutationFn: async ({ userId, courseId }: { userId: string; courseId: string }) => {
      const { data, error } = await apiClient.from('enrollments')
        .insert({
          user_id: userId,
          course_id: courseId,
          status: 'active',
          enrolled_at: new Date().toISOString(),
        })
        .select('id, user_id, course_id, status, enrolled_at')
        .single();
      
      if (error) throw error;
      return data;
    },
    onSuccess: (_, variables) => {
      invalidateQueries.enrollments(variables.userId);
    },
  });
}

// Update lesson progress mutation
export function useUpdateLessonProgress() {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationKey: ['updateLessonProgress'],
    mutationFn: async ({
      userId,
      lessonId,
      courseId,
      completed,
    }: {
      userId: string;
      lessonId: string;
      courseId: string;
      completed: boolean;
    }) => {
      const { data, error } = await apiClient.from('lesson_progress')
        .upsert({
          user_id: userId,
          lesson_id: lessonId,
          course_id: courseId,
          is_completed: completed,
          completed_at: completed ? new Date().toISOString() : null,
          updated_at: new Date().toISOString(),
        }, { onConflict: 'user_id,lesson_id' })
        .select('id, user_id, lesson_id, course_id, is_completed, completed_at, updated_at')
        .single();
      
      if (error) throw error;
      return data;
    },
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({
        queryKey: queryKeys.courses.progress(variables.userId, variables.courseId),
      });
    },
  });
}

// Fetch course progress
export function useCourseProgress(userId: string, courseId: string) {
  return useQuery({
    queryKey: queryKeys.courses.progress(userId, courseId),
    queryFn: async () => {
      // First get lesson IDs for this course
      const { data: modules } = await apiClient.from('modules')
        .select('id, lessons(id)')
        .eq('course_id', courseId);
      
      const lessonIds = (modules || []).flatMap((m: any) => (m.lessons || []).map((l: any) => l.id));
      if (lessonIds.length === 0) return [];
      
      const { data, error } = await apiClient.from('lesson_progress')
        .select('*')
        .eq('user_id', userId)
        .in('lesson_id', lessonIds);
      
      if (error) throw error;
      return data || [];
    },
    enabled: !!userId && !!courseId,
    staleTime: 30 * 1000,
  });
}
