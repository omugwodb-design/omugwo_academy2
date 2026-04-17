import { useState, useEffect, useCallback } from 'react';
import { supabase } from '../lib/supabase';
import { logger } from '../lib/logger';
import { createAuditLogger } from '../lib/audit';

/**
 * Device Tracking Service
 * Tracks user devices for security and session management
 */

export interface DeviceInfo {
  id: string;
  userId: string;
  deviceId: string;
  deviceName: string;
  deviceType: 'desktop' | 'mobile' | 'tablet' | 'unknown';
  browser: string;
  browserVersion: string;
  os: string;
  osVersion: string;
  ipAddress?: string;
  userAgent: string;
  screenResolution: string;
  timezone: string;
  language: string;
  fingerprint?: string;
  isTrusted: boolean;
  isCurrent: boolean;
  lastSeenAt: string;
  firstSeenAt: string;
}

export interface DeviceFingerprint {
  canvas: string;
  webgl: string;
  fonts: string[];
  plugins: string[];
  screen: {
    width: number;
    height: number;
    colorDepth: number;
  };
  timezone: string;
  touchSupport: boolean;
}

/**
 * Generate a simple device fingerprint
 */
export async function generateDeviceFingerprint(): Promise<string> {
  const components: string[] = [];

  // Screen characteristics
  components.push(`${screen.width}x${screen.height}`);
  components.push(`${screen.colorDepth}`);
  components.push(`${screen.pixelDepth}`);

  // Timezone
  components.push(Intl.DateTimeFormat().resolvedOptions().timeZone);
  components.push(`${new Date().getTimezoneOffset()}`);

  // Languages
  components.push(navigator.language);
  components.push(navigator.languages?.join(',') || '');

  // Hardware
  components.push(`${navigator.hardwareConcurrency || 'unknown'}`);
  components.push(`${(navigator as { deviceMemory?: number }).deviceMemory || 'unknown'}`);

  // Touch support
  components.push(`${'ontouchstart' in window}`);

  // Canvas fingerprint (simplified)
  try {
    const canvas = document.createElement('canvas');
    const ctx = canvas.getContext('2d');
    if (ctx) {
      ctx.textBaseline = 'top';
      ctx.font = '14px Arial';
      ctx.fillText('Device Fingerprint', 2, 2);
      components.push(canvas.toDataURL().slice(-50));
    }
  } catch {
    components.push('canvas_unavailable');
  }

  // Hash the components
  const combined = components.join('|');
  const encoder = new TextEncoder();
  const data = encoder.encode(combined);
  const hashBuffer = await crypto.subtle.digest('SHA-256', data);
  const hashArray = Array.from(new Uint8Array(hashBuffer));
  return hashArray.map(b => b.toString(16).padStart(2, '0')).join('');
}

/**
 * Parse user agent for device info
 */
export function parseDeviceInfo(): Omit<
  DeviceInfo,
  'id' | 'userId' | 'deviceId' | 'ipAddress' | 'fingerprint' | 'isTrusted' | 'isCurrent' | 'lastSeenAt' | 'firstSeenAt'
> {
  const ua = navigator.userAgent;

  // Browser detection
  let browser = 'Unknown';
  let browserVersion = '';
  
  if (ua.includes('Firefox/')) {
    browser = 'Firefox';
    browserVersion = ua.match(/Firefox\/([0-9.]+)/)?.[1] || '';
  } else if (ua.includes('Chrome/') && !ua.includes('Edg/')) {
    browser = 'Chrome';
    browserVersion = ua.match(/Chrome\/([0-9.]+)/)?.[1] || '';
  } else if (ua.includes('Safari/') && !ua.includes('Chrome/')) {
    browser = 'Safari';
    browserVersion = ua.match(/Version\/([0-9.]+)/)?.[1] || '';
  } else if (ua.includes('Edg/')) {
    browser = 'Edge';
    browserVersion = ua.match(/Edg\/([0-9.]+)/)?.[1] || '';
  }

  // OS detection
  let os = 'Unknown';
  let osVersion = '';
  
  if (ua.includes('Windows NT')) {
    os = 'Windows';
    osVersion = ua.match(/Windows NT ([0-9.]+)/)?.[1] || '';
  } else if (ua.includes('Mac OS X')) {
    os = 'macOS';
    osVersion = ua.match(/Mac OS X ([0-9_]+)/)?.[1]?.replace(/_/g, '.') || '';
  } else if (ua.includes('Linux')) {
    os = 'Linux';
  } else if (ua.includes('Android')) {
    os = 'Android';
    osVersion = ua.match(/Android ([0-9.]+)/)?.[1] || '';
  } else if (ua.includes('iPhone') || ua.includes('iPad')) {
    os = 'iOS';
    osVersion = ua.match(/OS ([0-9_]+)/)?.[1]?.replace(/_/g, '.') || '';
  }

  // Device type detection
  let deviceType: DeviceInfo['deviceType'] = 'desktop';
  if (/iPad|Android(?!.*Mobile)/i.test(ua)) {
    deviceType = 'tablet';
  } else if (/Mobile|iPhone|Android|iP(ad|od)/i.test(ua)) {
    deviceType = 'mobile';
  }

  // Device name
  let deviceName = `${os} ${deviceType}`;
  if (deviceType === 'mobile' || deviceType === 'tablet') {
    if (ua.includes('iPhone')) deviceName = 'iPhone';
    else if (ua.includes('iPad')) deviceName = 'iPad';
    else if (ua.includes('Samsung')) deviceName = 'Samsung Device';
    else if (ua.includes('Pixel')) deviceName = 'Google Pixel';
  }

  return {
    deviceName,
    deviceType,
    browser,
    browserVersion,
    os,
    osVersion,
    userAgent: ua,
    screenResolution: `${screen.width}x${screen.height}`,
    timezone: Intl.DateTimeFormat().resolvedOptions().timeZone,
    language: navigator.language,
  };
}

