import { useState, useEffect, useCallback } from 'react';
import { supabase } from '../lib/supabase';
import { logger } from '../lib/logger';

/**
 * Session Management Service
 * Handles active session tracking and management
 */

export interface SessionInfo {
  id: string;
  userId: string;
  createdAt: string;
  expiresAt: string;
  lastActiveAt: string;
  ipAddress?: string;
  userAgent?: string;
  deviceInfo?: DeviceInfo;
  isCurrent: boolean;
}

export interface DeviceInfo {
  browser: string;
  os: string;
  device: string;
  isMobile: boolean;
}

/**
 * Parse user agent to extract device info
 */
export function parseUserAgent(userAgent: string): DeviceInfo {
  const ua = userAgent.toLowerCase();
  
  // Browser detection
  let browser = 'Unknown';
  if (ua.includes('chrome')) browser = 'Chrome';
  else if (ua.includes('firefox')) browser = 'Firefox';
  else if (ua.includes('safari') && !ua.includes('chrome')) browser = 'Safari';
  else if (ua.includes('edge')) browser = 'Edge';
  else if (ua.includes('opera')) browser = 'Opera';
  
  // OS detection
  let os = 'Unknown';
  if (ua.includes('windows')) os = 'Windows';
  else if (ua.includes('macintosh') || ua.includes('mac os')) os = 'macOS';
  else if (ua.includes('linux')) os = 'Linux';
  else if (ua.includes('android')) os = 'Android';
  else if (ua.includes('iphone') || ua.includes('ipad')) os = 'iOS';
  
  // Device detection
  let device = 'Desktop';
  const isMobile = /mobile|android|iphone|ipad/.test(ua);
  if (isMobile) {
    if (ua.includes('ipad')) device = 'iPad';
    else if (ua.includes('iphone')) device = 'iPhone';
    else if (ua.includes('android')) device = 'Android';
    else device = 'Mobile';
  }
  
  return { browser, os, device, isMobile };
}

/**
 * Get current session information
 */
export async function getCurrentSession(): Promise<SessionInfo | null> {
  try {
    const { data: { session }, error } = await supabase.auth.getSession();
    
    if (error || !session) {
      return null;
    }

    const deviceInfo = parseUserAgent(navigator.userAgent);
    
    return {
      id: session.access_token.slice(-32), // Use last 32 chars as session ID
      userId: session.user.id,
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      createdAt: new Date((session as any).created_at || Date.now()).toISOString(),
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      expiresAt: new Date((session as any).expires_at || Date.now() + 3600000).toISOString(),
      lastActiveAt: new Date().toISOString(),
      userAgent: navigator.userAgent,
      deviceInfo,
      isCurrent: true,
    };
  } catch (error) {
    logger.error('Failed to get current session', error as Error);
    return null;
  }
}

/**
 * Get all active sessions for user
 * Note: Supabase doesn't expose other sessions directly, 
 * so this would need a custom database table
 */
export async function getActiveSessions(): Promise<SessionInfo[]> {
  try {
    const currentSession = await getCurrentSession();
    
    if (!currentSession) {
      return [];
    }

    // In a real implementation, you would fetch from a sessions table
    // For now, return just the current session
    return [currentSession];
  } catch (error) {
    logger.error('Failed to get active sessions', error as Error);
    return [];
  }
}

/**
 * Sign out from all other sessions
 */
export async function signOutAllOtherSessions(): Promise<boolean> {
  try {
    const { error } = await supabase.auth.signOut({ scope: 'others' });
    
    if (error) {
      logger.error('Failed to sign out other sessions', error);
      return false;
    }

    logger.info('Signed out from all other sessions');
    return true;
  } catch (error) {
    logger.error('Sign out others error', error as Error);
    return false;
  }
}

/**
 * Sign out from all sessions
 */
export async function signOutAllSessions(): Promise<boolean> {
  try {
    const { error } = await supabase.auth.signOut({ scope: 'global' });
    
    if (error) {
      logger.error('Failed to sign out all sessions', error);
      return false;
    }

    logger.info('Signed out from all sessions');
    return true;
  } catch (error) {
    logger.error('Sign out all error', error as Error);
    return false;
  }
}

/**
 * Refresh current session
 */
export async function refreshSession(): Promise<boolean> {
  try {
    const { data, error } = await supabase.auth.refreshSession();
    
    if (error) {
      logger.error('Failed to refresh session', error);
      return false;
    }

    logger.info('Session refreshed');
    return !!data.session;
  } catch (error) {
    logger.error('Session refresh error', error as Error);
    return false;
  }
}

