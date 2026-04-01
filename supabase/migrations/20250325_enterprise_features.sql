-- ============================================================================
-- OMUGWO ACADEMY ENTERPRISE MIGRATIONS
-- Comprehensive database migrations for Phases 1-3 implementation
-- Run these in order within a single transaction
-- ============================================================================

BEGIN;

-- ============================================================================
-- 1. ADD ENTERPRISE COLUMNS TO EXISTING users TABLE
-- ============================================================================

-- Add MFA and security columns to existing public.users table
DO $$ 
BEGIN
    IF NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_name = 'users' AND column_name = 'mfa_enabled') THEN
        ALTER TABLE public.users ADD COLUMN mfa_enabled BOOLEAN DEFAULT FALSE;
    END IF;
    
    IF NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_name = 'users' AND column_name = 'mfa_enrolled_at') THEN
        ALTER TABLE public.users ADD COLUMN mfa_enrolled_at TIMESTAMPTZ;
    END IF;
    
    IF NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_name = 'users' AND column_name = 'last_password_change') THEN
        ALTER TABLE public.users ADD COLUMN last_password_change TIMESTAMPTZ;
    END IF;
    
    IF NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_name = 'users' AND column_name = 'password_expires_at') THEN
        ALTER TABLE public.users ADD COLUMN password_expires_at TIMESTAMPTZ;
    END IF;
    
    IF NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_name = 'users' AND column_name = 'login_attempts') THEN
        ALTER TABLE public.users ADD COLUMN login_attempts INTEGER DEFAULT 0;
    END IF;
    
    IF NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_name = 'users' AND column_name = 'locked_until') THEN
        ALTER TABLE public.users ADD COLUMN locked_until TIMESTAMPTZ;
    END IF;
    
    IF NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_name = 'users' AND column_name = 'last_login_ip') THEN
        ALTER TABLE public.users ADD COLUMN last_login_ip INET;
    END IF;
    
    IF NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_name = 'users' AND column_name = 'last_login_at') THEN
        ALTER TABLE public.users ADD COLUMN last_login_at TIMESTAMPTZ;
    END IF;
    
    IF NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_name = 'users' AND column_name = 'security_preferences') THEN
        ALTER TABLE public.users ADD COLUMN security_preferences JSONB DEFAULT '{}'::jsonb;
    END IF;
END $$;

-- Create indexes for security-related queries on users table
CREATE INDEX IF NOT EXISTS idx_users_mfa ON public.users(mfa_enabled) WHERE mfa_enabled = TRUE;
CREATE INDEX IF NOT EXISTS idx_users_locked ON public.users(locked_until) WHERE locked_until IS NOT NULL;
CREATE INDEX IF NOT EXISTS idx_users_role ON public.users(role);

-- ============================================================================
-- 2. AUDIT LOGGING SYSTEM
-- ============================================================================

CREATE TABLE IF NOT EXISTS audit_logs (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    timestamp TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    event_type TEXT NOT NULL,
    user_id TEXT REFERENCES public.users(id) ON DELETE SET NULL,
    user_email TEXT,
    ip_address INET,
    user_agent TEXT,
    resource_type TEXT,
    resource_id TEXT,
    action TEXT NOT NULL,
    status TEXT CHECK (status IN ('success', 'failure', 'warning')),
    severity TEXT CHECK (severity IN ('info', 'warning', 'error', 'critical')) DEFAULT 'info',
    details JSONB DEFAULT '{}',
    session_id TEXT,
    request_id TEXT
);

-- Indexes for audit log queries
CREATE INDEX IF NOT EXISTS idx_audit_logs_user_id ON audit_logs(user_id);
CREATE INDEX IF NOT EXISTS idx_audit_logs_event_type ON audit_logs(event_type);
CREATE INDEX IF NOT EXISTS idx_audit_logs_timestamp ON audit_logs(timestamp DESC);
CREATE INDEX IF NOT EXISTS idx_audit_logs_severity ON audit_logs(severity);
CREATE INDEX IF NOT EXISTS idx_audit_logs_resource ON audit_logs(resource_type, resource_id);

