import { supabase } from './supabase';
import { logger } from './logger';
import { captureException } from './sentry';

/**
 * Audit Logging Service
 * Records security and business events for compliance and debugging
 */

export type AuditEventType = 
  // Authentication events
  | 'auth.login'
  | 'auth.logout'
  | 'auth.password_change'
  | 'auth.password_reset_request'
  | 'auth.password_reset_complete'
  | 'auth.mfa_enroll'
  | 'auth.mfa_verify'
  | 'auth.mfa_unenroll'
  | 'auth.session_refresh'
  | 'auth.session_revoke'
  
  // User management events
  | 'user.create'
  | 'user.update'
  | 'user.delete'
  | 'user.role_change'
  | 'user.profile_update'
  
  // Course events
  | 'course.create'
  | 'course.update'
  | 'course.publish'
  | 'course.archive'
  | 'course.delete'
  
  // Enrollment events
  | 'enrollment.create'
  | 'enrollment.complete'
  | 'enrollment.cancel'
  
  // Payment events
  | 'payment.initiate'
  | 'payment.success'
  | 'payment.failure'
  | 'payment.refund'
  
  // Content events
  | 'content.create'
  | 'content.update'
  | 'content.delete'
  | 'content.moderate'
  
  // Admin events
  | 'admin.config_change'
  | 'admin.user_ban'
  | 'admin.user_unban'
  | 'admin.data_export'
  
  // Security events
  | 'security.suspicious_activity'
  | 'security.rate_limit_exceeded'
  | 'security.permission_denied'
  | 'security.data_access';

export interface AuditLogEntry {
  id?: string;
  timestamp: string;
  eventType: AuditEventType;
  userId?: string;
  userEmail?: string;
  ipAddress?: string;
  userAgent?: string;
  resourceType?: string;
  resourceId?: string;
  action: string;
  status: 'success' | 'failure' | 'warning';
  details: Record<string, unknown>;
  severity: 'info' | 'warning' | 'error' | 'critical';
  sessionId?: string;
  requestId?: string;
}

/**
 * Log an audit event
 */
export async function logAuditEvent(
  eventType: AuditEventType,
  data: Omit<AuditLogEntry, 'id' | 'timestamp' | 'eventType'>
): Promise<boolean> {
  try {
    const entry: AuditLogEntry = {
      timestamp: new Date().toISOString(),
      eventType,
      ...data,
    };

    // Log to console in development
    if (import.meta.env.DEV) {
      console.log('[AUDIT]', entry);
    }

    // Send to Supabase
    const { error } = await supabase
      .from('audit_logs')
      .insert({
        timestamp: entry.timestamp,
        event_type: entry.eventType,
        user_id: entry.userId,
        user_email: entry.userEmail,
        ip_address: entry.ipAddress,
        user_agent: entry.userAgent,
        resource_type: entry.resourceType,
        resource_id: entry.resourceId,
        action: entry.action,
        status: entry.status,
        details: entry.details,
        severity: entry.severity,
        session_id: entry.sessionId,
        request_id: entry.requestId,
      });

    if (error) {
      // Don't throw - audit logging should never break the app
      logger.error('Failed to write audit log', error);
      
      // Fallback: store in localStorage for later sync
      storePendingAuditLog(entry);
    }

    return true;
  } catch (error) {
    captureException(error instanceof Error ? error : new Error(String(error)));
    return false;
  }
}

/**
 * Store audit log locally if server write fails
 */
function storePendingAuditLog(entry: AuditLogEntry): void {
  try {
    const key = 'pending_audit_logs';
    const existing = JSON.parse(localStorage.getItem(key) || '[]');
    existing.push(entry);
    
    // Keep only last 100 entries
    if (existing.length > 100) {
      existing.shift();
    }
    
    localStorage.setItem(key, JSON.stringify(existing));
  } catch {
    // Silent fail - audit logging is best effort
  }
}

/**
 * Sync pending audit logs
 */
export async function syncPendingAuditLogs(): Promise<number> {
  try {
    const key = 'pending_audit_logs';
    const pending = JSON.parse(localStorage.getItem(key) || '[]') as AuditLogEntry[];
    
    if (pending.length === 0) return 0;

    let synced = 0;
    const remaining: AuditLogEntry[] = [];

    for (const entry of pending) {
      const { error } = await supabase.from('audit_logs').insert({
        timestamp: entry.timestamp,
        event_type: entry.eventType,
        user_id: entry.userId,
        user_email: entry.userEmail,
        ip_address: entry.ipAddress,
        user_agent: entry.userAgent,
        resource_type: entry.resourceType,
        resource_id: entry.resourceId,
        action: entry.action,
        status: entry.status,
        details: entry.details,
        severity: entry.severity,
        session_id: entry.sessionId,
        request_id: entry.requestId,
      });

      if (error) {
        remaining.push(entry);
      } else {
        synced++;
      }
    }

    localStorage.setItem(key, JSON.stringify(remaining));
    return synced;
  } catch {
    return 0;
  }
}

/**
 * Get client info for audit logging
 */
export function getClientInfo(): {
  ipAddress?: string;
  userAgent: string;
  sessionId?: string;
} {
  return {
    userAgent: navigator.userAgent,
    sessionId: undefined, // Would need backend to get real session ID
  };
}

/**
 * Create audit log helper with pre-filled context
 */