/**
 * Check if session is about to expire
 */
export function isSessionExpiringSoon(expiresAt: string, bufferMinutes: number = 5): boolean {
  const expirationTime = new Date(expiresAt).getTime();
  const now = Date.now();
  const bufferMs = bufferMinutes * 60 * 1000;
  
  return expirationTime - now < bufferMs;
}

/**
 * Session timeout configuration
 */
export interface SessionTimeoutConfig {
  warningMinutes: number;
  timeoutMinutes: number;
}

const DEFAULT_TIMEOUT_CONFIG: SessionTimeoutConfig = {
  warningMinutes: 5,
  timeoutMinutes: 30,
};

/**
 * React hook for session management
 */
export function useSessionManagement(config: Partial<SessionTimeoutConfig> = {}) {
  const [sessions, setSessions] = useState<SessionInfo[]>([]);
  const [currentSession, setCurrentSession] = useState<SessionInfo | null>(null);
  const [loading, setLoading] = useState(true);
  const [showTimeoutWarning, setShowTimeoutWarning] = useState(false);
  const [timeRemaining, setTimeRemaining] = useState<number>(0);

  const fullConfig = { ...DEFAULT_TIMEOUT_CONFIG, ...config };

  const loadSessions = useCallback(async () => {
    setLoading(true);
    
    const current = await getCurrentSession();
    setCurrentSession(current);
    
    const allSessions = await getActiveSessions();
    setSessions(allSessions);
    
    setLoading(false);
  }, []);

  const signOutOthers = useCallback(async () => {
    const success = await signOutAllOtherSessions();
    if (success) {
      await loadSessions();
    }
    return success;
  }, [loadSessions]);

  const signOutAll = useCallback(async () => {
    return signOutAllSessions();
  }, []);

  const extendSession = useCallback(async () => {
    const success = await refreshSession();
    if (success) {
      await loadSessions();
      setShowTimeoutWarning(false);
    }
    return success;
  }, [loadSessions]);

  // Check for session expiration
  useEffect(() => {
    if (!currentSession) return;

    const checkExpiration = () => {
      const expiresAt = new Date(currentSession.expiresAt).getTime();
      const now = Date.now();
      const remaining = Math.max(0, expiresAt - now);
      
      setTimeRemaining(remaining);
      
      const warningMs = fullConfig.warningMinutes * 60 * 1000;
      setShowTimeoutWarning(remaining < warningMs && remaining > 0);
    };

    checkExpiration();
    const interval = setInterval(checkExpiration, 30000); // Check every 30 seconds

    return () => clearInterval(interval);
  }, [currentSession, fullConfig.warningMinutes]);

  // Load sessions on mount
  useEffect(() => {
    loadSessions();
  }, [loadSessions]);

  return {
    sessions,
    currentSession,
    loading,
    showTimeoutWarning,
    timeRemaining,
    loadSessions,
    signOutOthers,
    signOutAll,
    extendSession,
  };
}

/**
 * Session activity tracker
 * Tracks user activity to extend session
 */
export function useSessionActivity() {
  const [lastActivity, setLastActivity] = useState<Date>(new Date());
  const [isActive, setIsActive] = useState(true);

  useEffect(() => {
    const activityEvents = ['mousedown', 'keydown', 'touchstart', 'scroll'];
    
    let inactivityTimeout: ReturnType<typeof setTimeout>;
    
    const handleActivity = () => {
      setLastActivity(new Date());
      setIsActive(true);
      
      clearTimeout(inactivityTimeout);
      inactivityTimeout = setTimeout(() => {
        setIsActive(false);
      }, 5 * 60 * 1000); // 5 minutes of inactivity
    };

    activityEvents.forEach(event => {
      window.addEventListener(event, handleActivity, { passive: true });
    });

    handleActivity(); // Initialize

    return () => {
      activityEvents.forEach(event => {
        window.removeEventListener(event, handleActivity);
      });
      clearTimeout(inactivityTimeout);
    };
  }, []);

  return { lastActivity, isActive };
}

export default {
  getCurrentSession,
  getActiveSessions,
  signOutAllOtherSessions,
  signOutAllSessions,
  refreshSession,
  isSessionExpiringSoon,
  parseUserAgent,
  useSessionManagement,
  useSessionActivity,
};
