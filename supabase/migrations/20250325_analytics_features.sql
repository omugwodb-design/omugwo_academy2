-- ============================================================================
-- OMUGWO ACADEMY ANALYTICS MIGRATIONS (Phase 5)
-- Advanced Analytics Tables for User Behavior and Conversion Tracking
-- ============================================================================

BEGIN;

-- ============================================================================
-- 1. ANALYTICS EVENTS TABLE
-- ============================================================================

CREATE TABLE IF NOT EXISTS analytics_events (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    event_type TEXT NOT NULL,
    event_name TEXT NOT NULL,
    user_id TEXT REFERENCES public.users(id) ON DELETE SET NULL,
    session_id TEXT NOT NULL,
    properties JSONB DEFAULT '{}'::jsonb,
    timestamp TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    url TEXT,
    referrer TEXT,
    device_fingerprint TEXT,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Indexes for analytics queries
CREATE INDEX IF NOT EXISTS idx_analytics_events_user_id ON analytics_events(user_id);
CREATE INDEX IF NOT EXISTS idx_analytics_events_session_id ON analytics_events(session_id);
CREATE INDEX IF NOT EXISTS idx_analytics_events_event_type ON analytics_events(event_type);
CREATE INDEX IF NOT EXISTS idx_analytics_events_event_name ON analytics_events(event_name);
CREATE INDEX IF NOT EXISTS idx_analytics_events_timestamp ON analytics_events(timestamp DESC);
CREATE INDEX IF NOT EXISTS idx_analytics_events_fingerprint ON analytics_events(device_fingerprint);

-- Composite index for common analytics queries
CREATE INDEX IF NOT EXISTS idx_analytics_events_user_timestamp ON analytics_events(user_id, timestamp DESC);
CREATE INDEX IF NOT EXISTS idx_analytics_events_type_timestamp ON analytics_events(event_type, timestamp DESC);

-- Enable RLS on analytics_events
ALTER TABLE analytics_events ENABLE ROW LEVEL SECURITY;

-- Only admins can view analytics data
CREATE POLICY analytics_events_admin_only ON analytics_events
    FOR ALL
    USING (
        EXISTS (
            SELECT 1 FROM public.users 
            WHERE id = auth.uid()::text AND role IN ('admin', 'super_admin', 'marketing_admin')
        )
    );

-- Allow inserts from service role (backend)
CREATE POLICY analytics_events_insert_service ON analytics_events
    FOR INSERT
    WITH CHECK (true);

-- ============================================================================
-- 2. CONVERSION FUNNELS TABLE
-- ============================================================================

CREATE TABLE IF NOT EXISTS conversion_funnels (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    funnel_id TEXT UNIQUE NOT NULL,
    funnel_name TEXT NOT NULL,
    user_id TEXT REFERENCES public.users(id) ON DELETE SET NULL,
    session_id TEXT NOT NULL,
    started_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    completed_at TIMESTAMPTZ,
    status TEXT CHECK (status IN ('in_progress', 'completed', 'abandoned')) DEFAULT 'in_progress',
    properties JSONB DEFAULT '{}'::jsonb,
    total_value DECIMAL(10, 2),
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Indexes for funnel tracking
CREATE INDEX IF NOT EXISTS idx_conversion_funnels_funnel_id ON conversion_funnels(funnel_id);
CREATE INDEX IF NOT EXISTS idx_conversion_funnels_user_id ON conversion_funnels(user_id);
CREATE INDEX IF NOT EXISTS idx_conversion_funnels_session_id ON conversion_funnels(session_id);
CREATE INDEX IF NOT EXISTS idx_conversion_funnels_name ON conversion_funnels(funnel_name);
CREATE INDEX IF NOT EXISTS idx_conversion_funnels_status ON conversion_funnels(status);
CREATE INDEX IF NOT EXISTS idx_conversion_funnels_started ON conversion_funnels(started_at DESC);

-- Enable RLS
ALTER TABLE conversion_funnels ENABLE ROW LEVEL SECURITY;

CREATE POLICY conversion_funnels_admin_only ON conversion_funnels
    FOR ALL
    USING (
        EXISTS (
            SELECT 1 FROM public.users 
            WHERE id = auth.uid()::text AND role IN ('admin', 'super_admin', 'marketing_admin')
        )
    );

-- Users can see their own funnels
CREATE POLICY conversion_funnels_own ON conversion_funnels
    FOR SELECT
    USING (user_id = auth.uid()::text);

-- ============================================================================
-- 3. FUNNEL STEPS TABLE
-- ============================================================================

-- Create table if it doesn't exist
CREATE TABLE IF NOT EXISTS funnel_steps (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    funnel_id TEXT NOT NULL,
    step_name TEXT,
    step_order INTEGER,
    completed_at TIMESTAMPTZ DEFAULT NOW(),
    properties JSONB DEFAULT '{}'::jsonb,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Add columns if they don't exist (for existing tables)
DO $$ 
BEGIN
    IF NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_name = 'funnel_steps' AND column_name = 'step_name') THEN
        ALTER TABLE funnel_steps ADD COLUMN step_name TEXT;
    END IF;
    
    IF NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_name = 'funnel_steps' AND column_name = 'step_order') THEN
        ALTER TABLE funnel_steps ADD COLUMN step_order INTEGER;
    END IF;
    
    IF NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_name = 'funnel_steps' AND column_name = 'completed_at') THEN
        ALTER TABLE funnel_steps ADD COLUMN completed_at TIMESTAMPTZ DEFAULT NOW();
    END IF;
    
    IF NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_name = 'funnel_steps' AND column_name = 'properties') THEN
        ALTER TABLE funnel_steps ADD COLUMN properties JSONB DEFAULT '{}'::jsonb;
    END IF;
