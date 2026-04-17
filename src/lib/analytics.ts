import { supabase } from '@/lib/supabase';
import { useEffect, useRef } from 'react';

// Types
export interface AnalyticsEvent {
  event_type: string;
  event_name: string;
  user_id?: string | null;
  session_id: string;
  properties: Record<string, any>;
  timestamp: string;
  url: string;
  referrer?: string;
  device_fingerprint?: string;
}

export interface FunnelStep {
  step_name: string;
  step_order: number;
  completed_at?: string;
  properties?: Record<string, any>;
}

export interface UserBehavior {
  page_views: number;
  time_on_page: number;
  scroll_depth: number;
  clicks: number;
  interactions: string[];
}

// Session management
const SESSION_DURATION = 30 * 60 * 1000; // 30 minutes

class AnalyticsService {
  private sessionId: string;
  private deviceFingerprint: string;
  private eventQueue: AnalyticsEvent[] = [];
  private flushInterval: NodeJS.Timeout | null = null;

  constructor() {
    this.sessionId = this.getOrCreateSessionId();
    this.deviceFingerprint = this.generateDeviceFingerprint();
    this.startFlushInterval();
    this.trackPageView();
  }

  private getOrCreateSessionId(): string {
    const stored = sessionStorage.getItem('analytics_session_id');
    const timestamp = sessionStorage.getItem('analytics_session_timestamp');
    const now = Date.now();

    if (stored && timestamp && now - parseInt(timestamp) < SESSION_DURATION) {
      sessionStorage.setItem('analytics_session_timestamp', now.toString());
      return stored;
    }

    const newSessionId = `sess_${Math.random().toString(36).substr(2, 9)}_${now}`;
    sessionStorage.setItem('analytics_session_id', newSessionId);
    sessionStorage.setItem('analytics_session_timestamp', now.toString());
    return newSessionId;
  }

  private generateDeviceFingerprint(): string {
    const canvas = document.createElement('canvas');
    const ctx = canvas.getContext('2d');
    if (!ctx) return 'unknown';
    ctx.textBaseline = 'top';
    ctx.font = '14px Arial';
    ctx.fillText('Analytics fingerprint', 2, 2);
    
    const fingerprint = [
      navigator.userAgent,
      navigator.language,
      screen.width,
      screen.height,
      screen.colorDepth,
      new Date().getTimezoneOffset(),
      canvas.toDataURL(),
      !!window.sessionStorage,
      !!window.localStorage,
    ].join('|');

    return btoa(fingerprint).slice(0, 32);
  }

  private startFlushInterval() {
    this.flushInterval = setInterval(() => {
      this.flushEvents();
    }, 5000); // Flush every 5 seconds

    // Also flush on page unload
    window.addEventListener('beforeunload', () => this.flushEvents());
  }

  private async flushEvents() {
    if (this.eventQueue.length === 0) return;

    const events = [...this.eventQueue];
    this.eventQueue = [];

    try {
      const { error } = await supabase.from('analytics_events').insert(events);
      if (error) {
        // Re-queue on error
        this.eventQueue.unshift(...events);
        console.error('Analytics flush error:', error);
      }
    } catch (err) {
      this.eventQueue.unshift(...events);
      console.error('Analytics flush failed:', err);
    }
  }

  private queueEvent(event: Partial<AnalyticsEvent>) {
    const fullEvent: AnalyticsEvent = {
      event_type: event.event_type || 'custom',
      event_name: event.event_name || 'unknown',
      user_id: event.user_id || null,
      session_id: this.sessionId,
      properties: event.properties || {},
      timestamp: new Date().toISOString(),
      url: window.location.href,
      referrer: document.referrer || undefined,
      device_fingerprint: this.deviceFingerprint,
    };

    this.eventQueue.push(fullEvent);

    // Flush immediately if queue is getting large
    if (this.eventQueue.length >= 10) {
      this.flushEvents();
    }
  }

  // Public tracking methods
  trackEvent(eventName: string, properties: Record<string, any> = {}, eventType: string = 'custom') {
    this.queueEvent({
      event_type: eventType,
      event_name: eventName,
      properties,
    });
  }

  trackPageView(properties: Record<string, any> = {}) {
    this.queueEvent({
      event_type: 'page_view',
      event_name: 'page_view',
      properties: {
        ...properties,
        title: document.title,
        path: window.location.pathname,
        search: window.location.search,
      },
    });
  }

  trackClick(elementName: string, properties: Record<string, any> = {}) {
    this.queueEvent({
      event_type: 'click',
      event_name: `click_${elementName}`,
      properties,
    });
  }

