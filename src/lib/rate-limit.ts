/**
 * Rate Limiting Utility
 * Provides client-side rate limiting for API calls and user actions
 */

interface RateLimitEntry {
  count: number;
  firstRequest: number;
  windowStart: number;
}

interface RateLimitConfig {
  maxRequests: number;
  windowMs: number;
  keyPrefix?: string;
}

const DEFAULT_CONFIG: RateLimitConfig = {
  maxRequests: 10,
  windowMs: 60000, // 1 minute
  keyPrefix: 'rl_',
};

// In-memory store for rate limiting
const rateLimitStore = new Map<string, RateLimitEntry>();

/**
 * Check if a request should be rate limited
 */
export function checkRateLimit(
  key: string,
  config: Partial<RateLimitConfig> = {}
): { allowed: boolean; remaining: number; resetTime: number; retryAfter: number } {
  const fullConfig = { ...DEFAULT_CONFIG, ...config };
  const fullKey = `${fullConfig.keyPrefix}${key}`;
  const now = Date.now();

  const entry = rateLimitStore.get(fullKey);

  // Clean up expired entries
  if (entry && now - entry.windowStart > fullConfig.windowMs) {
    rateLimitStore.delete(fullKey);
  }

  const currentEntry = rateLimitStore.get(fullKey);

  if (!currentEntry) {
    // First request in window
    rateLimitStore.set(fullKey, {
      count: 1,
      firstRequest: now,
      windowStart: now,
    });

    return {
      allowed: true,
      remaining: fullConfig.maxRequests - 1,
      resetTime: now + fullConfig.windowMs,
      retryAfter: 0,
    };
  }

  // Check if within limit
  if (currentEntry.count >= fullConfig.maxRequests) {
    const resetTime = currentEntry.windowStart + fullConfig.windowMs;
    const retryAfter = Math.ceil((resetTime - now) / 1000);

    return {
      allowed: false,
      remaining: 0,
      resetTime,
      retryAfter,
    };
  }

  // Increment count
  currentEntry.count++;
  rateLimitStore.set(fullKey, currentEntry);

  return {
    allowed: true,
    remaining: fullConfig.maxRequests - currentEntry.count,
    resetTime: currentEntry.windowStart + fullConfig.windowMs,
    retryAfter: 0,
  };
}

/**
 * Reset rate limit for a key
 */
export function resetRateLimit(key: string, keyPrefix = 'rl_'): void {
  const fullKey = `${keyPrefix}${key}`;
  rateLimitStore.delete(fullKey);
}

/**
 * Get current rate limit status without incrementing
 */
export function getRateLimitStatus(
  key: string,
  config: Partial<RateLimitConfig> = {}
): { count: number; remaining: number; resetTime: number } {
  const fullConfig = { ...DEFAULT_CONFIG, ...config };
  const fullKey = `${fullConfig.keyPrefix}${key}`;
  const now = Date.now();

  const entry = rateLimitStore.get(fullKey);

  if (!entry || now - entry.windowStart > fullConfig.windowMs) {
    return {
      count: 0,
      remaining: fullConfig.maxRequests,
      resetTime: now + fullConfig.windowMs,
    };
  }

  return {
    count: entry.count,
    remaining: Math.max(0, fullConfig.maxRequests - entry.count),
    resetTime: entry.windowStart + fullConfig.windowMs,
  };
}

/**
 * Predefined rate limit configurations for common use cases
 */
export const RateLimits = {
  // API calls - 30 requests per minute
  api: { maxRequests: 30, windowMs: 60000 },
  
  // Authentication attempts - 5 per 15 minutes
  auth: { maxRequests: 5, windowMs: 900000 },
  
  // Password reset - 3 per hour
  passwordReset: { maxRequests: 3, windowMs: 3600000 },
  
  // Contact form - 5 per hour
  contact: { maxRequests: 5, windowMs: 3600000 },
  
  // Newsletter signup - 3 per hour
  newsletter: { maxRequests: 3, windowMs: 3600000 },
  
  // Search - 60 per minute
  search: { maxRequests: 60, windowMs: 60000 },
  
  // Payment attempts - 10 per 5 minutes
  payment: { maxRequests: 10, windowMs: 300000 },
  
  // File uploads - 5 per 10 minutes
  upload: { maxRequests: 5, windowMs: 600000 },
  
  // Comments/posts - 20 per hour
  content: { maxRequests: 20, windowMs: 3600000 },
  
  // Generic form submissions - 10 per minute
  form: { maxRequests: 10, windowMs: 60000 },
};

/**
 * Higher-order function to wrap async functions with rate limiting
 */
export function withRateLimit<T extends (...args: unknown[]) => Promise<unknown>>(
  fn: T,
  key: string,
  config: Partial<RateLimitConfig> = {}
): (...args: Parameters<T>) => Promise<ReturnType<T>> {
  return async (...args: Parameters<T>): Promise<ReturnType<T>> => {
    const result = checkRateLimit(key, config);

    if (!result.allowed) {
      const error = new Error(
        `Rate limit exceeded. Please try again in ${result.retryAfter} seconds.`
      );
      error.name = 'RateLimitError';
      throw error;
    }

    return fn(...args) as Promise<ReturnType<T>>;
  };
}

/**
 * React hook compatible rate limiter
 * Returns current status and a function to check/request
 */
export function useRateLimit(key: string, config: Partial<RateLimitConfig> = {}) {
  return {
    check: () => checkRateLimit(key, config),
    reset: () => resetRateLimit(key, config.keyPrefix),
    status: () => getRateLimitStatus(key, config),
  };
}

/**
 * Rate limit error class
 */
export class RateLimitError extends Error {
  public readonly retryAfter: number;
  public readonly resetTime: number;

  constructor(retryAfter: number, resetTime: number) {
    super(`Rate limit exceeded. Retry after ${retryAfter} seconds.`);
    this.name = 'RateLimitError';
    this.retryAfter = retryAfter;
    this.resetTime = resetTime;
  }
}

/**
 * Clean up old rate limit entries periodically
 */
export function cleanupRateLimits(maxAgeMs: number = 3600000): void {
  const now = Date.now();
  for (const [key, entry] of rateLimitStore.entries()) {
    if (now - entry.windowStart > maxAgeMs) {
      rateLimitStore.delete(key);
    }
  }
}

// Auto-cleanup every 10 minutes
setInterval(() => cleanupRateLimits(600000), 600000);

export default {
  checkRateLimit,
  resetRateLimit,
  getRateLimitStatus,
  withRateLimit,
  RateLimits,
  RateLimitError,
  cleanupRateLimits,
};
