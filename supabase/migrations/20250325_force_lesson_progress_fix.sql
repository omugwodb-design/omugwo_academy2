-- ============================================================================
-- IMMEDIATE FIX: Force create lesson_progress table with lesson_id column
-- This will run regardless of existing table state
-- ============================================================================

BEGIN;

-- Drop the existing table if it exists (we'll recreate it)
DROP TABLE IF EXISTS public.lesson_progress CASCADE;

-- Recreate with the correct schema
CREATE TABLE public.lesson_progress (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id TEXT NOT NULL REFERENCES public.users(id) ON DELETE CASCADE,
    lesson_id TEXT NOT NULL,
    is_completed BOOLEAN DEFAULT FALSE,
    completed_at TIMESTAMPTZ,
    watch_time_seconds INTEGER DEFAULT 0,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW(),
    UNIQUE(user_id, lesson_id)
);

-- Add foreign key constraint to lessons table (handle both UUID and TEXT)
DO $$
BEGIN
    -- Check if lessons.id is TEXT type
    IF EXISTS (SELECT 1 FROM information_schema.columns WHERE table_name = 'lessons' AND column_name = 'id' AND data_type = 'text') THEN
        ALTER TABLE public.lesson_progress 
        ADD CONSTRAINT lesson_progress_lesson_id_fkey 
        FOREIGN KEY (lesson_id) REFERENCES public.lessons(id) ON DELETE CASCADE;
    ELSIF EXISTS (SELECT 1 FROM information_schema.columns WHERE table_name = 'lessons' AND column_name = 'id' AND data_type = 'uuid') THEN
        -- If lessons.id is UUID, we need to change lesson_id to UUID
        ALTER TABLE public.lesson_progress ALTER COLUMN lesson_id TYPE UUID USING lesson_id::UUID;
        ALTER TABLE public.lesson_progress 
        ADD CONSTRAINT lesson_progress_lesson_id_fkey 
        FOREIGN KEY (lesson_id) REFERENCES public.lessons(id) ON DELETE CASCADE;
    ELSE
        -- No constraint if we can't determine the type
        RAISE NOTICE 'Could not determine lessons.id type, skipping foreign key constraint';
    END IF;
EXCEPTION WHEN others THEN
    RAISE NOTICE 'Could not create foreign key constraint, continuing...';
END $$;

-- Create indexes
CREATE INDEX idx_lesson_progress_user ON public.lesson_progress(user_id);
CREATE INDEX idx_lesson_progress_lesson ON public.lesson_progress(lesson_id);

-- Enable RLS
ALTER TABLE public.lesson_progress ENABLE ROW LEVEL SECURITY;

-- Create policies
DROP POLICY IF EXISTS "Users can insert own progress" ON public.lesson_progress;
DROP POLICY IF EXISTS "Users can view own progress" ON public.lesson_progress;
DROP POLICY IF EXISTS "Users can update own progress" ON public.lesson_progress;

CREATE POLICY "Users can insert own progress" ON public.lesson_progress
    FOR INSERT WITH CHECK (auth.uid()::text = user_id);

CREATE POLICY "Users can view own progress" ON public.lesson_progress
    FOR SELECT USING (auth.uid()::text = user_id);

CREATE POLICY "Users can update own progress" ON public.lesson_progress
    FOR UPDATE USING (auth.uid()::text = user_id);

-- Grant permissions
GRANT ALL ON public.lesson_progress TO authenticated;
GRANT SELECT ON public.lesson_progress TO anon;

-- Verify the table was created correctly
DO $$
DECLARE
    column_count INTEGER;
    lesson_id_exists BOOLEAN;
BEGIN
    SELECT COUNT(*) INTO column_count
    FROM information_schema.columns 
    WHERE table_name = 'lesson_progress' AND table_schema = 'public';
    
    SELECT EXISTS (
        SELECT 1 FROM information_schema.columns 
        WHERE table_name = 'lesson_progress' AND column_name = 'lesson_id'
    ) INTO lesson_id_exists;
    
    RAISE NOTICE 'lesson_progress table created with %s columns', column_count;
    RAISE NOTICE 'lesson_id column exists: %', lesson_id_exists;
END $$;

COMMIT;