-- Enable RLS on audit_logs
ALTER TABLE audit_logs ENABLE ROW LEVEL SECURITY;

-- Only admins can view audit logs
CREATE POLICY audit_logs_admin_only ON audit_logs
    FOR ALL
    USING (
        EXISTS (
            SELECT 1 FROM public.users 
            WHERE id = auth.uid()::text AND role = 'admin'
        )
    );

-- Allow inserts from authenticated users (for client-side audit logging)
CREATE POLICY audit_logs_insert_own ON audit_logs
    FOR INSERT
    WITH CHECK (
        user_id = auth.uid()::text OR 
        EXISTS (
            SELECT 1 FROM public.users 
            WHERE id = auth.uid()::text AND role IN ('admin', 'instructor')
        )
    );

-- ============================================================================
-- 2. DEVICE TRACKING SYSTEM
-- ============================================================================

CREATE TABLE IF NOT EXISTS user_devices (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id TEXT NOT NULL REFERENCES public.users(id) ON DELETE CASCADE,
    device_id TEXT NOT NULL,
    device_name TEXT,
    device_type TEXT CHECK (device_type IN ('desktop', 'mobile', 'tablet', 'unknown')),
    browser TEXT,
    browser_version TEXT,
    os TEXT,
    os_version TEXT,
    fingerprint TEXT,
    is_trusted BOOLEAN DEFAULT FALSE,
    trusted_at TIMESTAMPTZ,
    last_seen_at TIMESTAMPTZ DEFAULT NOW(),
    first_seen_at TIMESTAMPTZ DEFAULT NOW(),
    user_agent TEXT,
    screen_resolution TEXT,
    timezone TEXT,
    language TEXT,
    ip_address INET,
    
    UNIQUE(user_id, device_id)
);

-- Indexes for device tracking
CREATE INDEX IF NOT EXISTS idx_user_devices_user_id ON user_devices(user_id);
CREATE INDEX IF NOT EXISTS idx_user_devices_device_id ON user_devices(device_id);
CREATE INDEX IF NOT EXISTS idx_user_devices_last_seen ON user_devices(last_seen_at DESC);
CREATE INDEX IF NOT EXISTS idx_user_devices_trusted ON user_devices(user_id, is_trusted) WHERE is_trusted = TRUE;

-- Enable RLS on user_devices
ALTER TABLE user_devices ENABLE ROW LEVEL SECURITY;

-- Users can only see and manage their own devices
CREATE POLICY user_devices_own_only ON user_devices
    FOR ALL
    USING (user_id = auth.uid()::text);

-- Admins can see all devices (for security monitoring)
CREATE POLICY user_devices_admin_view ON user_devices
    FOR SELECT
    USING (
        EXISTS (
            SELECT 1 FROM public.users 
            WHERE id = auth.uid()::text AND role = 'admin'
        )
    );

-- ============================================================================
-- 3. SESSION MANAGEMENT SUPPORT
-- ============================================================================

CREATE TABLE IF NOT EXISTS user_sessions (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id TEXT NOT NULL REFERENCES public.users(id) ON DELETE CASCADE,
    session_token_hash TEXT NOT NULL,
    device_id UUID REFERENCES user_devices(id) ON DELETE SET NULL,
    ip_address INET,
    user_agent TEXT,
    started_at TIMESTAMPTZ DEFAULT NOW(),
    last_active_at TIMESTAMPTZ DEFAULT NOW(),
    expires_at TIMESTAMPTZ NOT NULL,
    revoked_at TIMESTAMPTZ,
    revoked_reason TEXT,
    is_valid BOOLEAN DEFAULT TRUE,
    metadata JSONB DEFAULT '{}'
);

