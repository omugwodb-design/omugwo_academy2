import { supabase } from './supabase';
import logger from './logger';

interface RetryConfig {
  maxRetries: number;
  retryDelay: number;
  retryDelayMultiplier: number;
  maxRetryDelay: number;
  retryableStatuses: number[];
}

interface RequestConfig extends RetryConfig {
  timeout: number;
  priority: 'high' | 'normal' | 'low';
  cache: boolean;
  cacheDuration: number;
}

const DEFAULT_RETRY_CONFIG: RetryConfig = {
  maxRetries: 3,
  retryDelay: 1000,
  retryDelayMultiplier: 2,
  maxRetryDelay: 10000,
  retryableStatuses: [408, 429, 500, 502, 503, 504],
};

const DEFAULT_REQUEST_CONFIG: RequestConfig = {
  ...DEFAULT_RETRY_CONFIG,
  timeout: 30000,
  priority: 'normal',
  cache: false,
  cacheDuration: 5 * 60 * 1000, // 5 minutes
};

// Simple in-memory cache
const cache = new Map<string, { data: unknown; timestamp: number }>();

function generateCacheKey(table: string, query: string, params?: Record<string, unknown>): string {
  return `${table}:${query}:${JSON.stringify(params)}`;
}

function getCachedData<T>(key: string, duration: number): T | null {
  const cached = cache.get(key);
  if (!cached) return null;
  
  if (Date.now() - cached.timestamp > duration) {
    cache.delete(key);
    return null;
  }
  
  return cached.data as T;
}

function setCachedData(key: string, data: unknown): void {
  cache.set(key, { data, timestamp: Date.now() });
}

// Circuit breaker
class CircuitBreaker {
  private failures = 0;
  private lastFailureTime: number | null = null;
  private state: 'closed' | 'open' | 'half-open' = 'closed';
  
  constructor(
    private threshold = 5,
    private timeout = 60000
  ) {}
  
  canExecute(): boolean {
    if (this.state === 'closed') return true;
    
    if (this.state === 'open') {
      if (this.lastFailureTime && Date.now() - this.lastFailureTime > this.timeout) {
        this.state = 'half-open';
        return true;
      }
      return false;
    }
    
    return true; // half-open
  }
  
  recordSuccess(): void {
    this.failures = 0;
    this.state = 'closed';
  }
  
  recordFailure(): void {
    this.failures++;
    this.lastFailureTime = Date.now();
    
    if (this.failures >= this.threshold) {
      this.state = 'open';
      logger.warn('Circuit breaker opened due to repeated failures', {
        failures: this.failures,
        threshold: this.threshold,
      });
    }
  }
}

const circuitBreaker = new CircuitBreaker();

// Retry logic with exponential backoff
async function withRetry<T>(
  operation: () => Promise<T>,
  config: RetryConfig,
  operationName: string
): Promise<T> {
  let lastError: Error | undefined;
  let delay = config.retryDelay;
  
  for (let attempt = 0; attempt <= config.maxRetries; attempt++) {
    try {
      const result = await operation();
      
      if (attempt > 0) {
        logger.info(`Operation succeeded after ${attempt} retries`, { operation: operationName });
      }
      
      circuitBreaker.recordSuccess();
      return result;
    } catch (error) {
      lastError = error as Error;
      
      if (attempt === config.maxRetries) {
        break;
      }
      
      // Check if error is retryable
      const isRetryable = isRetryableError(error, config.retryableStatuses);
      if (!isRetryable) {
        throw error;
      }
      
      logger.warn(`Operation failed, retrying in ${delay}ms`, {
        operation: operationName,
        attempt: attempt + 1,
        maxRetries: config.maxRetries,
        error: lastError.message,
      });
      
      await sleep(delay);
      delay = Math.min(delay * config.retryDelayMultiplier, config.maxRetryDelay);
    }
  }
  
  circuitBreaker.recordFailure();
  throw lastError;
}

function isRetryableError(error: unknown, retryableStatuses: number[]): boolean {
  if (error && typeof error === 'object') {
    // Check for HTTP status code
    const status = (error as { status?: number; code?: string }).status;
    const code = (error as { code?: string }).code;
    
    if (status && retryableStatuses.includes(status)) {
      return true;
    }
    
    // Check for network errors
    if (code === 'NETWORK_ERROR' || code === 'TIMEOUT_ERROR') {
      return true;
    }
    
    // Check for Supabase specific errors
    if (typeof (error as { message?: string }).message === 'string') {
      const message = (error as { message: string }).message.toLowerCase();
      if (message.includes('network') || message.includes('timeout') || message.includes('aborted')) {
        return true;
      }
    }
  }
  
  return false;
}

function sleep(ms: number): Promise<void> {
  return new Promise(resolve => setTimeout(resolve, ms));
}

