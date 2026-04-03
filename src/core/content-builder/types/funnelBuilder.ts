/**
 * Funnel Builder Types and Utilities
 * Manages funnel steps, connections, and tracking
 */

import type { UnifiedBlock } from '../types/blocks';

// Funnel Step Types
export type FunnelStepType = 
  | 'landing'      // Landing page
  | 'optin'        // Email capture
  | 'sales'        // Sales page
  | 'upsell'       // Upsell offer
  | 'downsell'     // Downsell offer
  | 'checkout'     // Checkout page
  | 'thankyou'     // Thank you page
  | 'webinar'      // Webinar registration
  | 'application'  // Application form
  | 'survey'       // Survey/questionnaire
  | 'custom';      // Custom step

// Funnel Step
export interface FunnelStep {
  id: string;
  name: string;
  type: FunnelStepType;
  order: number;
  blocks: UnifiedBlock[];
  settings: FunnelStepSettings;
  tracking: FunnelStepTracking;
  connections: FunnelConnection[];
}

// Step Settings
export interface FunnelStepSettings {
  // Visibility
  isPublished: boolean;
  publishDate?: string;
  unpublishDate?: string;
  
  // Access Control
  requireAuth: boolean;
  allowedRoles?: string[];
  password?: string;
  
  // SEO
  slug: string;
  title: string;
  description: string;
  ogImage?: string;
  
  // Timing
  autoAdvance?: boolean;
  autoAdvanceDelay?: number; // seconds
  
  // Redirects
  redirectUrl?: string;
  redirectDelay?: number;
  
  // Custom Code
  headCode?: string;
  bodyCode?: string;
}

// Step Tracking
export interface FunnelStepTracking {
  // Analytics
  pageViews: number;
  uniqueVisitors: number;
  
  // Conversions
  visitors: number;        // Total visitors
  conversions: number;     // Completed actions
  conversionRate: number;  // conversions / visitors
  
  // Revenue (for sales steps)
  revenue?: number;
  averageOrderValue?: number;
  
  // Time metrics
  averageTimeOnPage?: number; // seconds
  bounceRate?: number;        // percentage
  
  // Form metrics (for optin/survey steps)
  formSubmissions?: number;
  formStarts?: number;
  formAbandonRate?: number;
}

// Connection between steps
export interface FunnelConnection {
  id: string;
  fromStepId: string;
  toStepId: string;
  condition?: FunnelCondition;
  label: string;
  order: number;
}

// Conditions for conditional paths
export interface FunnelCondition {
  type: 'always' | 'click' | 'form_submit' | 'purchase' | 'tag' | 'url_param' | 'custom';
  value?: string;
  operator?: 'equals' | 'contains' | 'starts_with' | 'ends_with' | 'gt' | 'lt' | 'gte' | 'lte';
  targetValue?: string;
}

// Funnel
export interface Funnel {
  id: string;
  name: string;
  description?: string;
  status: 'draft' | 'active' | 'paused' | 'archived';
  steps: FunnelStep[];
  settings: FunnelSettings;
  tracking: FunnelTracking;
  createdAt: string;
  updatedAt: string;
}

// Funnel Settings
export interface FunnelSettings {
  // Entry Point
  entryUrl: string;
  domain?: string;
  
  // Global Settings
  defaultTheme: 'light' | 'dark' | 'custom';
  customCss?: string;
  
  // Email Integration
  emailProvider?: 'mailchimp' | 'convertkit' | 'activecampaign' | 'klaviyo' | 'custom';
  emailListId?: string;
  emailTags?: string[];
  
  // Payment Integration
  paymentProvider?: 'stripe' | 'paypal' | 'paddle' | 'gumroad';
  productId?: string;
  priceId?: string;
  
  // Tracking
  googleAnalyticsId?: string;
  facebookPixelId?: string;
  customTrackingCode?: string;
  
  // Notifications
  notifyOnLead?: boolean;
  notifyOnSale?: boolean;
  notificationEmail?: string;
  
  // Limits
  maxVisitors?: number;
  expiresAt?: string;
}

// Funnel Tracking
export interface FunnelTracking {
  totalVisitors: number;
  totalLeads: number;
  totalSales: number;
  totalRevenue: number;
  conversionRate: number;
  
  // Step-by-step metrics
  stepMetrics: Record<string, {
    visitors: number;
    conversions: number;
    conversionRate: number;
    dropOff: number;
  }>;
  