END $$;

-- Add foreign key constraint if it doesn't exist
DO $$
BEGIN
    IF NOT EXISTS (
        SELECT 1 FROM information_schema.table_constraints 
        WHERE constraint_name = 'funnel_steps_funnel_id_fkey'
        AND table_name = 'funnel_steps'
    ) THEN
        ALTER TABLE funnel_steps ADD CONSTRAINT funnel_steps_funnel_id_fkey 
            FOREIGN KEY (funnel_id) REFERENCES conversion_funnels(funnel_id) ON DELETE CASCADE;
    END IF;
END $$;

-- Indexes
CREATE INDEX IF NOT EXISTS idx_funnel_steps_funnel_id ON funnel_steps(funnel_id);
CREATE INDEX IF NOT EXISTS idx_funnel_steps_order ON funnel_steps(funnel_id, step_name);

-- Enable RLS
ALTER TABLE funnel_steps ENABLE ROW LEVEL SECURITY;

CREATE POLICY funnel_steps_admin_only ON funnel_steps
    FOR ALL
    USING (
        EXISTS (
            SELECT 1 FROM public.users 
            WHERE id = auth.uid()::text AND role IN ('admin', 'super_admin', 'marketing_admin')
        )
    );

-- ============================================================================
-- 4. USER BEHAVIOR METRICS TABLE
-- ============================================================================

