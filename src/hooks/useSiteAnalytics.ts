import { useCallback } from 'react';
import { supabase } from '../lib/supabase';
import { useAuthStore } from '../stores/authStore';

export interface AnalyticsEvent {
  blockId: string;
  blockType: string;
  eventType: 'view' | 'click' | 'conversion' | 'hover';
  pageId: string;
  timestamp: string;
  metadata?: Record<string, any>;
}

export function useSiteAnalytics() {
  const { user } = useAuthStore();

  const trackEvent = useCallback(async (
    pageId: string,
    blockId: string,
    blockType: string,
    eventType: 'view' | 'click' | 'conversion' | 'hover',
    metadata?: Record<string, any>
  ) => {
    try {
      await supabase.from('site_analytics_events').insert({
        page_id: pageId,
        block_id: blockId,
        block_type: blockType,
        event_type: eventType,
        user_id: user?.id || null,
        metadata,
        created_at: new Date().toISOString(),
      });
    } catch (err) {
      console.error('Error tracking event:', err);
    }
  }, [user]);

  const trackBlockView = useCallback((pageId: string, blockId: string, blockType: string) => {
    trackEvent(pageId, blockId, blockType, 'view');
  }, [trackEvent]);

  const trackBlockClick = useCallback((
    pageId: string,
    blockId: string,
    blockType: string,
    metadata?: { ctaText?: string; destination?: string }
  ) => {
    trackEvent(pageId, blockId, blockType, 'click', metadata);
  }, [trackEvent]);

  const trackConversion = useCallback((
    pageId: string,
    blockId: string,
    blockType: string,
    metadata?: { value?: number; productId?: string }
  ) => {
    trackEvent(pageId, blockId, blockType, 'conversion', metadata);
  }, [trackEvent]);

  return {
    trackBlockView,
    trackBlockClick,
    trackConversion,
  };
}
