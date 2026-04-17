import { QueryClient, QueryCache, MutationCache } from '@tanstack/react-query';
import logger from '../logger';

// Create query client with optimized configuration
export const queryClient = new QueryClient({
  queryCache: new QueryCache({
    onError: (error, query) => {
      logger.error(
        `Query error: ${query.queryKey.join('/')}`,
        error instanceof Error ? error : new Error(String(error)),
        { queryKey: query.queryKey }
      );
    },
  }),
  mutationCache: new MutationCache({
    onError: (error, variables, context, mutation) => {
      logger.error(
        `Mutation error: ${mutation.options.mutationKey?.join('/') || 'unknown'}`,
        error instanceof Error ? error : new Error(String(error)),
        { variables }
      );
    },
    onSuccess: (data, variables, context, mutation) => {
      logger.info(
        `Mutation success: ${mutation.options.mutationKey?.join('/') || 'unknown'}`,
        { mutationKey: mutation.options.mutationKey }
      );
    },
  }),
  defaultOptions: {
    queries: {
      // Cache configuration
      staleTime: 5 * 60 * 1000, // 5 minutes - data is considered fresh for this time
      gcTime: 10 * 60 * 1000, // 10 minutes (formerly cacheTime) - how long to keep data in cache
      
      // Retry configuration
      retry: 3,
      retryDelay: (attemptIndex) => Math.min(1000 * 2 ** attemptIndex, 10000),
      
      // Refetch configuration
      refetchOnWindowFocus: false, // Disable to prevent unnecessary network requests
      refetchOnReconnect: true, // Refetch when network reconnects
      refetchOnMount: 'always', // Refetch when component mounts to get fresh data
      
      // Network configuration
      networkMode: 'online',
      
      // Error handling
      throwOnError: false,
      
      // Suspense is configured per-query via useSuspenseQuery in React Query v5
    },
    mutations: {
      retry: 2,
      retryDelay: 1000,
      networkMode: 'online',
    },
  },
});