// API Client with retry logic
export const apiClient = {
  // Generic query with retry
  async query<T>(
    table: string,
    queryBuilder: (qb: ReturnType<typeof supabase.from>) => Promise<{ data: T | null; error: unknown }>,
    config: Partial<RequestConfig> = {}
  ): Promise<T> {
    if (!circuitBreaker.canExecute()) {
      throw new Error('Circuit breaker is open - service temporarily unavailable');
    }
    
    const fullConfig = { ...DEFAULT_REQUEST_CONFIG, ...config };
    const cacheKey = generateCacheKey(table, 'query');
    
    // Check cache
    if (fullConfig.cache) {
      const cached = getCachedData<T>(cacheKey, fullConfig.cacheDuration);
      if (cached) {
        logger.debug(`Cache hit for ${table}`);
        return cached;
      }
    }
    
    const endTimer = logger.time(`query-${table}`);
    
    try {
      const result = await withRetry(
        async () => {
          const { data, error } = await queryBuilder(supabase.from(table));
          
          if (error) {
            throw error;
          }
          
          if (data === null) {
            throw new Error(`No data returned from ${table}`);
          }
          
          return data;
        },
        fullConfig,
        `query-${table}`
      );
      
      // Cache result
      if (fullConfig.cache) {
        setCachedData(cacheKey, result);
      }
      
      return result;
    } finally {
      endTimer();
    }
  },
  
  // Fetch single record
  async fetchOne<T>(
    table: string,
    queryBuilder: (qb: ReturnType<typeof supabase.from>) => Promise<{ data: T | null; error: unknown }>,
    config: Partial<RequestConfig> = {}
  ): Promise<T | null> {
    try {
      return await (this.query as typeof apiClient.query)<T>(table, queryBuilder, config);
    } catch (error) {
      // Check for "not found" error
      if (error && typeof error === 'object') {
        const code = (error as { code?: string }).code;
        if (code === 'PGRST116') {
          return null;
        }
      }
      throw error;
    }
  },
  
  // Insert with retry
  async insert<T>(
    table: string,
    data: Partial<T>,
    config: Partial<RequestConfig> = {}
  ): Promise<T> {
    const fullConfig = { ...DEFAULT_REQUEST_CONFIG, ...config, cache: false };
    
    return withRetry(
      async () => {
        const { data: result, error } = await supabase
          .from(table)
          .insert(data)
          .select('id')
          .single();
        
        if (error) throw error;
        if (!result) throw new Error('Insert returned no data');
        
        // Clear cache for this table
        this.clearCache(table);
        
        return result as T;
      },
      fullConfig,
      `insert-${table}`
    );
  },
  
  // Update with retry
  async update<T>(
    table: string,
    id: string,
    data: Partial<T>,
    config: Partial<RequestConfig> = {}
  ): Promise<T> {
    const fullConfig = { ...DEFAULT_REQUEST_CONFIG, ...config, cache: false };
    
    return withRetry(
      async () => {
        const { data: result, error } = await supabase
          .from(table)
          .update({ ...data, updated_at: new Date().toISOString() })
          .eq('id', id)
          .select('id, updated_at')
          .single();
        
        if (error) throw error;
        if (!result) throw new Error('Update returned no data');
        
        // Clear cache for this table
        this.clearCache(table);
        
        return result as T;
      },
      fullConfig,
      `update-${table}`
    );
  },
  
  // Delete with retry
  async delete(
    table: string,
    id: string,
    config: Partial<RequestConfig> = {}
  ): Promise<void> {
    const fullConfig = { ...DEFAULT_REQUEST_CONFIG, ...config, cache: false };
    
    await withRetry(
      async () => {
        const { error } = await supabase.from(table).delete().eq('id', id);
        
        if (error) throw error;
        
        // Clear cache for this table
        this.clearCache(table);
      },
      fullConfig,
      `delete-${table}`
    );
  },
  
  // Clear cache for a table
  clearCache(table?: string): void {
    if (table) {
      for (const [key] of cache) {
        if (key.startsWith(`${table}:`)) {
          cache.delete(key);
        }
      }
      logger.debug(`Cache cleared for table: ${table}`);
    } else {
      cache.clear();
      logger.debug('All cache cleared');
    }
  },
  
  // Get cache stats
  getCacheStats(): { size: number; keys: string[] } {
    return {
      size: cache.size,
      keys: Array.from(cache.keys()),
    };
  },
  
  // Circuit breaker status
  getCircuitBreakerStatus(): { state: string; failures: number } {
    return {
      state: circuitBreaker['state'],
      failures: circuitBreaker['failures'],
    };
  },
};

export default apiClient;
export { DEFAULT_REQUEST_CONFIG, DEFAULT_RETRY_CONFIG };