-- Indexes for session management
CREATE INDEX IF NOT EXISTS idx_user_sessions_user_id ON user_sessions(user_id);
CREATE INDEX IF NOT EXISTS idx_user_sessions_token ON user_sessions(session_token_hash);
CREATE INDEX IF NOT EXISTS idx_user_sessions_valid ON user_sessions(user_id, is_valid, expires_at) WHERE is_valid = TRUE;
CREATE INDEX IF NOT EXISTS idx_user_sessions_expires ON user_sessions(expires_at);

-- Enable RLS on user_sessions
ALTER TABLE user_sessions ENABLE ROW LEVEL SECURITY;

CREATE POLICY user_sessions_own_only ON user_sessions
    FOR SELECT
    USING (user_id = auth.uid()::text);

CREATE POLICY user_sessions_admin_all ON user_sessions
    FOR ALL
    USING (
        EXISTS (
            SELECT 1 FROM public.users 
            WHERE id = auth.uid()::text AND role = 'admin'
        )
    );

-- ============================================================================
-- 5. ENHANCED PAYMENTS TABLE (for audit trail)
-- ============================================================================

-- Add audit columns to payments table if not exists
DO $$ 
BEGIN
    IF NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_name = 'payments' AND column_name = 'audit_trail') THEN
        ALTER TABLE payments ADD COLUMN audit_trail JSONB DEFAULT '[]'::jsonb;
    END IF;
    
    IF NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_name = 'payments' AND column_name = 'ip_address') THEN
        ALTER TABLE payments ADD COLUMN ip_address INET;
    END IF;
    
    IF NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_name = 'payments' AND column_name = 'risk_score') THEN
        ALTER TABLE payments ADD COLUMN risk_score INTEGER;
    END IF;
    
    IF NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_name = 'payments' AND column_name = 'fraud_flags') THEN
        ALTER TABLE payments ADD COLUMN fraud_flags JSONB DEFAULT '[]'::jsonb;
    END IF;
END $$;

-- ============================================================================
-- 6. RATE LIMITING TRACKING (optional, for advanced rate limiting)
-- ============================================================================

