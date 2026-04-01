import { z } from 'zod';

/**
 * Environment Variable Validation Schema
 * Ensures all required environment variables are present and valid
 */

const envSchema = z.object({
  // Supabase
  VITE_SUPABASE_URL: z.string().url('Invalid Supabase URL'),
  VITE_SUPABASE_ANON_KEY: z.string().min(1, 'Supabase anon key is required'),
  
  // Payment Providers
  VITE_PAYSTACK_PUBLIC_KEY: z.string().min(1, 'Paystack public key is required').optional(),
  VITE_STRIPE_PUBLIC_KEY: z.string().min(1, 'Stripe public key is required').optional(),
  
  // Monitoring (optional but recommended)
  VITE_SENTRY_DSN: z.string().url().optional(),
  VITE_LOGROCKET_ID: z.string().optional(),
  
  // App Configuration
  VITE_APP_ENV: z.enum(['development', 'staging', 'production']).default('development'),
  VITE_APP_VERSION: z.string().default('1.0.0'),
  VITE_APP_NAME: z.string().default('Omugwo Academy'),
  
  // API Configuration
  VITE_API_URL: z.string().url().optional(),
  VITE_API_TIMEOUT: z.coerce.number().int().min(1000).default(30000),
  
  // Feature Flags
  VITE_ENABLE_ANALYTICS: z.enum(['true', 'false']).default('false'),
  VITE_ENABLE_DEBUG: z.enum(['true', 'false']).default('false'),
});

/**
 * Validated environment variables
 */
export type ValidatedEnv = z.infer<typeof envSchema>;

/**
 * Validate environment variables
 * Call this early in app initialization
 */
export function validateEnv(): ValidatedEnv {
  const rawEnv = {
    VITE_SUPABASE_URL: import.meta.env.VITE_SUPABASE_URL,
    VITE_SUPABASE_ANON_KEY: import.meta.env.VITE_SUPABASE_ANON_KEY,
    VITE_PAYSTACK_PUBLIC_KEY: import.meta.env.VITE_PAYSTACK_PUBLIC_KEY,
    VITE_STRIPE_PUBLIC_KEY: import.meta.env.VITE_STRIPE_PUBLIC_KEY,
    VITE_SENTRY_DSN: import.meta.env.VITE_SENTRY_DSN,
    VITE_LOGROCKET_ID: import.meta.env.VITE_LOGROCKET_ID,
    VITE_APP_ENV: import.meta.env.VITE_APP_ENV,
    VITE_APP_VERSION: import.meta.env.VITE_APP_VERSION,
    VITE_APP_NAME: import.meta.env.VITE_APP_NAME,
    VITE_API_URL: import.meta.env.VITE_API_URL,
    VITE_API_TIMEOUT: import.meta.env.VITE_API_TIMEOUT,
    VITE_ENABLE_ANALYTICS: import.meta.env.VITE_ENABLE_ANALYTICS,
    VITE_ENABLE_DEBUG: import.meta.env.VITE_ENABLE_DEBUG,
  };

  const result = envSchema.safeParse(rawEnv);

  if (!result.success) {
    const errors = result.error.errors.map(
      (err) => `${err.path.join('.')}: ${err.message}`
    );
    
    console.error('❌ Environment validation failed:');
    errors.forEach((err) => console.error(`  - ${err}`));
    
    // In development, show warnings instead of throwing
    if (import.meta.env.DEV) {
      console.warn('⚠️ Running with invalid environment configuration');
      return result.data as ValidatedEnv;
    }
    
    throw new Error(
      `Environment validation failed:\n${errors.join('\n')}`
    );
  }

  if (import.meta.env.DEV) {
    console.log('✅ Environment variables validated');
  }

  return result.data;
}

/**
 * Get a single environment variable with type safety
 */
export function getEnv<K extends keyof ValidatedEnv>(key: K): ValidatedEnv[K] {
  const value = import.meta.env[key] as ValidatedEnv[K] | undefined;
  
  if (value === undefined) {
    const defaults: Partial<ValidatedEnv> = {
      VITE_APP_ENV: 'development',
      VITE_APP_VERSION: '1.0.0',
      VITE_APP_NAME: 'Omugwo Academy',
      VITE_API_TIMEOUT: 30000,
      VITE_ENABLE_ANALYTICS: 'false',
      VITE_ENABLE_DEBUG: 'false',
    };
    
    if (key in defaults) {
      return defaults[key] as ValidatedEnv[K];
    }
    
    throw new Error(`Missing required environment variable: ${key}`);
  }
  
  return value;
}

/**
 * Check if running in production
 */
export function isProduction(): boolean {
  return import.meta.env.PROD || import.meta.env.VITE_APP_ENV === 'production';
}

/**
 * Check if running in development
 */
export function isDevelopment(): boolean {
  return import.meta.env.DEV || import.meta.env.VITE_APP_ENV === 'development';
}

/**
 * Check if analytics is enabled
 */
export function isAnalyticsEnabled(): boolean {
  return import.meta.env.VITE_ENABLE_ANALYTICS === 'true';
}

/**
 * Check if debug mode is enabled
 */
export function isDebugEnabled(): boolean {
  return import.meta.env.VITE_ENABLE_DEBUG === 'true' || isDevelopment();
}

/**
 * Get API configuration
 */
export function getApiConfig(): {
  url: string;
  timeout: number;
  retries: number;
} {
  return {
    url: getEnv('VITE_API_URL') || getEnv('VITE_SUPABASE_URL'),
    timeout: getEnv('VITE_API_TIMEOUT'),
    retries: isProduction() ? 3 : 1,
  };
}

/**
 * Get payment provider configuration
 */
export function getPaymentConfig(): {
  paystackEnabled: boolean;
  stripeEnabled: boolean;
  paystackKey?: string;
  stripeKey?: string;
} {
  return {
    paystackEnabled: !!getEnv('VITE_PAYSTACK_PUBLIC_KEY'),
    stripeEnabled: !!getEnv('VITE_STRIPE_PUBLIC_KEY'),
    paystackKey: getEnv('VITE_PAYSTACK_PUBLIC_KEY'),
    stripeKey: getEnv('VITE_STRIPE_PUBLIC_KEY'),
  };
}

/**
 * Get monitoring configuration
 */
export function getMonitoringConfig(): {
  sentryDsn?: string;
  logrocketId?: string;
  enabled: boolean;
} {
  return {
    sentryDsn: getEnv('VITE_SENTRY_DSN'),
    logrocketId: getEnv('VITE_LOGROCKET_ID'),
    enabled: isProduction() || isAnalyticsEnabled(),
  };
}

/**
 * Validate specific environment requirements for features
 */
export function validateFeatureRequirements(feature: 'payments' | 'monitoring' | 'notifications'): {
  valid: boolean;
  missing: string[];
} {
  const requirements: Record<string, (keyof ValidatedEnv)[]> = {
    payments: ['VITE_PAYSTACK_PUBLIC_KEY', 'VITE_STRIPE_PUBLIC_KEY'],
    monitoring: ['VITE_SENTRY_DSN'],
    notifications: [],
  };

  const required = requirements[feature];
  const missing = required.filter((key) => !import.meta.env[key]);

  return {
    valid: missing.length === 0 || required.length > missing.length,
    missing,
  };
}

// Export singleton instance
let validatedEnv: ValidatedEnv | null = null;

export function getValidatedEnv(): ValidatedEnv {
  if (!validatedEnv) {
    validatedEnv = validateEnv();
  }
  return validatedEnv;
}

export { envSchema };