  // Time-based metrics
  dailyStats: Array<{
    date: string;
    visitors: number;
    leads: number;
    sales: number;
    revenue: number;
  }>;
}

// Funnel Template
export interface FunnelTemplate {
  id: string;
  name: string;
  description: string;
  category: 'lead_gen' | 'webinar' | 'sales' | 'product_launch' | 'application' | 'survey';
  steps: Omit<FunnelStep, 'id' | 'order' | 'tracking'>[];
  thumbnail?: string;
  isPremium: boolean;
}

// Default step settings
export const getDefaultStepSettings = (type: FunnelStepType): Partial<FunnelStepSettings> => {
  const defaults: Record<FunnelStepType, Partial<FunnelStepSettings>> = {
    landing: {
      isPublished: false,
      requireAuth: false,
      slug: '',
      title: 'Welcome',
      description: '',
    },
    optin: {
      isPublished: false,
      requireAuth: false,
      slug: 'optin',
      title: 'Sign Up',
      description: '',
    },
    sales: {
      isPublished: false,
      requireAuth: false,
      slug: 'offer',
      title: 'Special Offer',
      description: '',
    },
    upsell: {
      isPublished: false,
      requireAuth: false,
      slug: 'upsell',
      title: 'Upgrade Your Order',
      description: '',
    },
    downsell: {
      isPublished: false,
      requireAuth: false,
      slug: 'downsell',
      title: 'Special Offer',
      description: '',
    },
    checkout: {
      isPublished: false,
      requireAuth: false,
      slug: 'checkout',
      title: 'Complete Your Order',
      description: '',
    },
    thankyou: {
      isPublished: false,
      requireAuth: false,
      slug: 'thank-you',
      title: 'Thank You!',
      description: '',
    },
    webinar: {
      isPublished: false,
      requireAuth: false,
      slug: 'webinar',
      title: 'Webinar Registration',
      description: '',
    },
    application: {
      isPublished: false,
      requireAuth: false,
      slug: 'apply',
      title: 'Application',
      description: '',
    },
    survey: {
      isPublished: false,
      requireAuth: false,
      slug: 'survey',
      title: 'Survey',
      description: '',
    },
    custom: {
      isPublished: false,
      requireAuth: false,
      slug: '',
      title: '',
      description: '',
    },
  };
  
  return defaults[type];
};

// Default step tracking
export const getDefaultStepTracking = (): FunnelStepTracking => ({
  pageViews: 0,
  uniqueVisitors: 0,
  visitors: 0,
  conversions: 0,
  conversionRate: 0,
});

// Create new funnel step
export const createFunnelStep = (
  type: FunnelStepType,
  name: string,
  order: number
): FunnelStep => ({
  id: 'step_' + Math.random().toString(36).substring(2, 11),
  name,
  type,
  order,
  blocks: [],
  settings: {
    isPublished: false,
    requireAuth: false,
    slug: '',
    title: name,
    description: '',
    ...getDefaultStepSettings(type),
  } as FunnelStepSettings,
  tracking: getDefaultStepTracking(),
  connections: [],
});

// Create connection between steps
export const createConnection = (
  fromStepId: string,
  toStepId: string,
  label: string = 'Next',
  condition?: FunnelCondition
): FunnelConnection => ({
  id: 'conn_' + Math.random().toString(36).substring(2, 11),
  fromStepId,
  toStepId,
  label,
  condition: condition || { type: 'always' },
  order: 0,
});

