-- ============================================================================
-- DIRECT SQL FIX: lesson_progress table
-- Run this directly in the Supabase SQL Editor
-- ============================================================================

-- First, let's see what exists
SELECT 
    column_name,
    data_type,
    is_nullable
FROM information_schema.columns 
WHERE table_name = 'lesson_progress' AND table_schema = 'public'
ORDER BY ordinal_position;

-- If the table doesn't exist or lesson_id column is missing, run this:

-- Drop and recreate the table
DROP TABLE IF EXISTS public.lesson_progress CASCADE;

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

-- Add foreign key to lessons (check if lessons.id is TEXT or UUID)
DO $$
BEGIN
    -- Check lessons.id type
    IF EXISTS (SELECT 1 FROM information_schema.columns WHERE table_name = 'lessons' AND column_name = 'id' AND data_type = 'text') THEN
        ALTER TABLE public.lesson_progress 
        ADD CONSTRAINT lesson_progress_lesson_id_fkey 
        FOREIGN KEY (lesson_id) REFERENCES public.lessons(id) ON DELETE CASCADE;
    ELSE
        -- If lessons.id is UUID, convert lesson_id to UUID
        ALTER TABLE public.lesson_progress ALTER COLUMN lesson_id TYPE UUID USING gen_random_uuid();
    END IF;
EXCEPTION WHEN others THEN
    RAISE NOTICE 'Foreign key constraint skipped, table created successfully';
END $$;

-- Create indexes
CREATE INDEX idx_lesson_progress_user ON public.lesson_progress(user_id);
CREATE INDEX idx_lesson_progress_lesson ON public.lesson_progress(lesson_id);

-- Enable RLS
ALTER TABLE public.lesson_progress ENABLE ROW LEVEL SECURITY;

-- Create policies
CREATE POLICY "Users can insert own progress" ON public.lesson_progress
    FOR INSERT WITH CHECK (auth.uid()::text = user_id);

CREATE POLICY "Users can view own progress" ON public.lesson_progress
    FOR SELECT USING (auth.uid()::text = user_id);

CREATE POLICY "Users can update own progress" ON public.lesson_progress
    FOR UPDATE USING (auth.uid()::text = user_id);

-- Grant permissions
GRANT ALL ON public.lesson_progress TO authenticated;
GRANT SELECT ON public.lesson_progress TO anon;

-- Verify the table
SELECT 
    column_name,
    data_type
FROM information_schema.columns 
WHERE table_name = 'lesson_progress' AND table_schema = 'public'
ORDER BY ordinal_position;