// Query key factories for type-safe query keys
export const queryKeys = {
  // Auth
  auth: {
    all: ['auth'] as const,
    session: () => [...queryKeys.auth.all, 'session'] as const,
    user: () => [...queryKeys.auth.all, 'user'] as const,
    profile: (userId: string) => [...queryKeys.auth.all, 'profile', userId] as const,
  },
  
  // Courses
  courses: {
    all: ['courses'] as const,
    lists: () => [...queryKeys.courses.all, 'list'] as const,
    list: (filters: Record<string, unknown>) => [...queryKeys.courses.lists(), filters] as const,
    details: () => [...queryKeys.courses.all, 'detail'] as const,
    detail: (id: string) => [...queryKeys.courses.details(), id] as const,
    modules: (courseId: string) => [...queryKeys.courses.all, 'modules', courseId] as const,
    lessons: (moduleId: string) => [...queryKeys.courses.all, 'lessons', moduleId] as const,
    progress: (userId: string, courseId: string) => [...queryKeys.courses.all, 'progress', userId, courseId] as const,
    analytics: (courseId: string) => [...queryKeys.courses.all, 'analytics', courseId] as const,
  },
  
  // Enrollments
  enrollments: {
    all: ['enrollments'] as const,
    lists: () => [...queryKeys.enrollments.all, 'list'] as const,
    list: (userId: string) => [...queryKeys.enrollments.lists(), userId] as const,
    detail: (id: string) => [...queryKeys.enrollments.all, 'detail', id] as const,
    stats: (userId: string) => [...queryKeys.enrollments.all, 'stats', userId] as const,
  },
  
  // Community
  community: {
    all: ['community'] as const,
    spaces: () => [...queryKeys.community.all, 'spaces'] as const,
    space: (id: string) => [...queryKeys.community.spaces(), id] as const,
    posts: (spaceId?: string) => [...queryKeys.community.all, 'posts', spaceId || 'all'] as const,
    post: (id: string) => [...queryKeys.community.all, 'post', id] as const,
    comments: (postId: string) => [...queryKeys.community.all, 'comments', postId] as const,
    events: () => [...queryKeys.community.all, 'events'] as const,
    leaderboard: () => [...queryKeys.community.all, 'leaderboard'] as const,
  },
  
  // Webinars
  webinars: {
    all: ['webinars'] as const,
    lists: () => [...queryKeys.webinars.all, 'list'] as const,
    list: (filters?: Record<string, unknown>) => [...queryKeys.webinars.lists(), filters] as const,
    detail: (id: string) => [...queryKeys.webinars.all, 'detail', id] as const,
    chat: (id: string) => [...queryKeys.webinars.all, 'chat', id] as const,
    polls: (id: string) => [...queryKeys.webinars.all, 'polls', id] as const,
    registrations: (id: string) => [...queryKeys.webinars.all, 'registrations', id] as const,
  },
  
  // Users
  users: {
    all: ['users'] as const,
    lists: () => [...queryKeys.users.all, 'list'] as const,
    list: (filters?: Record<string, unknown>) => [...queryKeys.users.lists(), filters] as const,
    detail: (id: string) => [...queryKeys.users.all, 'detail', id] as const,
    roles: () => [...queryKeys.users.all, 'roles'] as const,
  },
  
  // Admin
  admin: {
    all: ['admin'] as const,
    dashboard: () => [...queryKeys.admin.all, 'dashboard'] as const,
    stats: () => [...queryKeys.admin.all, 'stats'] as const,
    payments: () => [...queryKeys.admin.all, 'payments'] as const,
    activity: () => [...queryKeys.admin.all, 'activity'] as const,
  },
  
  // Certificates
  certificates: {
    all: ['certificates'] as const,
    user: (userId: string) => [...queryKeys.certificates.all, 'user', userId] as const,
    verify: (code: string) => [...queryKeys.certificates.all, 'verify', code] as const,
  },
};

// Helper to invalidate related queries
export const invalidateQueries = {
  courses: () => {
    queryClient.invalidateQueries({ queryKey: queryKeys.courses.all });
  },
  course: (id: string) => {
    queryClient.invalidateQueries({ queryKey: queryKeys.courses.detail(id) });
    queryClient.invalidateQueries({ queryKey: queryKeys.courses.lists() });
  },
  enrollments: (userId: string) => {
    queryClient.invalidateQueries({ queryKey: queryKeys.enrollments.list(userId) });
    queryClient.invalidateQueries({ queryKey: queryKeys.courses.lists() });
  },
  community: () => {
    queryClient.invalidateQueries({ queryKey: queryKeys.community.all });
  },
  posts: (spaceId?: string) => {
    queryClient.invalidateQueries({ queryKey: queryKeys.community.posts(spaceId) });
  },
  webinars: () => {
    queryClient.invalidateQueries({ queryKey: queryKeys.webinars.all });
  },
  users: () => {
    queryClient.invalidateQueries({ queryKey: queryKeys.users.all });
  },
};

// Prefetch helpers for common patterns
export const prefetchQueries = {
  course: async (courseId: string, fetcher: () => Promise<unknown>) => {
    await queryClient.prefetchQuery({
      queryKey: queryKeys.courses.detail(courseId),
      queryFn: fetcher,
      staleTime: 5 * 60 * 1000,
    });
  },
  courses: async (fetcher: () => Promise<unknown[]>) => {
    await queryClient.prefetchQuery({
      queryKey: queryKeys.courses.lists(),
      queryFn: fetcher,
      staleTime: 5 * 60 * 1000,
    });
  },
  userProfile: async (userId: string, fetcher: () => Promise<unknown>) => {
    await queryClient.prefetchQuery({
      queryKey: queryKeys.auth.profile(userId),
      queryFn: fetcher,
      staleTime: 10 * 60 * 1000,
    });
  },
};

export default queryClient;
