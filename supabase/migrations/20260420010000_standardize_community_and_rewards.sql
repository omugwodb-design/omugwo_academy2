-- 20260420010000_standardize_community_and_rewards.sql
-- 1. Standardize Community Events
-- Ensure 'date' exists and is synced with 'event_date'
ALTER TABLE public.community_events ADD COLUMN IF NOT EXISTS date TIMESTAMPTZ;
UPDATE public.community_events SET date = event_date WHERE date IS NULL AND event_date IS NOT NULL;

-- 2. Unify Reward System
-- Create point_history if it doesn't exist
CREATE TABLE IF NOT EXISTS public.point_history (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id TEXT NOT NULL REFERENCES public.users(id) ON DELETE CASCADE,
    points INTEGER NOT NULL,
    reason TEXT NOT NULL, -- e.g., 'post', 'comment', 'course_completion'
    source_id UUID,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Ensure user_points is a summary table
DO $$
BEGIN
    -- Check if user_points has 'source' column (indicating it's the old history style)
    IF EXISTS (SELECT 1 FROM information_schema.columns WHERE table_name = 'user_points' AND column_name = 'source') THEN
        -- Migrate data to point_history
        INSERT INTO public.point_history (user_id, points, reason, source_id, created_at)
        SELECT user_id, points, source, source_id, created_at FROM public.user_points;
        
        -- Restructure user_points
        DROP TABLE public.user_points CASCADE;
    END IF;
END $$;

CREATE TABLE IF NOT EXISTS public.user_points (
    user_id TEXT PRIMARY KEY REFERENCES public.users(id) ON DELETE CASCADE,
    total_points INTEGER DEFAULT 0,
    level INTEGER DEFAULT 1,
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- 3. Badge System Standardization
CREATE TABLE IF NOT EXISTS public.badges (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    name TEXT NOT NULL UNIQUE,
    description TEXT,
    icon TEXT,
    color TEXT,
    criteria_type TEXT, -- 'points', 'posts', 'comments', 'course_completion'
    criteria_value INTEGER,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Ensure user_badges links to badges correctly
ALTER TABLE public.user_badges ADD COLUMN IF NOT EXISTS badge_id UUID REFERENCES public.badges(id) ON DELETE CASCADE;
ALTER TABLE public.user_badges ALTER COLUMN user_id TYPE TEXT;

-- 4. Triggers to Keep Total Points in Sync
CREATE OR REPLACE FUNCTION public.update_user_total_points()
RETURNS TRIGGER AS $$
BEGIN
    INSERT INTO public.user_points (user_id, total_points, updated_at)
    VALUES (NEW.user_id, NEW.points, NOW())
    ON CONFLICT (user_id) DO UPDATE
    SET total_points = public.user_points.total_points + EXCLUDED.total_points,
        updated_at = NOW();
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

DROP TRIGGER IF EXISTS tr_update_user_total_points ON public.point_history;
CREATE TRIGGER tr_update_user_total_points
AFTER INSERT ON public.point_history
FOR EACH ROW EXECUTE FUNCTION public.update_user_total_points();

-- 5. Seed some initial badges if empty
INSERT INTO public.badges (name, description, icon, color, criteria_type, criteria_value)
VALUES 
('Newcomer', 'Welcome to the community!', '👶', 'blue', 'points', 0),
('Contributor', 'Earned 100+ points', '💪', 'green', 'points', 100),
('Regular', 'A familiar face', '🌟', 'amber', 'points', 500),
('Expert', 'Deep knowledge shared', '🎓', 'purple', 'points', 1000),
('Legend', 'A pillar of Omugwo Academy', '👑', 'gold', 'points', 5000)
ON CONFLICT (name) DO NOTHING;
