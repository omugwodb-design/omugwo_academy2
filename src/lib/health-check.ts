import { supabase } from './supabase';

/**
 * Health Check Service
 * Provides system health monitoring and status checks
 */

export interface HealthStatus {
  status: 'healthy' | 'degraded' | 'unhealthy';
  timestamp: string;
  version: string;
  environment: string;
  checks: {
    database: ComponentHealth;
    api: ComponentHealth;
    auth: ComponentHealth;
    storage: ComponentHealth;
  };
  uptime: number;
  responseTime: number;
}

interface ComponentHealth {
  status: 'healthy' | 'degraded' | 'unhealthy';
  responseTime: number;
  message?: string;
  lastChecked: string;
}

interface HealthCheckResult {
  status: HealthStatus['status'];
  responseTime: number;
  message?: string;
}

// Application start time for uptime calculation
const START_TIME = Date.now();

/**
 * Check database connectivity
 */
async function checkDatabase(): Promise<HealthCheckResult> {
  const start = performance.now();
  
  try {
    const { error } = await supabase
      .from('courses')
      .select('id')
      .limit(1);
    
    const responseTime = Math.round(performance.now() - start);
    
    if (error) {
      return {
        status: 'unhealthy',
        responseTime,
        message: error.message,
      };
    }
    
    return {
      status: 'healthy',
      responseTime,
    };
  } catch (error) {
    return {
      status: 'unhealthy',
      responseTime: Math.round(performance.now() - start),
      message: error instanceof Error ? error.message : 'Unknown error',
    };
  }
}

/**
 * Check API/Supabase connectivity
 */
async function checkApi(): Promise<HealthCheckResult> {
  const start = performance.now();
  
  try {
    const { error } = await supabase.auth.getSession();
    const responseTime = Math.round(performance.now() - start);
    
    if (error) {
      return {
        status: 'degraded',
        responseTime,
        message: error.message,
      };
    }
    
    return {
      status: 'healthy',
      responseTime,
    };
  } catch (error) {
    return {
      status: 'unhealthy',
      responseTime: Math.round(performance.now() - start),
      message: error instanceof Error ? error.message : 'Unknown error',
    };
  }
}

/**
 * Check authentication service
 */
async function checkAuth(): Promise<HealthCheckResult> {
  const start = performance.now();
  
  try {
    // Try to get the current session (lightweight auth check)
    const { data: { session }, error } = await supabase.auth.getSession();
    const responseTime = Math.round(performance.now() - start);
    
    // Auth is considered healthy if we can at least query it
    // (session being null is fine - just means user isn't logged in)
    if (error) {
      return {
        status: 'degraded',
        responseTime,
        message: error.message,
      };
    }
    
    return {
      status: 'healthy',
      responseTime,
      message: session ? 'Authenticated' : 'No active session',
    };
  } catch (error) {
    return {
      status: 'unhealthy',
      responseTime: Math.round(performance.now() - start),
      message: error instanceof Error ? error.message : 'Unknown error',
    };
  }
}

/**
 * Check storage service
 */
async function checkStorage(): Promise<HealthCheckResult> {
  const start = performance.now();
  
  try {
    const { data: buckets, error } = await supabase.storage.listBuckets();
    const responseTime = Math.round(performance.now() - start);
    
    if (error) {
      return {
        status: 'degraded',
        responseTime,
        message: error.message,
      };
    }
    
    return {
      status: 'healthy',
      responseTime,
      message: `${buckets?.length || 0} buckets available`,
    };
  } catch (error) {
    return {
      status: 'unhealthy',
      responseTime: Math.round(performance.now() - start),
      message: error instanceof Error ? error.message : 'Unknown error',
    };
  }
}

/**
 * Calculate overall health status from component checks
 */
function calculateOverallStatus(checks: HealthStatus['checks']): HealthStatus['status'] {
  const statuses = Object.values(checks).map(c => c.status);
  
  if (statuses.every(s => s === 'healthy')) {
    return 'healthy';
  }
  
  if (statuses.some(s => s === 'unhealthy')) {
    return 'unhealthy';
  }
  
  return 'degraded';
}

/**
 * Perform comprehensive health check
 */
