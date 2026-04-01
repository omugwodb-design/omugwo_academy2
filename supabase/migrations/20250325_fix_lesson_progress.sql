-- ============================================================================
-- FIX: lesson_progress table schema alignment
-- Ensures lesson_progress table exists with correct column types
-- ============================================================================

BEGIN;

-- Check if lesson_progress table exists and has correct structure
DO $$
BEGIN
    -- Create table if it doesn't exist
    IF NOT EXISTS (SELECT 1 FROM information_schema.tables WHERE table_name = 'lesson_progress' AND table_schema = 'public') THEN
        CREATE TABLE public.lesson_progress (
            id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
            user_id TEXT NOT NULL REFERENCES public.users(id) ON DELETE CASCADE,
            lesson_id TEXT NOT NULL REFERENCES public.lessons(id) ON DELETE CASCADE,
            is_completed BOOLEAN DEFAULT FALSE,
            completed_at TIMESTAMPTZ,
            watch_time_seconds INTEGER DEFAULT 0,
            created_at TIMESTAMPTZ DEFAULT NOW(),
            updated_at TIMESTAMPTZ DEFAULT NOW(),
            UNIQUE(user_id, lesson_id)
        );
    ELSE
        -- Check and fix column types if table exists
        -- Fix user_id to be TEXT type
        IF EXISTS (SELECT 1 FROM information_schema.columns WHERE table_name = 'lesson_progress' AND column_name = 'user_id' AND data_type = 'uuid') THEN
            ALTER TABLE public.lesson_progress ALTER COLUMN user_id TYPE TEXT USING user_id::TEXT;
        END IF;
        
        -- Fix lesson_id to be TEXT type if lessons.id is TEXT
        IF EXISTS (SELECT 1 FROM information_schema.columns WHERE table_name = 'lesson_progress' AND column_name = 'lesson_id' AND data_type = 'uuid') THEN
            -- Check if lessons.id is TEXT
            IF EXISTS (SELECT 1 FROM information_schema.columns WHERE table_name = 'lessons' AND column_name = 'id' AND data_type = 'text') THEN
                ALTER TABLE public.lesson_progress ALTER COLUMN lesson_id TYPE TEXT USING lesson_id::TEXT;
            END IF;
        END IF;
        
        -- Add missing columns if they don't exist
        IF NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_name = 'lesson_progress' AND column_name = 'updated_at') THEN
            ALTER TABLE public.lesson_progress ADD COLUMN updated_at TIMESTAMPTZ DEFAULT NOW();
        END IF;
    END IF;
END $$;

-- Create indexes if they don't exist
CREATE INDEX IF NOT EXISTS idx_lesson_progress_user ON public.lesson_progress(user_id);
CREATE INDEX IF NOT EXISTS idx_lesson_progress_lesson ON public.lesson_progress(lesson_id);
CREATE INDEX IF NOT EXISTS idx_lesson_progress_completed ON public.lesson_progress(is_completed, user_id);

-- Enable RLS if not enabled
ALTER TABLE public.lesson_progress ENABLE ROW LEVEL SECURITY;

-- Drop existing policies to avoid conflicts
DROP POLICY IF EXISTS "Users can insert own progress" ON public.lesson_progress;
DROP POLICY IF EXISTS "Users can view own progress" ON public.lesson_progress;
DROP POLICY IF EXISTS "Users can update own progress" ON public.lesson_progress;

-- Create comprehensive RLS policies
CREATE POLICY "Users can insert own progress" ON public.lesson_progress
    FOR INSERT WITH CHECK (auth.uid()::text = user_id);

CREATE POLICY "Users can view own progress" ON public.lesson_progress
    FOR SELECT USING (auth.uid()::text = user_id);

CREATE POLICY "Users can update own progress" ON public.lesson_progress
    FOR UPDATE USING (auth.uid()::text = user_id);

-- Grant permissions
GRANT ALL ON public.lesson_progress TO authenticated;
GRANT SELECT ON public.lesson_progress TO anon;

-- Create function to update course progress when lesson progress changes
CREATE OR REPLACE FUNCTION update_course_progress_on_lesson_change()
RETURNS TRIGGER AS $$
BEGIN
    -- Update course progress for the user
    IF TG_OP = 'INSERT' OR TG_OP = 'UPDATE' THEN
        PERFORM update_course_progress(NEW.user_id, 
            (SELECT course_id FROM lessons WHERE id = NEW.lesson_id));
        RETURN NEW;
    ELSIF TG_OP = 'DELETE' THEN
        PERFORM update_course_progress(OLD.user_id, 
            (SELECT course_id FROM lessons WHERE id = OLD.lesson_id));
        RETURN OLD;
    END IF;
    RETURN NULL;
END;
$$ LANGUAGE plpgsql;

-- Create trigger for automatic course progress updates
DROP TRIGGER IF EXISTS update_course_progress_trigger ON public.lesson_progress;
CREATE TRIGGER update_course_progress_trigger
    AFTER INSERT OR UPDATE OR DELETE ON public.lesson_progress
    FOR EACH ROW
    EXECUTE FUNCTION update_course_progress_on_lesson_change();

