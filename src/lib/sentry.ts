import * as Sentry from '@sentry/react';
import { browserTracingIntegration } from '@sentry/react';

const SENTRY_DSN = import.meta.env.VITE_SENTRY_DSN;
const ENVIRONMENT = import.meta.env.VITE_APP_ENV || 'development';
const RELEASE = import.meta.env.VITE_APP_VERSION || '1.0.0';

/**
 * Initialize Sentry for error tracking and performance monitoring
 */
export function initSentry(): void {
  if (!SENTRY_DSN) {
    console.warn('Sentry DSN not configured. Error tracking disabled.');
    return;
  }

  Sentry.init({
    dsn: SENTRY_DSN,
    environment: ENVIRONMENT,
    release: RELEASE,
    
    // Performance monitoring
    integrations: [browserTracingIntegration()],
    
    // Sampling rates
    tracesSampleRate: ENVIRONMENT === 'production' ? 0.1 : 1.0,
    replaysSessionSampleRate: ENVIRONMENT === 'production' ? 0.01 : 0.1,
    replaysOnErrorSampleRate: 1.0,
    
    // Error filtering
    beforeSend(event) {
      // Filter out non-error events in development
      if (ENVIRONMENT === 'development' && event.level !== 'error') {
        return null;
      }
      
      // Sanitize sensitive data
      if (event.exception) {
        event.exception.values?.forEach(value => {
          if (value.stacktrace) {
            value.stacktrace.frames?.forEach(frame => {
              // Remove query params from filenames
              if (frame.filename) {
                frame.filename = frame.filename.split('?')[0];
              }
            });
          }
        });
      }
      
      return event;
    },
    
    // Ignore common non-actionable errors
    ignoreErrors: [
      // Network errors
      'Network Error',
      'Failed to fetch',
      'AbortError',
      'TimeoutError',
      
      // Browser extensions
      /chrome-extension/,
      /moz-extension/,
      
      // Third-party scripts
      'Script error',
      'Non-Error promise rejection',
      
      // ResizeObserver loop limit exceeded (harmless)
      'ResizeObserver loop',
    ],
    
    denyUrls: [
      // Browser extensions
      /^chrome-extension:\/\//,
      /^moz-extension:\/\//,
      /googletagmanager\.com/,
      /google-analytics\.com/,
    ],
  });
}

/**
 * Set user context for Sentry
 */
export function setSentryUser(user: { id: string; email?: string; role?: string } | null): void {
  if (user) {
    Sentry.setUser({
      id: user.id,
      email: user.email,
      role: user.role,
    });
  } else {
    Sentry.setUser(null);
  }
}

/**
 * Add breadcrumb for debugging
 */
export function addBreadcrumb(
  message: string,
  category?: string,
  level: Sentry.SeverityLevel = 'info',
  data?: Record<string, unknown>
): void {
  Sentry.addBreadcrumb({
    message,
    category,
    level,
    data,
    timestamp: Date.now(),
  });
}

/**
 * Capture exception with additional context
 */
export function captureException(
  error: Error,
  context?: { tags?: Record<string, string>; extra?: Record<string, unknown> }
): void {
  Sentry.withScope((scope) => {
    if (context?.tags) {
      Object.entries(context.tags).forEach(([key, value]) => {
        scope.setTag(key, value);
      });
    }
    
    if (context?.extra) {
      scope.setExtras(context.extra);
    }
    
    Sentry.captureException(error);
  });
}

/**
 * Capture message
 */
export function captureMessage(
  message: string,
  level: Sentry.SeverityLevel = 'info'
): void {
  Sentry.captureMessage(message, level);
}

/**
 * Start a transaction for performance monitoring
 * Note: In Sentry v8, use Sentry.startInactiveSpan or Sentry.startSpan instead
 */
export function startTransaction(
  name: string,
  op: string
): any | null {
  // Sentry v8 API changed - transactions are started automatically
  // This function is kept for backwards compatibility
  return null;
}

/**
 * Create a child span for performance monitoring
 * Note: In Sentry v8, use Sentry.startSpan instead
 */
export function startSpan(
  parent: any,
  op: string,
  description: string
): any {
  // Sentry v8 API changed
  return null;
}

export { Sentry };