export async function checkHealth(): Promise<HealthStatus> {
  const start = performance.now();
  const timestamp = new Date().toISOString();
  
  // Run all checks in parallel
  const [database, api, auth, storage] = await Promise.all([
    checkDatabase(),
    checkApi(),
    checkAuth(),
    checkStorage(),
  ]);
  
  const totalResponseTime = Math.round(performance.now() - start);
  const uptime = Date.now() - START_TIME;
  
  const checks: HealthStatus['checks'] = {
    database: {
      status: database.status,
      responseTime: database.responseTime,
      message: database.message,
      lastChecked: timestamp,
    },
    api: {
      status: api.status,
      responseTime: api.responseTime,
      message: api.message,
      lastChecked: timestamp,
    },
    auth: {
      status: auth.status,
      responseTime: auth.responseTime,
      message: auth.message,
      lastChecked: timestamp,
    },
    storage: {
      status: storage.status,
      responseTime: storage.responseTime,
      message: storage.message,
      lastChecked: timestamp,
    },
  };
  
  return {
    status: calculateOverallStatus(checks),
    timestamp,
    version: import.meta.env.VITE_APP_VERSION || '1.0.0',
    environment: import.meta.env.VITE_APP_ENV || 'development',
    checks,
    uptime,
    responseTime: totalResponseTime,
  };
}

/**
 * Quick health check - returns true if system is healthy
 */
export async function isHealthy(): Promise<boolean> {
  const health = await checkHealth();
  return health.status === 'healthy';
}

/**
 * Check specific component health
 */
export async function checkComponentHealth(
  component: keyof HealthStatus['checks']
): Promise<ComponentHealth> {
  const health = await checkHealth();
  return health.checks[component];
}

/**
 * Format health status for display/logging
 */
export function formatHealthStatus(health: HealthStatus): string {
  const lines = [
    `Health Status: ${health.status.toUpperCase()}`,
    `Environment: ${health.environment}`,
    `Version: ${health.version}`,
    `Uptime: ${Math.floor(health.uptime / 1000)}s`,
    `Response Time: ${health.responseTime}ms`,
    '',
    'Component Status:',
    `  Database: ${health.checks.database.status} (${health.checks.database.responseTime}ms)`,
    `  API: ${health.checks.api.status} (${health.checks.api.responseTime}ms)`,
    `  Auth: ${health.checks.auth.status} (${health.checks.auth.responseTime}ms)`,
    `  Storage: ${health.checks.storage.status} (${health.checks.storage.responseTime}ms)`,
  ];
  
  return lines.join('\n');
}

/**
 * Health check hook for React components
 */
export function useHealthCheck() {
  return {
    check: checkHealth,
    isHealthy,
    checkComponent: checkComponentHealth,
  };
}

/**
 * Periodic health check monitor
 */
export class HealthMonitor {
  private interval: number;
  private timer: ReturnType<typeof setInterval> | null = null;
  private listeners: Set<(health: HealthStatus) => void> = new Set();
  private lastHealth: HealthStatus | null = null;
  
  constructor(intervalMs: number = 60000) {
    this.interval = intervalMs;
  }
  
  start(): void {
    if (this.timer) return;
    
    // Run initial check
    this.runCheck();
    
    // Schedule periodic checks
    this.timer = setInterval(() => this.runCheck(), this.interval);
  }
  
  stop(): void {
    if (this.timer) {
      clearInterval(this.timer);
      this.timer = null;
    }
  }
  
  private async runCheck(): Promise<void> {
    const health = await checkHealth();
    this.lastHealth = health;
    
    // Notify all listeners
    this.listeners.forEach(listener => {
      try {
        listener(health);
      } catch (error) {
        console.error('Health check listener error:', error);
      }
    });
  }
  
  subscribe(listener: (health: HealthStatus) => void): () => void {
    this.listeners.add(listener);
    
    // Immediately call with last known health if available
    if (this.lastHealth) {
      listener(this.lastHealth);
    }
    
    return () => {
      this.listeners.delete(listener);
    };
  }
  
  getLastHealth(): HealthStatus | null {
    return this.lastHealth;
  }
}

// Export singleton monitor instance
export const healthMonitor = new HealthMonitor();

export default {
  checkHealth,
  isHealthy,
  checkComponentHealth,
  formatHealthStatus,
  healthMonitor,
};
