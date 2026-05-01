import { create } from 'zustand';
import type { User } from '../types';
import { supabase } from '../lib/supabase';

const ADMIN_ROLES: User['role'][] = ['admin', 'super_admin'];

interface AuthState {
  user: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;

  setUser: (user: User | null) => void;
  setIsAuthenticated: (isAuthenticated: boolean) => void;
  setLoading: (loading: boolean) => void;
  logout: () => void;

  loadUser: () => Promise<void>;

  isAdmin: () => boolean;
  isSuperAdmin: () => boolean;
  isStudent: () => boolean;
  isInstructor: () => boolean;
  hasBackendAccess: () => boolean;
}

// Concurrency guard — prevents multiple simultaneous loadUser calls
let _loadUserInFlight = false;

export const useAuthStore = create<AuthState>((set, get) => ({
  user: null,
  isAuthenticated: false,
  isLoading: true,

  setUser: (user) => set({ user, isAuthenticated: !!user, isLoading: false }),
  setIsAuthenticated: (isAuthenticated) => set({ isAuthenticated }),
  setLoading: (isLoading) => set({ isLoading }),
  logout: () => set({ user: null, isAuthenticated: false, isLoading: false }),

  /**
   * Load the signed-in user's profile from the public.users table.
   * Called once on app mount and whenever the Supabase session changes.
   * A concurrency guard prevents duplicate simultaneous fetches.
   */
  loadUser: async () => {
    if (_loadUserInFlight) return;
    _loadUserInFlight = true;

    // If already authenticated, skip the loading spinner (e.g. on tab return / token refresh)
    const current = get();
    if (!current.isAuthenticated) {
      set({ isLoading: true });
    }

    try {
    const { data: { session } } = await supabase.auth.getSession();

    if (!session?.user) {
      set({ user: null, isAuthenticated: false, isLoading: false });
      return;
    }

    const supabaseUser = session.user;

    try {
      const { data: profile, error } = await supabase
        .from('users')
        .select('*')
        .eq('id', supabaseUser.id)
        .maybeSingle();

      if (error) {
        // Downgrade to warn — network errors during profile load are non-fatal
        if (import.meta.env.DEV) {
          console.warn('[authStore] Could not load user profile:', error.message);
        }
      }

      if (profile) {
        // Block banned users from having an active session
        if (profile.status === 'banned') {
          await supabase.auth.signOut();
          set({ user: null, isAuthenticated: false, isLoading: false });
          return;
        }

        set({
          user: {
            id: profile.id,
            email: profile.email,
            fullName: profile.full_name || supabaseUser.user_metadata?.full_name,
            role: (profile.role || supabaseUser.user_metadata?.role || 'student') as User['role'],
            avatarUrl: supabaseUser.user_metadata?.avatar_url,
            createdAt: profile.created_at,
          },
          isAuthenticated: true,
          isLoading: false,
        });
      } else {
        // Profile not created yet (trigger may not have fired) — use session metadata
        set({
          user: {
            id: supabaseUser.id,
            email: supabaseUser.email || '',
            fullName: supabaseUser.user_metadata?.full_name || supabaseUser.user_metadata?.name,
            role: (supabaseUser.user_metadata?.role || 'student') as User['role'],
            avatarUrl: supabaseUser.user_metadata?.avatar_url,
            createdAt: supabaseUser.created_at,
          },
          isAuthenticated: true,
          isLoading: false,
        });
      }
    } catch (err) {
      if (import.meta.env.DEV) {
        console.warn('[authStore] Error loading user:', err);
      }
      set({ user: null, isAuthenticated: false, isLoading: false });
    }
    } finally {
      _loadUserInFlight = false;
    }
  },

  isAdmin: () => ADMIN_ROLES.includes(get().user?.role as User['role']),
  isSuperAdmin: () => get().user?.role === 'super_admin',
  isStudent: () => get().user?.role === 'student',
  isInstructor: () => get().user?.role === 'instructor',
  hasBackendAccess: () =>
    [...ADMIN_ROLES, 'instructor'].includes(get().user?.role as User['role']),
}));
