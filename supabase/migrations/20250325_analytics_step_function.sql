-- ============================================================================
-- ANALYTICS STEP FUNCTION MIGRATION (Phase 5.1)
-- Add funnel step analytics function after tables are created
-- ============================================================================

BEGIN;

-- Function to get step-by-step funnel analytics
CREATE OR REPLACE FUNCTION get_funnel_step_analytics(
    p_funnel_name TEXT,
    p_start_date TIMESTAMPTZ,
    p_end_date TIMESTAMPTZ
)
RETURNS TABLE (
    step_name TEXT,
    step_order INTEGER,
    users_reached BIGINT,
    completion_rate DECIMAL(5, 2)
) AS $$
BEGIN
    RETURN QUERY
    SELECT 
        fs.step_name,
        fs.step_order,
        COUNT(DISTINCT cf.user_id)::BIGINT as users_reached,
        CASE 
            WHEN LAG(COUNT(DISTINCT cf.user_id)) OVER (ORDER BY fs.step_order) > 0 
            THEN (COUNT(DISTINCT cf.user_id)::DECIMAL / 
                  LAG(COUNT(DISTINCT cf.user_id)) OVER (ORDER BY fs.step_order)::DECIMAL * 100)
            ELSE 100::DECIMAL
        END as completion_rate
    FROM funnel_steps fs
    JOIN conversion_funnels cf ON fs.funnel_id = cf.funnel_id
    WHERE cf.funnel_name = p_funnel_name
      AND cf.started_at BETWEEN p_start_date AND p_end_date
    GROUP BY fs.step_name, fs.step_order
    ORDER BY fs.step_order;
END;
$$ LANGUAGE plpgsql;

-- ============================================================================
-- MIGRATION COMPLETE
-- ============================================================================

COMMIT;