  trackConversion(conversionName: string, value?: number, properties: Record<string, any> = {}) {
    this.queueEvent({
      event_type: 'conversion',
      event_name: conversionName,
      properties: {
        ...properties,
        value,
        currency: 'USD',
      },
    });
  }

  // Funnel tracking
  async startFunnel(funnelName: string, userId?: string): Promise<string> {
    const funnelId = `funnel_${Math.random().toString(36).substr(2, 9)}`;
    
    await supabase.from('conversion_funnels').insert({
      funnel_id: funnelId,
      funnel_name: funnelName,
      user_id: userId || null,
      session_id: this.sessionId,
      started_at: new Date().toISOString(),
      status: 'in_progress',
    });

    return funnelId;
  }

  async trackFunnelStep(funnelId: string, stepName: string, stepOrder: number, properties: Record<string, any> = {}) {
    await supabase.from('funnel_steps').insert({
      funnel_id: funnelId,
      step_name: stepName,
      step_order: stepOrder,
      completed_at: new Date().toISOString(),
      properties,
    });
  }

  async completeFunnel(funnelId: string, success: boolean = true, properties: Record<string, any> = {}) {
    await supabase.from('conversion_funnels').update({
      completed_at: new Date().toISOString(),
      status: success ? 'completed' : 'abandoned',
      properties,
    }).eq('funnel_id', funnelId);
  }

  // User behavior tracking
  trackUserBehavior(behavior: Partial<UserBehavior>) {
    this.queueEvent({
      event_type: 'behavior',
      event_name: 'user_behavior',
      properties: behavior,
    });
  }

  // Performance tracking
  trackPerformance(metric: string, value: number, properties: Record<string, any> = {}) {
    this.queueEvent({
      event_type: 'performance',
      event_name: metric,
      properties: {
        ...properties,
        value,
        unit: 'ms',
      },
    });
  }

  // Error tracking
  trackError(error: Error, context: Record<string, any> = {}) {
    this.queueEvent({
      event_type: 'error',
      event_name: error.name,
      properties: {
        ...context,
        message: error.message,
        stack: error.stack,
      },
    });
  }

  destroy() {
    if (this.flushInterval) {
      clearInterval(this.flushInterval);
    }
    this.flushEvents();
  }
}

// Singleton instance
let analyticsInstance: AnalyticsService | null = null;

export function initAnalytics(): AnalyticsService {
  if (!analyticsInstance) {
    analyticsInstance = new AnalyticsService();
  }
  return analyticsInstance;
}

export function getAnalytics(): AnalyticsService | null {
  return analyticsInstance;
}

// React Hook
export function useAnalytics() {
  const analyticsRef = useRef<AnalyticsService | null>(null);

  useEffect(() => {
    analyticsRef.current = initAnalytics();
    return () => {
      // Don't destroy on unmount, keep for session
    };
  }, []);

  const track = (eventName: string, properties?: Record<string, any>) => {
    analyticsRef.current?.trackEvent(eventName, properties);
  };

  const trackClick = (elementName: string, properties?: Record<string, any>) => {
    analyticsRef.current?.trackClick(elementName, properties);
  };

  const trackConversion = (name: string, value?: number, properties?: Record<string, any>) => {
    analyticsRef.current?.trackConversion(name, value, properties);
  };

  const startFunnel = async (funnelName: string, userId?: string) => {
    return analyticsRef.current?.startFunnel(funnelName, userId);
  };

  const trackFunnelStep = async (funnelId: string, stepName: string, stepOrder: number, properties?: Record<string, any>) => {
    return analyticsRef.current?.trackFunnelStep(funnelId, stepName, stepOrder, properties);
  };

  const completeFunnel = async (funnelId: string, success?: boolean, properties?: Record<string, any>) => {
    return analyticsRef.current?.completeFunnel(funnelId, success, properties);
  };

  return {
    track,
    trackClick,
    trackConversion,
    startFunnel,
    trackFunnelStep,
    completeFunnel,
  };
}

// Page view tracking hook
export function usePageViewTracking(pageName: string, properties: Record<string, any> = {}) {
  const analytics = useAnalytics();

  useEffect(() => {
    analytics.track('page_view', { page_name: pageName, ...properties });
  }, [pageName]);
}

// Click tracking helper
export function trackElementClick(elementName: string, properties: Record<string, any> = {}) {
  const analytics = getAnalytics();
  analytics?.trackClick(elementName, properties);
}