/**
 * Register current device
 */
export async function registerDevice(userId: string): Promise<DeviceInfo | null> {
  try {
    const fingerprint = await generateDeviceFingerprint();
    const deviceInfo = parseDeviceInfo();
    const deviceId = fingerprint.slice(0, 32);

    const device: Omit<DeviceInfo, 'id'> = {
      userId,
      deviceId,
      ...deviceInfo,
      fingerprint,
      isTrusted: false,
      isCurrent: true,
      lastSeenAt: new Date().toISOString(),
      firstSeenAt: new Date().toISOString(),
    };

    // Check if device already exists
    const { data: existing } = await supabase
      .from('user_devices')
      .select('*')
      .eq('user_id', userId)
      .eq('device_id', deviceId)
      .maybeSingle();

    if (existing) {
      // Update last seen
      await supabase
        .from('user_devices')
        .update({ last_seen_at: device.lastSeenAt })
        .eq('id', existing.id);

      // Log device recognition
      const audit = createAuditLogger(userId);
      await audit.log('security.data_access', 'Device recognized', {
        status: 'success',
        severity: 'info',
        details: { deviceId, deviceName: device.deviceName },
      });

      return { ...existing, isCurrent: true } as DeviceInfo;
    }

    // New device - insert
    const { data, error } = await supabase
      .from('user_devices')
      .insert({
        user_id: userId,
        device_id: deviceId,
        device_name: device.deviceName,
        device_type: device.deviceType,
        browser: device.browser,
        browser_version: device.browserVersion,
        os: device.os,
        os_version: device.osVersion,
        fingerprint: device.fingerprint,
        is_trusted: false,
        last_seen_at: device.lastSeenAt,
        first_seen_at: device.firstSeenAt,
        user_agent: device.userAgent,
        screen_resolution: device.screenResolution,
        timezone: device.timezone,
        language: device.language,
      })
      .select('id, user_id, device_id, device_name, browser, os, is_trusted, last_seen_at, first_seen_at')
      .single();

    if (error) throw error;

    // Log new device
    const audit = createAuditLogger(userId);
    await audit.suspiciousActivity('New device detected', {
      deviceId,
      deviceName: device.deviceName,
      browser: device.browser,
      os: device.os,
    });

    return {
      id: data.id,
      userId: data.user_id,
      deviceId: data.device_id,
      deviceName: data.device_name,
      deviceType: device.deviceType,
      browser: data.browser,
      browserVersion: device.browserVersion,
      os: data.os,
      osVersion: device.osVersion,
      userAgent: device.userAgent,
      screenResolution: device.screenResolution,
      timezone: device.timezone,
      language: device.language,
      isTrusted: data.is_trusted,
      isCurrent: true,
      lastSeenAt: data.last_seen_at,
      firstSeenAt: data.first_seen_at,
    } as DeviceInfo;
  } catch (error) {
    logger.error('Failed to register device', error as Error);
    return null;
  }
}

/**
 * Get all devices for user
 */
