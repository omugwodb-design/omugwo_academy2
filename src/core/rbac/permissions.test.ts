import { describe, it, expect } from 'vitest';
import { hasPermission, hasAnyPermission, hasAllPermissions, getPermissionsForRole, ROLE_PERMISSIONS } from '../permissions';
import type { SystemRole, Permission } from '../permissions';

describe('RBAC Permissions', () => {
  describe('hasPermission', () => {
    it('should return true for super_admin with any permission', () => {
      expect(hasPermission('super_admin', 'courses.delete')).toBe(true);
      expect(hasPermission('super_admin', 'users.impersonate')).toBe(true);
      expect(hasPermission('super_admin', 'settings.billing')).toBe(true);
    });

    it('should return true for admin with admin-level permissions', () => {
      expect(hasPermission('admin', 'courses.create')).toBe(true);
      expect(hasPermission('admin', 'users.manage_roles')).toBe(true);
    });

    it('should return false for admin with super_admin-only permissions', () => {
      expect(hasPermission('admin', 'users.impersonate')).toBe(false);
      expect(hasPermission('admin', 'settings.billing')).toBe(false);
    });

    it('should return true for instructor with instructor permissions', () => {
      expect(hasPermission('instructor', 'courses.create')).toBe(true);
      expect(hasPermission('instructor', 'courses.view_analytics')).toBe(true);
    });

    it('should return false for instructor with admin permissions', () => {
      expect(hasPermission('instructor', 'courses.delete')).toBe(false);
      expect(hasPermission('instructor', 'users.view')).toBe(false);
    });

    it('should return false for student with any permission', () => {
      expect(hasPermission('student', 'courses.create')).toBe(false);
      expect(hasPermission('student', 'community.moderate')).toBe(false);
    });

    it('should handle moderator permissions correctly', () => {
      expect(hasPermission('moderator', 'community.moderate')).toBe(true);
      expect(hasPermission('moderator', 'community.pin_post')).toBe(true);
      expect(hasPermission('moderator', 'courses.create')).toBe(false);
    });

    it('should handle community_manager permissions correctly', () => {
      expect(hasPermission('community_manager', 'community.create_space')).toBe(true);
      expect(hasPermission('community_manager', 'community.ban_user')).toBe(true);
      expect(hasPermission('community_manager', 'analytics.community')).toBe(true);
    });

    it('should handle marketing_admin permissions correctly', () => {
      expect(hasPermission('marketing_admin', 'site_builder.edit')).toBe(true);
      expect(hasPermission('marketing_admin', 'content.create_blog')).toBe(true);
      expect(hasPermission('marketing_admin', 'payments.manage_coupons')).toBe(true);
    });
  });

  describe('hasAnyPermission', () => {
    it('should return true if user has any of the permissions', () => {
      expect(hasAnyPermission('admin', ['courses.create', 'users.delete'])).toBe(true);
      expect(hasAnyPermission('instructor', ['courses.create', 'users.delete'])).toBe(true);
    });

    it('should return false if user has none of the permissions', () => {
      expect(hasAnyPermission('instructor', ['users.delete', 'settings.billing'])).toBe(false);
    });
  });

  describe('hasAllPermissions', () => {
    it('should return true if user has all permissions', () => {
      expect(hasAllPermissions('super_admin', ['courses.create', 'users.delete'])).toBe(true);
    });

    it('should return false if user is missing any permission', () => {
      expect(hasAllPermissions('admin', ['courses.create', 'users.impersonate'])).toBe(false);
    });
  });

  describe('getPermissionsForRole', () => {
    it('should return all permissions for super_admin', () => {
      const perms = getPermissionsForRole('super_admin');
      expect(perms.length).toBeGreaterThan(50);
      expect(perms).toContain('courses.delete');
      expect(perms).toContain('users.impersonate');
    });

    it('should return empty array for unknown role', () => {
      expect(getPermissionsForRole('unknown_role' as SystemRole)).toEqual([]);
    });

    it('should return consistent results', () => {
      const perms1 = getPermissionsForRole('instructor');
      const perms2 = getPermissionsForRole('instructor');
      expect(perms1).toEqual(perms2);
    });
  });

  describe('ROLE_PERMISSIONS structure', () => {
    it('should have all required roles', () => {
      const expectedRoles: SystemRole[] = [
        'super_admin', 'admin', 'instructor', 'moderator',
        'student', 'community_manager', 'marketing_admin'
      ];
      expectedRoles.forEach(role => {
        expect(ROLE_PERMISSIONS[role]).toBeDefined();
      });
    });

    it('should have valid permission strings', () => {
      const validPermissionPattern = /^[a-z_]+\.[a-z_]+$/;
      Object.values(ROLE_PERMISSIONS).forEach(perms => {
        perms.forEach(perm => {
          expect(perm).toMatch(validPermissionPattern);
        });
      });
    });
  });
});