CREATE TABLE IF NOT EXISTS rate_limit_events (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id TEXT REFERENCES public.users(id) ON DELETE SET NULL,
    ip_address INET NOT NULL,
    endpoint TEXT,
    action_type TEXT,
    limit_type TEXT,
    exceeded_at TIMESTAMPTZ DEFAULT NOW(),
    count INTEGER DEFAULT 1,
    window_start TIMESTAMPTZ DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_rate_limit_events_ip ON rate_limit_events(ip_address);
CREATE INDEX IF NOT EXISTS idx_rate_limit_events_user ON rate_limit_events(user_id);
CREATE INDEX IF NOT EXISTS idx_rate_limit_events_time ON rate_limit_events(exceeded_at DESC);

-- Enable RLS
ALTER TABLE rate_limit_events ENABLE ROW LEVEL SECURITY;

CREATE POLICY rate_limit_events_admin_only ON rate_limit_events
    FOR ALL
    USING (
        EXISTS (
            SELECT 1 FROM public.users 
            WHERE id = auth.uid()::text AND role = 'admin'
        )
    );

-- ============================================================================
-- 7. HEALTH CHECK DATA (for system monitoring)
-- ============================================================================

CREATE TABLE IF NOT EXISTS system_health_checks (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    check_name TEXT NOT NULL,
    check_type TEXT NOT NULL,
    status TEXT CHECK (status IN ('healthy', 'degraded', 'unhealthy')),
    response_time_ms INTEGER,
    details JSONB DEFAULT '{}',
    checked_at TIMESTAMPTZ DEFAULT NOW(),
    alert_sent BOOLEAN DEFAULT FALSE
);

CREATE INDEX IF NOT EXISTS idx_system_health_checks_time ON system_health_checks(checked_at DESC);
CREATE INDEX IF NOT EXISTS idx_system_health_checks_status ON system_health_checks(status);

-- Enable RLS
ALTER TABLE system_health_checks ENABLE ROW LEVEL SECURITY;

CREATE POLICY system_health_admin_only ON system_health_checks
    FOR ALL
    USING (
        EXISTS (
            SELECT 1 FROM public.users 
            WHERE id = auth.uid()::text AND role = 'admin'
        )
    );

-- ============================================================================
-- 8. FUNCTIONS AND TRIGGERS
-- ============================================================================

-- Function to automatically update last_seen_at on user_devices
CREATE OR REPLACE FUNCTION update_device_last_seen()
RETURNS TRIGGER AS $$
BEGIN
    NEW.last_seen_at = NOW();
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

DROP TRIGGER IF EXISTS update_device_last_seen_trigger ON user_devices;
CREATE TRIGGER update_device_last_seen_trigger
    BEFORE UPDATE ON user_devices
    FOR EACH ROW
    EXECUTE FUNCTION update_device_last_seen();

-- Function to log security events
CREATE OR REPLACE FUNCTION log_security_event(
    event_type TEXT,
    p_user_id UUID,
    p_ip_address INET,
    p_details JSONB DEFAULT '{}'
)
RETURNS VOID AS $$
BEGIN
    INSERT INTO audit_logs (event_type, user_id, ip_address, action, status, severity, details)
    VALUES (
        event_type,
        p_user_id,
        p_ip_address,
        'Security event triggered',
        'warning',
        'warning',
        p_details
    );
END;
$$ LANGUAGE plpgsql;

-- Function to clean up old audit logs (run via cron)
CREATE OR REPLACE FUNCTION cleanup_old_audit_logs(days_to_keep INTEGER DEFAULT 90)
RETURNS INTEGER AS $$
DECLARE
    deleted_count INTEGER;
BEGIN
    DELETE FROM audit_logs
    WHERE timestamp < NOW() - INTERVAL '1 day' * days_to_keep;
    
    GET DIAGNOSTICS deleted_count = ROW_COUNT;
    RETURN deleted_count;
END;
$$ LANGUAGE plpgsql;

-- Function to revoke expired sessions
CREATE OR REPLACE FUNCTION revoke_expired_sessions()
RETURNS INTEGER AS $$
DECLARE
    revoked_count INTEGER;
BEGIN
    UPDATE user_sessions
    SET is_valid = FALSE, revoked_at = NOW(), revoked_reason = 'expired'
    WHERE is_valid = TRUE AND expires_at < NOW();
    
    GET DIAGNOSTICS revoked_count = ROW_COUNT;
    RETURN revoked_count;
END;
$$ LANGUAGE plpgsql;

-- ============================================================================
-- 9. ROW COUNT ESTIMATES AND VACUUM
-- ============================================================================

-- Update table statistics
ANALYZE public.users;
ANALYZE audit_logs;
ANALYZE user_devices;
ANALYZE user_sessions;
ANALYZE rate_limit_events;
ANALYZE system_health_checks;

-- ============================================================================
-- MIGRATION COMPLETE
-- ============================================================================

COMMIT;

-- ============================================================================
-- POST-MIGRATION NOTES:
-- ============================================================================
-- 
-- 1. Set up a cron job to clean up old audit logs:
--    SELECT cron.schedule('cleanup-audit-logs', '0 2 * * *', 
--           'SELECT cleanup_old_audit_logs(90)');
--
-- 2. Set up a cron job to revoke expired sessions:
--    SELECT cron.schedule('revoke-expired-sessions', '*/5 * * * *', 
--           'SELECT revoke_expired_sessions()');
--
-- 3. Consider partitioning audit_logs by timestamp for large deployments
--
-- 4. Enable pg_stat_statements extension for query performance monitoring:
--    CREATE EXTENSION IF NOT EXISTS pg_stat_statements;
--
-- 5. For high-traffic sites, consider using Redis for rate limiting instead
--    of the rate_limit_events table
--
-- ============================================================================