export async function getUserDevices(userId: string): Promise<DeviceInfo[]> {
  try {
    const currentFingerprint = await generateDeviceFingerprint();
    const currentDeviceId = currentFingerprint.slice(0, 32);

    const { data, error } = await supabase
      .from('user_devices')
      .select('*')
      .eq('user_id', userId)
      .order('last_seen_at', { ascending: false });

    if (error) throw error;

    return (data || []).map((d) => ({
      id: d.id,
      userId: d.user_id,
      deviceId: d.device_id,
      deviceName: d.device_name,
      deviceType: d.device_type,
      browser: d.browser,
      browserVersion: d.browser_version,
      os: d.os,
      osVersion: d.os_version,
      ipAddress: d.ip_address,
      userAgent: d.user_agent,
      screenResolution: d.screen_resolution,
      timezone: d.timezone,
      language: d.language,
      fingerprint: d.fingerprint,
      isTrusted: d.is_trusted,
      isCurrent: d.device_id === currentDeviceId,
      lastSeenAt: d.last_seen_at,
      firstSeenAt: d.first_seen_at,
    }));
  } catch (error) {
    logger.error('Failed to get user devices', error as Error);
    return [];
  }
}

/**
 * Trust a device
 */
export async function trustDevice(userId: string, deviceId: string): Promise<boolean> {
  try {
    const { error } = await supabase
      .from('user_devices')
      .update({ is_trusted: true, trusted_at: new Date().toISOString() })
      .eq('user_id', userId)
      .eq('device_id', deviceId);

    if (error) throw error;

    const audit = createAuditLogger(userId);
    await audit.log('security.data_access', 'Device trusted', {
      status: 'success',
      severity: 'info',
      details: { deviceId },
    });

    return true;
  } catch (error) {
    logger.error('Failed to trust device', error as Error);
    return false;
  }
}

/**
 * Untrust/revoke a device
 */
export async function revokeDevice(userId: string, deviceId: string): Promise<boolean> {
  try {
    const { error } = await supabase
      .from('user_devices')
      .delete()
      .eq('user_id', userId)
      .eq('device_id', deviceId);

    if (error) throw error;

    const audit = createAuditLogger(userId);
    await audit.log('security.data_access', 'Device revoked', {
      status: 'success',
      severity: 'warning',
      details: { deviceId },
    });

    return true;
  } catch (error) {
    logger.error('Failed to revoke device', error as Error);
    return false;
  }
}

/**
 * Check if current device is trusted
 */
export async function isCurrentDeviceTrusted(userId: string): Promise<boolean> {
  try {
    const fingerprint = await generateDeviceFingerprint();
    const deviceId = fingerprint.slice(0, 32);

    const { data } = await supabase
      .from('user_devices')
      .select('is_trusted')
      .eq('user_id', userId)
      .eq('device_id', deviceId)
      .maybeSingle();

    return data?.is_trusted || false;
  } catch {
    return false;
  }
}

/**
 * React hook for device management
 */
export function useDeviceTracking(userId?: string) {
  const [devices, setDevices] = useState<DeviceInfo[]>([]);
  const [currentDevice, setCurrentDevice] = useState<DeviceInfo | null>(null);
  const [loading, setLoading] = useState(true);
  const [newDeviceDetected, setNewDeviceDetected] = useState(false);

  const loadDevices = useCallback(async () => {
    if (!userId) return;

    setLoading(true);
    const userDevices = await getUserDevices(userId);
    setDevices(userDevices);

    const current = userDevices.find((d) => d.isCurrent);
    setCurrentDevice(current || null);

    // Check if this is a new device
    if (current && new Date(current.firstSeenAt).getTime() > Date.now() - 60000) {
      setNewDeviceDetected(true);
    }

    setLoading(false);
  }, [userId]);

  const trustCurrentDevice = useCallback(async () => {
    if (!userId || !currentDevice) return false;

    const success = await trustDevice(userId, currentDevice.deviceId);
    if (success) {
      await loadDevices();
    }
    return success;
  }, [userId, currentDevice, loadDevices]);

  const revokeDeviceById = useCallback(
    async (deviceId: string) => {
      if (!userId) return false;

      const success = await revokeDevice(userId, deviceId);
      if (success) {
        await loadDevices();
      }
      return success;
    },
    [userId, loadDevices]
  );

  const dismissNewDeviceAlert = useCallback(() => {
    setNewDeviceDetected(false);
  }, []);

  useEffect(() => {
    if (userId) {
      loadDevices();
    }
  }, [userId, loadDevices]);

  return {
    devices,
    currentDevice,
    loading,
    newDeviceDetected,
    loadDevices,
    trustCurrentDevice,
    revokeDevice: revokeDeviceById,
    dismissNewDeviceAlert,
  };
}

export default {
  generateDeviceFingerprint,
  parseDeviceInfo,
  registerDevice,
  getUserDevices,
  trustDevice,
  revokeDevice,
  isCurrentDeviceTrusted,
  useDeviceTracking,
};