// Funnel Templates
export const FUNNEL_TEMPLATES: FunnelTemplate[] = [
  {
    id: 'lead-magnet',
    name: 'Lead Magnet Funnel',
    description: 'Capture leads with a free offer',
    category: 'lead_gen',
    isPremium: false,
    steps: [
      {
        name: 'Landing Page',
        type: 'landing',
        blocks: [],
        settings: getDefaultStepSettings('landing') as FunnelStepSettings,
        connections: [],
      },
      {
        name: 'Opt-in Form',
        type: 'optin',
        blocks: [],
        settings: getDefaultStepSettings('optin') as FunnelStepSettings,
        connections: [],
      },
      {
        name: 'Thank You',
        type: 'thankyou',
        blocks: [],
        settings: getDefaultStepSettings('thankyou') as FunnelStepSettings,
        connections: [],
      },
    ],
  },
  {
    id: 'webinar-funnel',
    name: 'Webinar Funnel',
    description: 'Register attendees for your webinar',
    category: 'webinar',
    isPremium: false,
    steps: [
      {
        name: 'Webinar Landing',
        type: 'landing',
        blocks: [],
        settings: getDefaultStepSettings('landing') as FunnelStepSettings,
        connections: [],
      },
      {
        name: 'Registration',
        type: 'webinar',
        blocks: [],
        settings: getDefaultStepSettings('webinar') as FunnelStepSettings,
        connections: [],
      },
      {
        name: 'Thank You',
        type: 'thankyou',
        blocks: [],
        settings: getDefaultStepSettings('thankyou') as FunnelStepSettings,
        connections: [],
      },
    ],
  },
  {
    id: 'sales-funnel',
    name: 'Sales Funnel',
    description: 'Convert visitors into customers',
    category: 'sales',
    isPremium: true,
    steps: [
      {
        name: 'Sales Page',
        type: 'sales',
        blocks: [],
        settings: getDefaultStepSettings('sales') as FunnelStepSettings,
        connections: [],
      },
      {
        name: 'Checkout',
        type: 'checkout',
        blocks: [],
        settings: getDefaultStepSettings('checkout') as FunnelStepSettings,
        connections: [],
      },
      {
        name: 'Upsell',
        type: 'upsell',
        blocks: [],
        settings: getDefaultStepSettings('upsell') as FunnelStepSettings,
        connections: [],
      },
      {
        name: 'Thank You',
        type: 'thankyou',
        blocks: [],
        settings: getDefaultStepSettings('thankyou') as FunnelStepSettings,
        connections: [],
      },
    ],
  },
  {
    id: 'product-launch',
    name: 'Product Launch Funnel',
    description: 'Launch your product with maximum impact',
    category: 'product_launch',
    isPremium: true,
    steps: [
      {
        name: 'Pre-Launch Page',
        type: 'landing',
        blocks: [],
        settings: getDefaultStepSettings('landing') as FunnelStepSettings,
        connections: [],
      },
      {
        name: 'Waitlist',
        type: 'optin',
        blocks: [],
        settings: getDefaultStepSettings('optin') as FunnelStepSettings,
        connections: [],
      },
      {
        name: 'Sales Page',
        type: 'sales',
        blocks: [],
        settings: getDefaultStepSettings('sales') as FunnelStepSettings,
        connections: [],
      },
      {
        name: 'Checkout',
        type: 'checkout',
        blocks: [],
        settings: getDefaultStepSettings('checkout') as FunnelStepSettings,
        connections: [],
      },
      {
        name: 'Thank You',
        type: 'thankyou',
        blocks: [],
        settings: getDefaultStepSettings('thankyou') as FunnelStepSettings,
        connections: [],
      },
    ],
  },
];

// Calculate funnel metrics
export const calculateFunnelMetrics = (funnel: Funnel): FunnelTracking => {
  const tracking: FunnelTracking = {
    totalVisitors: 0,
    totalLeads: 0,
    totalSales: 0,
    totalRevenue: 0,
    conversionRate: 0,
    stepMetrics: {},
    dailyStats: [],
  };
  
  // Calculate from steps
  funnel.steps.forEach((step, index) => {
    tracking.stepMetrics[step.id] = {
      visitors: step.tracking.visitors,
      conversions: step.tracking.conversions,
      conversionRate: step.tracking.conversionRate,
      dropOff: index > 0 
        ? (funnel.steps[index - 1].tracking.visitors - step.tracking.visitors) / funnel.steps[index - 1].tracking.visitors 
        : 0,
    };
    
    if (index === 0) {
      tracking.totalVisitors = step.tracking.visitors;
    }
    
    if (step.type === 'optin' || step.type === 'webinar') {
      tracking.totalLeads += step.tracking.conversions;
    }
    
    if (step.type === 'sales' || step.type === 'checkout' || step.type === 'upsell') {
      tracking.totalSales += step.tracking.conversions;
      tracking.totalRevenue += step.tracking.revenue || 0;
    }
  });
  
  // Calculate overall conversion rate
  tracking.conversionRate = tracking.totalVisitors > 0 
    ? (tracking.totalSales / tracking.totalVisitors) * 100 
    : 0;
  
  return tracking;
};