CREATE TABLE IF NOT EXISTS user_behavior_metrics (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id TEXT REFERENCES public.users(id) ON DELETE CASCADE,
    session_id TEXT NOT NULL,
    page_url TEXT NOT NULL,
    page_views INTEGER DEFAULT 1,
    time_on_page INTEGER DEFAULT 0, -- in seconds
    scroll_depth INTEGER DEFAULT 0, -- percentage 0-100
    clicks INTEGER DEFAULT 0,
    interactions JSONB DEFAULT '[]'::jsonb,
    entry_time TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    exit_time TIMESTAMPTZ,
    device_fingerprint TEXT,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Indexes
CREATE INDEX IF NOT EXISTS idx_user_behavior_user_id ON user_behavior_metrics(user_id);
CREATE INDEX IF NOT EXISTS idx_user_behavior_session_id ON user_behavior_metrics(session_id);
CREATE INDEX IF NOT EXISTS idx_user_behavior_page_url ON user_behavior_metrics(page_url);
CREATE INDEX IF NOT EXISTS idx_user_behavior_entry_time ON user_behavior_metrics(entry_time DESC);

-- Enable RLS
ALTER TABLE user_behavior_metrics ENABLE ROW LEVEL SECURITY;

CREATE POLICY user_behavior_admin_only ON user_behavior_metrics
    FOR ALL
    USING (
        EXISTS (
            SELECT 1 FROM public.users 
            WHERE id = auth.uid()::text AND role IN ('admin', 'super_admin', 'marketing_admin')
        )
    );

-- Users can see their own behavior
CREATE POLICY user_behavior_own ON user_behavior_metrics
    FOR SELECT
    USING (user_id = auth.uid()::text);

-- ============================================================================
-- 5. DASHBOARD METRICS TABLE (Pre-aggregated for performance)
-- ============================================================================

CREATE TABLE IF NOT EXISTS dashboard_metrics (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    metric_date DATE NOT NULL,
    metric_type TEXT NOT NULL,
    metric_name TEXT NOT NULL,
    value INTEGER DEFAULT 0,
    value_decimal DECIMAL(15, 2) DEFAULT 0,
    properties JSONB DEFAULT '{}'::jsonb,
    calculated_at TIMESTAMPTZ DEFAULT NOW(),
    UNIQUE(metric_date, metric_type, metric_name)
);

-- Indexes
CREATE INDEX IF NOT EXISTS idx_dashboard_metrics_date ON dashboard_metrics(metric_date DESC);
CREATE INDEX IF NOT EXISTS idx_dashboard_metrics_type ON dashboard_metrics(metric_type);
CREATE INDEX IF NOT EXISTS idx_dashboard_metrics_name ON dashboard_metrics(metric_name);

-- Enable RLS
ALTER TABLE dashboard_metrics ENABLE ROW LEVEL SECURITY;

CREATE POLICY dashboard_metrics_admin_only ON dashboard_metrics
    FOR ALL
    USING (
        EXISTS (
            SELECT 1 FROM public.users 
            WHERE id = auth.uid()::text AND role IN ('admin', 'super_admin', 'marketing_admin')
        )
    );

-- ============================================================================
-- 6. ANALYTICS FUNCTIONS
-- ============================================================================

-- Function to calculate funnel conversion rate
CREATE OR REPLACE FUNCTION calculate_funnel_conversion(
    p_funnel_name TEXT,
    p_start_date TIMESTAMPTZ,
    p_end_date TIMESTAMPTZ
)
RETURNS TABLE (
    total_started BIGINT,
    total_completed BIGINT,
    conversion_rate DECIMAL(5, 2)
) AS $$
BEGIN
    RETURN QUERY
    SELECT 
        COUNT(*) FILTER (WHERE status = 'in_progress' OR status = 'completed')::BIGINT as total_started,
        COUNT(*) FILTER (WHERE status = 'completed')::BIGINT as total_completed,
        CASE 
            WHEN COUNT(*) FILTER (WHERE status = 'in_progress' OR status = 'completed') > 0 
            THEN (COUNT(*) FILTER (WHERE status = 'completed')::DECIMAL / 
                  COUNT(*) FILTER (WHERE status = 'in_progress' OR status = 'completed')::DECIMAL * 100)
            ELSE 0::DECIMAL
        END as conversion_rate
    FROM conversion_funnels
    WHERE funnel_name = p_funnel_name
      AND started_at BETWEEN p_start_date AND p_end_date;
END;
$$ LANGUAGE plpgsql;

-- Function to get step-by-step funnel analytics
-- Temporarily removed due to execution order issues
-- CREATE OR REPLACE FUNCTION get_funnel_step_analytics(
--     p_funnel_name TEXT,
--     p_start_date TIMESTAMPTZ,
--     p_end_date TIMESTAMPTZ
-- )
-- RETURNS TABLE (
--     step_name TEXT,
--     step_order INTEGER,
--     users_reached BIGINT,
--     completion_rate DECIMAL(5, 2)
-- ) AS $$
-- BEGIN
--     RETURN QUERY
--     SELECT 
--         fs.step_name,
--         fs.step_order,
--         COUNT(DISTINCT cf.user_id)::BIGINT as users_reached,
--         CASE 
--             WHEN LAG(COUNT(DISTINCT cf.user_id)) OVER (ORDER BY fs.step_order) > 0 
--             THEN (COUNT(DISTINCT cf.user_id)::DECIMAL / 
--                   LAG(COUNT(DISTINCT cf.user_id)) OVER (ORDER BY fs.step_order)::DECIMAL * 100)
--             ELSE 100::DECIMAL
--         END as completion_rate
--     FROM funnel_steps fs
--     JOIN conversion_funnels cf ON fs.funnel_id = cf.funnel_id
--     WHERE cf.funnel_name = p_funnel_name
--       AND cf.started_at BETWEEN p_start_date AND p_end_date
--     GROUP BY fs.step_name, fs.step_order
--     ORDER BY fs.step_order;
-- END;
-- $$ LANGUAGE plpgsql;

-- Function to aggregate daily metrics (run via cron)
CREATE OR REPLACE FUNCTION aggregate_daily_metrics(
    p_date DATE DEFAULT CURRENT_DATE
)
RETURNS INTEGER AS $$
DECLARE
    inserted_count INTEGER;
BEGIN
    -- Page views
    INSERT INTO dashboard_metrics (metric_date, metric_type, metric_name, value)
    SELECT p_date, 'engagement', 'page_views', COUNT(*)::INTEGER
    FROM analytics_events
    WHERE event_type = 'page_view'
      AND DATE(timestamp) = p_date
    ON CONFLICT (metric_date, metric_type, metric_name) 
    DO UPDATE SET value = EXCLUDED.value, calculated_at = NOW();

    -- Unique visitors
    INSERT INTO dashboard_metrics (metric_date, metric_type, metric_name, value)
    SELECT p_date, 'engagement', 'unique_visitors', COUNT(DISTINCT device_fingerprint)::INTEGER
    FROM analytics_events
    WHERE DATE(timestamp) = p_date
    ON CONFLICT (metric_date, metric_type, metric_name) 
    DO UPDATE SET value = EXCLUDED.value, calculated_at = NOW();

    -- Active users
    INSERT INTO dashboard_metrics (metric_date, metric_type, metric_name, value)
    SELECT p_date, 'engagement', 'active_users', COUNT(DISTINCT user_id)::INTEGER
    FROM analytics_events
    WHERE user_id IS NOT NULL
      AND DATE(timestamp) = p_date
    ON CONFLICT (metric_date, metric_type, metric_name) 
    DO UPDATE SET value = EXCLUDED.value, calculated_at = NOW();

    -- Conversions
    INSERT INTO dashboard_metrics (metric_date, metric_type, metric_name, value, value_decimal)
    SELECT p_date, 'conversion', 'total_conversions', COUNT(*)::INTEGER, COALESCE(SUM(total_value), 0)
    FROM conversion_funnels
    WHERE status = 'completed'
      AND DATE(completed_at) = p_date
    ON CONFLICT (metric_date, metric_type, metric_name) 
    DO UPDATE SET value = EXCLUDED.value, value_decimal = EXCLUDED.value_decimal, calculated_at = NOW();

    GET DIAGNOSTICS inserted_count = ROW_COUNT;
    RETURN inserted_count;
END;
$$ LANGUAGE plpgsql;

-- Function to get user engagement metrics
CREATE OR REPLACE FUNCTION get_user_engagement_metrics(
    p_start_date TIMESTAMPTZ,
    p_end_date TIMESTAMPTZ
)
RETURNS TABLE (
    metric_name TEXT,
    metric_value BIGINT,
    avg_value DECIMAL(10, 2)
) AS $$
BEGIN
    RETURN QUERY
    SELECT 
        'total_sessions'::TEXT as metric_name,
        COUNT(DISTINCT session_id)::BIGINT as metric_value,
        0::DECIMAL(10, 2) as avg_value
    FROM analytics_events
    WHERE timestamp BETWEEN p_start_date AND p_end_date
    
    UNION ALL
    
    SELECT 
        'avg_session_duration'::TEXT,
        0::BIGINT,
        AVG(EXTRACT(EPOCH FROM (MAX(timestamp) - MIN(timestamp))))::DECIMAL(10, 2)
    FROM analytics_events
    WHERE timestamp BETWEEN p_start_date AND p_end_date
    GROUP BY session_id
    
    UNION ALL
    
    SELECT 
        'bounce_rate'::TEXT,
        0::BIGINT,
        (COUNT(*) FILTER (WHERE event_count = 1)::DECIMAL / NULLIF(COUNT(*), 0) * 100)::DECIMAL(10, 2)
    FROM (
        SELECT session_id, COUNT(*) as event_count
        FROM analytics_events
        WHERE timestamp BETWEEN p_start_date AND p_end_date
        GROUP BY session_id
    ) sessions;
END;
$$ LANGUAGE plpgsql;

-- ============================================================================
-- 7. UPDATE TABLE STATISTICS
-- ============================================================================

ANALYZE analytics_events;
ANALYZE conversion_funnels;
ANALYZE funnel_steps;
ANALYZE user_behavior_metrics;
ANALYZE dashboard_metrics;

-- ============================================================================
-- MIGRATION COMPLETE
-- ============================================================================

COMMIT;

-- ============================================================================
-- POST-MIGRATION NOTES:
-- ============================================================================
-- 
-- 1. Set up cron job to aggregate daily metrics:
--    SELECT cron.schedule('aggregate-daily-metrics', '0 1 * * *', 
--           'SELECT aggregate_daily_metrics(CURRENT_DATE - 1)');
--
-- 2. For high-traffic sites, consider partitioning analytics_events by timestamp
--
-- 3. Consider using TimescaleDB extension for time-series analytics data
--
-- 4. Create materialized views for frequently accessed analytics reports
--
-- ============================================================================