-- Function to update course progress
CREATE OR REPLACE FUNCTION update_course_progress(p_user_id TEXT, p_course_id UUID)
RETURNS void AS $$
DECLARE
    total_lessons INTEGER;
    completed_lessons INTEGER;
    progress_percentage DECIMAL;
BEGIN
    -- Get total lessons for the course
    SELECT COUNT(*) INTO total_lessons
    FROM lessons l
    JOIN modules m ON m.id = l.module_id
    WHERE m.course_id = p_course_id;
    
    -- Get completed lessons for the user
    SELECT COUNT(*) INTO completed_lessons
    FROM lesson_progress lp
    JOIN lessons l ON l.id = lp.lesson_id
    JOIN modules m ON m.id = l.module_id
    WHERE m.course_id = p_course_id 
      AND lp.user_id = p_user_id 
      AND lp.is_completed = TRUE;
    
    -- Calculate progress
    IF total_lessons > 0 THEN
        progress_percentage := (completed_lessons::DECIMAL / total_lessons) * 100;
    ELSE
        progress_percentage := 0;
    END IF;
    
    -- Update enrollment
    UPDATE enrollments
    SET 
        progress_percentage = progress_percentage,
        completed_at = CASE WHEN progress_percentage >= 100 THEN NOW() ELSE NULL END,
        status = CASE WHEN progress_percentage >= 100 THEN 'completed' ELSE 'active' END,
        updated_at = NOW()
    WHERE user_id = p_user_id AND course_id = p_course_id;
END;
$$ LANGUAGE plpgsql;

-- Function to get user's course progress
CREATE OR REPLACE FUNCTION get_course_progress(p_user_id TEXT, p_course_id UUID)
RETURNS TABLE (
    course_id UUID,
    progress_percentage DECIMAL,
    total_lessons INTEGER,
    completed_lessons INTEGER,
    status TEXT,
    completed_at TIMESTAMPTZ
) AS $$
BEGIN
    RETURN QUERY
    SELECT 
        e.course_id,
        COALESCE(e.progress_percentage, 0) as progress_percentage,
        COUNT(l.id) as total_lessons,
        COUNT(lp.id) FILTER (WHERE lp.is_completed = TRUE) as completed_lessons,
        COALESCE(e.status, 'not_started') as status,
        e.completed_at
    FROM enrollments e
    LEFT JOIN modules m ON m.course_id = e.course_id
    LEFT JOIN lessons l ON l.module_id = m.id
    LEFT JOIN lesson_progress lp ON lp.lesson_id = l.id AND lp.user_id = e.user_id
    WHERE e.user_id = p_user_id AND e.course_id = p_course_id
    GROUP BY e.course_id, e.progress_percentage, e.status, e.completed_at;
END;
$$ LANGUAGE plpgsql;

-- Function to get lesson progress with details
CREATE OR REPLACE FUNCTION get_lesson_progress_with_details(p_user_id TEXT, p_lesson_id TEXT)
RETURNS TABLE (
    lesson_id TEXT,
    lesson_title TEXT,
    module_id UUID,
    module_title TEXT,
    course_id UUID,
    course_title TEXT,
    user_id TEXT,
    is_completed BOOLEAN,
    watch_time_seconds INTEGER,
    completed_at TIMESTAMPTZ,
    progress_percentage DECIMAL
) AS $$
BEGIN
    RETURN QUERY
    SELECT 
        l.id as lesson_id,
        l.title as lesson_title,
        l.module_id,
        m.title as module_title,
        m.course_id,
        c.title as course_title,
        lp.user_id,
        COALESCE(lp.is_completed, FALSE) as is_completed,
        COALESCE(lp.watch_time_seconds, 0) as watch_time_seconds,
        lp.completed_at,
        CASE 
            WHEN l.video_duration_seconds > 0 
            THEN (COALESCE(lp.watch_time_seconds, 0)::DECIMAL / l.video_duration_seconds) * 100
            ELSE 0 
        END as progress_percentage
    FROM lessons l
    JOIN modules m ON m.id = l.module_id
    JOIN courses c ON c.id = m.course_id
    LEFT JOIN lesson_progress lp ON lp.lesson_id = l.id AND lp.user_id = p_user_id
    WHERE l.id = p_lesson_id;
END;
$$ LANGUAGE plpgsql;

-- Update timestamp on progress changes
CREATE OR REPLACE FUNCTION update_progress_timestamp()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = NOW();
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Trigger to update timestamp
DROP TRIGGER IF EXISTS update_progress_timestamp_trigger ON public.lesson_progress;
CREATE TRIGGER update_progress_timestamp_trigger
    BEFORE UPDATE ON public.lesson_progress
    FOR EACH ROW
    EXECUTE FUNCTION update_progress_timestamp();

-- Analyze table for performance
ANALYZE public.lesson_progress;

-- ============================================================================
-- MIGRATION COMPLETE
-- ============================================================================

COMMIT;
