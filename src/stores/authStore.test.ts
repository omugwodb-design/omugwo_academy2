import { describe, it, expect, beforeEach, vi } from 'vitest';
import { useAuthStore } from '../stores/authStore';
import type { User } from '../types';

// Mock the supabase client
vi.mock('../lib/supabase', () => ({
  supabase: {
    auth: {
      getSession: vi.fn(),
      onAuthStateChange: vi.fn(() => ({ data: { subscription: { unsubscribe: vi.fn() } } })),
    },
    from: vi.fn(() => ({
      select: vi.fn().mockReturnThis(),
      eq: vi.fn().mockReturnThis(),
      maybeSingle: vi.fn().mockResolvedValue({ data: null, error: null }),
    })),
  },
}));

describe('Auth Store', () => {
  beforeEach(() => {
    useAuthStore.setState({
      user: null,
      isAuthenticated: false,
      isLoading: false,
    });
  });

  describe('initial state', () => {
    it('should have correct initial state', () => {
      const state = useAuthStore.getState();
      expect(state.user).toBeNull();
      expect(state.isAuthenticated).toBe(false);
      expect(state.isLoading).toBe(false);
    });
  });

  describe('setUser', () => {
    it('should set user and update authentication status', () => {
      const mockUser: User = {
        id: 'test-id',
        email: 'test@example.com',
        fullName: 'Test User',
        role: 'student',
        createdAt: new Date().toISOString(),
      };

      useAuthStore.getState().setUser(mockUser);

      const state = useAuthStore.getState();
      expect(state.user).toEqual(mockUser);
      expect(state.isAuthenticated).toBe(true);
      expect(state.isLoading).toBe(false);
    });

    it('should handle null user (logout)', () => {
      useAuthStore.getState().setUser(null);

      const state = useAuthStore.getState();
      expect(state.user).toBeNull();
      expect(state.isAuthenticated).toBe(false);
    });
  });

  describe('role checks', () => {
    it('isAdmin should return true for admin role', () => {
      useAuthStore.setState({
        user: { id: '1', email: 'admin@test.com', role: 'admin', createdAt: '' },
        isAuthenticated: true,
      });
      expect(useAuthStore.getState().isAdmin()).toBe(true);
    });

    it('isAdmin should return true for super_admin role', () => {
      useAuthStore.setState({
        user: { id: '1', email: 'super@test.com', role: 'super_admin', createdAt: '' },
        isAuthenticated: true,
      });
      expect(useAuthStore.getState().isAdmin()).toBe(true);
    });

    it('isAdmin should return false for student role', () => {
      useAuthStore.setState({
        user: { id: '1', email: 'student@test.com', role: 'student', createdAt: '' },
        isAuthenticated: true,
      });
      expect(useAuthStore.getState().isAdmin()).toBe(false);
    });

    it('isSuperAdmin should return true only for super_admin', () => {
      useAuthStore.setState({
        user: { id: '1', email: 'super@test.com', role: 'super_admin', createdAt: '' },
        isAuthenticated: true,
      });
      expect(useAuthStore.getState().isSuperAdmin()).toBe(true);

      useAuthStore.setState({
        user: { id: '1', email: 'admin@test.com', role: 'admin', createdAt: '' },
      });
      expect(useAuthStore.getState().isSuperAdmin()).toBe(false);
    });

    it('isInstructor should return true for instructor role', () => {
      useAuthStore.setState({
        user: { id: '1', email: 'instructor@test.com', role: 'instructor', createdAt: '' },
        isAuthenticated: true,
      });
      expect(useAuthStore.getState().isInstructor()).toBe(true);
    });

    it('hasBackendAccess should return true for admin roles and instructor', () => {
      const rolesWithAccess = ['admin', 'super_admin', 'instructor'];
      const rolesWithoutAccess = ['student', 'moderator'];

      rolesWithAccess.forEach(role => {
        useAuthStore.setState({
          user: { id: '1', email: `${role}@test.com`, role: role as User['role'], createdAt: '' },
        });
        expect(useAuthStore.getState().hasBackendAccess()).toBe(true);
      });

      rolesWithoutAccess.forEach(role => {
        useAuthStore.setState({
          user: { id: '1', email: `${role}@test.com`, role: role as User['role'], createdAt: '' },
        });
        expect(useAuthStore.getState().hasBackendAccess()).toBe(false);
      });
    });
  });

  describe('logout', () => {
    it('should clear user data on logout', () => {
      useAuthStore.setState({
        user: { id: '1', email: 'test@test.com', role: 'student', createdAt: '' },
        isAuthenticated: true,
      });

      useAuthStore.getState().logout();

      const state = useAuthStore.getState();
      expect(state.user).toBeNull();
      expect(state.isAuthenticated).toBe(false);
      expect(state.isLoading).toBe(false);
    });
  });

  describe('loading states', () => {
    it('should set loading state correctly', () => {
      useAuthStore.getState().setLoading(true);
      expect(useAuthStore.getState().isLoading).toBe(true);

      useAuthStore.getState().setLoading(false);
      expect(useAuthStore.getState().isLoading).toBe(false);
    });

    it('should handle setLoading toggle', () => {
      useAuthStore.getState().setLoading(true);
      expect(useAuthStore.getState().isLoading).toBe(true);
      useAuthStore.getState().setLoading(false);
      expect(useAuthStore.getState().isLoading).toBe(false);
    });
  });
});
