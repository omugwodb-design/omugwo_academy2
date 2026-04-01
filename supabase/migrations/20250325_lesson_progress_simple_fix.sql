-- ============================================================================
-- QUICK FIX: Ensure lesson_progress table exists with correct schema
-- ============================================================================

BEGIN;

-- Create lesson_progress table if it doesn't exist
CREATE TABLE IF NOT EXISTS public.lesson_progress (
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

-- Add missing columns if they don't exist
DO $$
BEGIN
    IF NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_name = 'lesson_progress' AND column_name = 'updated_at') THEN
        ALTER TABLE public.lesson_progress ADD COLUMN updated_at TIMESTAMPTZ DEFAULT NOW();
    END IF;
END $$;

-- Create indexes if they don't exist
CREATE INDEX IF NOT EXISTS idx_lesson_progress_user ON public.lesson_progress(user_id);
CREATE INDEX IF NOT EXISTS idx_lesson_progress_lesson ON public.lesson_progress(lesson_id);

-- Enable RLS
ALTER TABLE public.lesson_progress ENABLE ROW LEVEL SECURITY;

-- Create or replace policies (handle if they exist)
DO $$
BEGIN
    -- Drop policies if they exist
    DROP POLICY IF EXISTS "Users can insert own progress" ON public.lesson_progress;
    DROP POLICY IF EXISTS "Users can view own progress" ON public.lesson_progress;
    DROP POLICY IF EXISTS "Users can update own progress" ON public.lesson_progress;
    
    -- Create new policies
    CREATE POLICY "Users can insert own progress" ON public.lesson_progress
        FOR INSERT WITH CHECK (auth.uid()::text = user_id);
    
    CREATE POLICY "Users can view own progress" ON public.lesson_progress
        FOR SELECT USING (auth.uid()::text = user_id);
    
    CREATE POLICY "Users can update own progress" ON public.lesson_progress
        FOR UPDATE USING (auth.uid()::text = user_id);
END $$;

-- Grant permissions
GRANT ALL ON public.lesson_progress TO authenticated;
GRANT SELECT ON public.lesson_progress TO anon;

COMMIT;