export function createAuditLogger(userId?: string, userEmail?: string) {
  const clientInfo = getClientInfo();

  return {
    log: (
      eventType: AuditEventType,
      action: string,
      data: {
        status: 'success' | 'failure' | 'warning';
        severity: 'info' | 'warning' | 'error' | 'critical';
        resourceType?: string;
        resourceId?: string;
        details?: Record<string, unknown>;
      }
    ) => {
      return logAuditEvent(eventType, {
        userId,
        userEmail,
        ipAddress: clientInfo.ipAddress,
        userAgent: clientInfo.userAgent,
        sessionId: clientInfo.sessionId,
        action,
        details: {},
        ...data,
      });
    },

    // Convenience methods
    login: (status: 'success' | 'failure', details?: Record<string, unknown>) =>
      logAuditEvent('auth.login', {
        userId,
        userEmail,
        ipAddress: clientInfo.ipAddress,
        userAgent: clientInfo.userAgent,
        action: 'User login',
        status,
        severity: status === 'success' ? 'info' : 'warning',
        details: details || {},
      }),

    logout: (details?: Record<string, unknown>) =>
      logAuditEvent('auth.logout', {
        userId,
        userEmail,
        ipAddress: clientInfo.ipAddress,
        userAgent: clientInfo.userAgent,
        action: 'User logout',
        status: 'success',
        severity: 'info',
        details: details || {},
      }),

    passwordChange: (status: 'success' | 'failure', details?: Record<string, unknown>) =>
      logAuditEvent('auth.password_change', {
        userId,
        userEmail,
        ipAddress: clientInfo.ipAddress,
        userAgent: clientInfo.userAgent,
        action: 'Password changed',
        status,
        severity: 'info',
        details: details || {},
      }),

    dataAccess: (resourceType: string, resourceId: string, action: string) =>
      logAuditEvent('security.data_access', {
        userId,
        userEmail,
        ipAddress: clientInfo.ipAddress,
        userAgent: clientInfo.userAgent,
        resourceType,
        resourceId,
        action,
        status: 'success',
        severity: 'info',
        details: {},
      }),

    permissionDenied: (attemptedAction: string, resourceType?: string) =>
      logAuditEvent('security.permission_denied', {
        userId,
        userEmail,
        ipAddress: clientInfo.ipAddress,
        userAgent: clientInfo.userAgent,
        resourceType,
        action: attemptedAction,
        status: 'failure',
        severity: 'warning',
        details: { attemptedAction },
      }),

    suspiciousActivity: (description: string, details?: Record<string, unknown>) =>
      logAuditEvent('security.suspicious_activity', {
        userId,
        userEmail,
        ipAddress: clientInfo.ipAddress,
        userAgent: clientInfo.userAgent,
        action: description,
        status: 'warning',
        severity: 'warning',
        details: details || {},
      }),
  };
}

/**
 * Query audit logs (admin only)
 */
export async function queryAuditLogs(filters: {
  userId?: string;
  eventType?: AuditEventType;
  startDate?: string;
  endDate?: string;
  severity?: 'info' | 'warning' | 'error' | 'critical';
  limit?: number;
  offset?: number;
}): Promise<{ logs: AuditLogEntry[]; total: number }> {
  try {
    let query = supabase
      .from('audit_logs')
      .select('*', { count: 'exact' });

    if (filters.userId) {
      query = query.eq('user_id', filters.userId);
    }
    if (filters.eventType) {
      query = query.eq('event_type', filters.eventType);
    }
    if (filters.startDate) {
      query = query.gte('timestamp', filters.startDate);
    }
    if (filters.endDate) {
      query = query.lte('timestamp', filters.endDate);
    }
    if (filters.severity) {
      query = query.eq('severity', filters.severity);
    }

    const limit = filters.limit || 50;
    const offset = filters.offset || 0;

    query = query
      .order('timestamp', { ascending: false })
      .range(offset, offset + limit - 1);

    const { data, error, count } = await query;

    if (error) throw error;

    const logs = (data || []).map((row) => ({
      id: row.id,
      timestamp: row.timestamp,
      eventType: row.event_type as AuditEventType,
      userId: row.user_id,
      userEmail: row.user_email,
      ipAddress: row.ip_address,
      userAgent: row.user_agent,
      resourceType: row.resource_type,
      resourceId: row.resource_id,
      action: row.action,
      status: row.status,
      details: row.details,
      severity: row.severity,
      sessionId: row.session_id,
      requestId: row.request_id,
    }));

    return { logs, total: count || 0 };
  } catch (error) {
    logger.error('Failed to query audit logs', error as Error);
    return { logs: [], total: 0 };
  }
}

/**
 * Export audit logs (admin only)
 */
export function exportAuditLogs(logs: AuditLogEntry[]): string {
  const headers = [
    'timestamp',
    'event_type',
    'user_id',
    'user_email',
    'action',
    'status',
    'severity',
    'resource_type',
    'resource_id',
    'details',
  ];

  const rows = logs.map((log) => [
    log.timestamp,
    log.eventType,
    log.userId || '',
    log.userEmail || '',
    log.action,
    log.status,
    log.severity,
    log.resourceType || '',
    log.resourceId || '',
    JSON.stringify(log.details),
  ]);

  const csv = [headers.join(','), ...rows.map((row) => row.map((cell) => `"${cell}"`).join(','))].join('\n');

  return csv;
}

export default {
  logAuditEvent,
  createAuditLogger,
  queryAuditLogs,
  exportAuditLogs,
  syncPendingAuditLogs,
  getClientInfo,
};
