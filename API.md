# Omugwo Academy API Documentation

## Overview

This document describes the enterprise APIs and utilities available in Omugwo Academy.

## Table of Contents

- [Authentication & MFA](#authentication--mfa)
- [Session Management](#session-management)
- [Audit Logging](#audit-logging)
- [Device Tracking](#device-tracking)
- [PII Masking](#pii-masking)
- [Rate Limiting](#rate-limiting)
- [Health Checks](#health-checks)
- [Service Worker](#service-worker)
- [Validation Schemas](#validation-schemas)

---

## Authentication & MFA

### MFA Service (`src/lib/mfa.ts`)

Multi-factor authentication support using Supabase Auth.

#### Functions

```typescript
// Enroll a new TOTP factor
async function enrollTOTPFactor(friendlyName: string): Promise<MFAEnrollmentResult>

// Verify a TOTP factor
async function verifyTOTPFactor(factorId: string, code: string): Promise<MFAVerifyResult>

// Unenroll a factor
async function unenrollFactor(factorId: string): Promise<MFAVerifyResult>

// List all factors
async function listFactors(): Promise<MFAFactor[]>

// Check MFA requirement status
async function checkMFARequirement(): Promise<{
  required: boolean;
  verified: boolean;
  factors: MFAFactor[];
}>
```

#### React Hook

```typescript
const { factors, loading, error, enrollTOTP, verifyTOTP, unenroll } = useMFA();
```

---

## Session Management

### Session Service (`src/lib/session.ts`)

User session tracking and management.

#### Functions

```typescript
// Get current session info
async function getCurrentSession(): Promise<SessionInfo | null>

// Get all active sessions
async function getActiveSessions(): Promise<SessionInfo[]>

// Sign out from other sessions
async function signOutAllOtherSessions(): Promise<boolean>

// Sign out from all sessions
async function signOutAllSessions(): Promise<boolean>

// Check if session is expiring soon
function isSessionExpiringSoon(expiresAt: string, bufferMinutes?: number): boolean
```

#### React Hook

```typescript
const {
  sessions,
  currentSession,
  loading,
  showTimeoutWarning,
  timeRemaining,
  signOutOthers,
  signOutAll,
  extendSession,
} = useSessionManagement({ warningMinutes: 5, timeoutMinutes: 30 });
```

---

## Audit Logging

### Audit Service (`src/lib/audit.ts`)

Comprehensive audit logging for compliance and security.

#### Event Types

```typescript
type AuditEventType = 
  | 'auth.login' | 'auth.logout' | 'auth.password_change'
  | 'auth.mfa_enroll' | 'auth.mfa_verify' | 'auth.session_revoke'
  | 'user.create' | 'user.update' | 'user.delete'
  | 'course.create' | 'course.update' | 'course.publish'
  | 'enrollment.create' | 'payment.success' | 'payment.failure'
  | 'security.suspicious_activity' | 'security.permission_denied';
```

#### Functions

```typescript
// Log an audit event
async function logAuditEvent(
  eventType: AuditEventType,
  data: AuditLogData
): Promise<boolean>

// Create contextual audit logger
function createAuditLogger(userId?: string, userEmail?: string): AuditLogger

// Query audit logs (admin only)
async function queryAuditLogs(filters: QueryFilters): Promise<AuditResult>

// Export logs to CSV
function exportAuditLogs(logs: AuditLogEntry[]): string
```

#### Usage

```typescript
const audit = createAuditLogger(userId, userEmail);

// Log authentication
await audit.login('success', { ip: '1.2.3.4' });

// Log data access
await audit.dataAccess('course', courseId, 'viewed');

// Log suspicious activity
await audit.suspiciousActivity('Multiple failed login attempts');
```

---

## Device Tracking

### Device Service (`src/lib/device.ts`)

Track and manage user devices for security.

#### Functions

```typescript
// Generate device fingerprint
async function generateDeviceFingerprint(): Promise<string>

// Register current device
async function registerDevice(userId: string): Promise<DeviceInfo | null>

// Get user devices
async function getUserDevices(userId: string): Promise<DeviceInfo[]>

// Trust a device
async function trustDevice(userId: string, deviceId: string): Promise<boolean>

// Revoke a device
async function revokeDevice(userId: string, deviceId: string): Promise<boolean>

// Check if current device is trusted
async function isCurrentDeviceTrusted(userId: string): Promise<boolean>
```

#### React Hook

```typescript
const {
  devices,
  currentDevice,
  loading,
  newDeviceDetected,
  trustCurrentDevice,
  revokeDevice,
  dismissNewDeviceAlert,
} = useDeviceTracking(userId);
```

---

## PII Masking

### PII Service (`src/lib/pii.ts`)

Protect sensitive data in logs and error reports.

#### Functions

```typescript
// Mask a string value
maskString(value: string, visibleChars?: number): string

// Mask an email address
maskEmail(email: string): string

// Mask a phone number
maskPhone(phone: string): string

// Mask a credit card
maskCreditCard(card: string): string

// Recursively mask object properties
maskObject<T>(obj: T, customFields?: string[]): T

// Mask URL query parameters
maskUrl(url: string): string

// Sanitize error for logging
sanitizeError(error: Error): SanitizedError

// Deep mask any data structure
deepMask<T>(data: T, customFields?: string[]): T
```

#### Usage

```typescript
import { maskEmail, maskObject, piiMasker } from '@/lib/pii';

// Simple masking
const masked = maskEmail('user@example.com'); // u**r@e******.com

// Object masking
const userData = maskObject({
  name: 'John Doe',
  email: 'john@example.com',
  ssn: '123-45-6789',
  password: 'secret123',
});

// Using the singleton instance
piiMasker.mask('sensitive data');
```

---

## Rate Limiting

### Rate Limit Service (`src/lib/rate-limit.ts`)

Client-side rate limiting for API protection.

#### Functions

```typescript
// Check rate limit
function checkRateLimit(
  actionType: RateLimitActionType,
  customLimit?: Partial<RateLimitConfig>
): RateLimitResult

// Reset rate limit for an action
function resetRateLimit(actionType: RateLimitActionType): void

// Get current rate limit status
function getRateLimitStatus(actionType: RateLimitActionType): RateLimitStatus
```

#### React Hook

```typescript
const { checkLimit, isLimited, timeRemaining, reset } = useRateLimit('api:call');
```

#### Predefined Limits

- `auth:login` - 5 attempts per 5 minutes
- `auth:signup` - 3 attempts per 10 minutes
- `api:call` - 100 calls per minute
- `payment:process` - 5 attempts per 10 minutes
- `upload:file` - 10 uploads per 5 minutes

---

## Health Checks

### Health Check Service (`src/lib/health-check.ts`)

System monitoring and health verification.

#### Functions

```typescript
// Perform complete health check
async function performHealthCheck(): Promise<HealthCheckResult>

// Check individual components
async function checkDatabaseHealth(): Promise<HealthStatus>
async function checkAuthHealth(): Promise<HealthStatus>
async function checkStorageHealth(): Promise<HealthStatus>

// Subscribe to health updates
function subscribeToHealthChecks(
  callback: (status: HealthCheckResult) => void,
  intervalMs?: number
): () => void
```

#### React Hook

```typescript
const { status, loading, error, checkNow } = useHealthCheck(30000); // Check every 30s
```

---

## Service Worker

### Service Worker Utilities (`src/lib/service-worker.ts`)

Manage service worker lifecycle and offline support.

#### Functions

```typescript
// Register service worker
async function registerServiceWorker(config?: SWConfig): Promise<ServiceWorkerRegistration | null>

// Unregister service worker
async function unregisterServiceWorkers(): Promise<boolean>

// Check if offline
function isOffline(): boolean

// Subscribe to connectivity changes
function subscribeToConnectivity(
  onOnline: () => void,
  onOffline: () => void
): () => void

// Request background sync
async function requestBackgroundSync(tag?: string): Promise<boolean>

// Get service worker status
async function getServiceWorkerStatus(): Promise<SWStatus>
```

#### React Hook

```typescript
const {
  registered,
  controlling,
  offline,
  updateAvailable,
  acceptUpdate,
  dismissUpdate,
} = useServiceWorker();
```

---

## Validation Schemas

### Validation (`src/lib/validation.ts`)

Zod schemas for input validation.

#### User Schemas

```typescript
const userSchema = z.object({
  id: z.string().uuid(),
  email: z.string().email(),
  name: z.string().min(2).max(100),
  role: z.enum(['student', 'instructor', 'admin']),
});

const loginSchema = z.object({
  email: z.string().email(),
  password: z.string().min(8),
});

const signupSchema = loginSchema.extend({
  name: z.string().min(2),
  confirmPassword: z.string(),
}).refine(data => data.password === data.confirmPassword);
```

#### Course Schemas

```typescript
const courseSchema = z.object({
  id: z.string().uuid(),
  title: z.string().min(5).max(200),
  description: z.string().max(5000),
  price: z.number().min(0),
  currency: z.enum(['NGN', 'USD']),
  status: z.enum(['draft', 'published', 'archived']),
});

const lessonSchema = z.object({
  id: z.string().uuid(),
  title: z.string().min(3).max(200),
  content: z.string(),
  videoUrl: z.string().url().optional(),
  duration: z.number().min(0),
});
```

#### Payment Schemas

```typescript
const paymentSchema = z.object({
  courseId: z.string().uuid(),
  amount: z.number().positive(),
  currency: z.enum(['NGN', 'USD']),
  provider: z.enum(['paystack', 'stripe']),
});

const paymentVerificationSchema = z.object({
  reference: z.string(),
  status: z.enum(['success', 'failed', 'pending']),
});
```

---

## Error Handling

### Error Tracking (`src/lib/sentry.ts`)

Sentry integration for error monitoring.

#### Functions

```typescript
// Initialize Sentry
function initSentry(): void

// Capture exception
function captureException(error: Error, context?: Record<string, unknown>): void

// Set user context
function setSentryUser(user: { id: string; email?: string; role?: string }): void

// Add breadcrumb
function addBreadcrumb(message: string, category?: string): void

// Performance monitoring
function startTransaction(name: string, op: string): Transaction
```

---

## Environment Configuration

### Environment Validation (`src/lib/env.ts`)

Validate required environment variables.

```typescript
// Validate environment on startup
validateEnv();

// Access typed environment variables
const supabaseUrl = getEnvVar('VITE_SUPABASE_URL');
const appEnv = getEnvVar('VITE_APP_ENV');
```

#### Required Variables

- `VITE_SUPABASE_URL`
- `VITE_SUPABASE_ANON_KEY`
- `VITE_PAYSTACK_PUBLIC_KEY`
- `VITE_STRIPE_PUBLIC_KEY`
- `VITE_APP_ENV` (development|staging|production)
- `VITE_SENTRY_DSN` (optional)

---

## Testing

### Unit Tests (Vitest)

```bash
npm test              # Run tests
npm run test:ui       # UI mode
npm run test:coverage # With coverage
```

### E2E Tests (Playwright)

```bash
npm run test:e2e           # Headless mode
npm run test:e2e:headed    # Visible browser
npm run test:e2e:ui        # UI mode
npm run test:e2e:debug     # Debug mode
```

---

## Database Migrations

Run migrations in Supabase SQL Editor:

```bash
# File: supabase/migrations/20250325_enterprise_features.sql
# Contains all enterprise tables and RLS policies
```

Tables created:
- `audit_logs` - Security and business event logging
- `user_devices` - Device tracking for security
- `user_sessions` - Session management
- `rate_limit_events` - Rate limiting tracking
- `system_health_checks` - System monitoring

---

## Security Headers

Configured in `vercel.json`:

- Content Security Policy (CSP)
- Strict-Transport-Security (HSTS)
- X-Frame-Options
- X-Content-Type-Options
- Referrer-Policy

---

## Build & Deploy

### CDN Optimization

Vite configured for optimal CDN caching:
- Vendor chunks with long cache headers
- Content hashing for cache busting
- Brotli compression

### Service Worker

Offline support via `public/sw.js`:
- Static asset caching
- API response caching
- Background sync for failed requests
- Push notification support

---

For more details, see:
- `ENTERPRISE_AUDIT_ROADMAP.md` - Implementation roadmap
- `supabase/migrations/20250325_enterprise_features.sql` - Database schema
