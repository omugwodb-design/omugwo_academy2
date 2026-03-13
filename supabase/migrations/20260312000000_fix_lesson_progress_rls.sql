-- Fix lesson_progress RLS policies to allow INSERT operations
-- This addresses the 403 error when inserting lesson progress

-- Drop existing policies to avoid conflicts
DROP POLICY IF EXISTS "Users view own progress" ON public.lesson_progress;
DROP POLICY IF EXISTS "Users update own progress" ON public.lesson_progress;
DROP POLICY IF EXISTS "lesson_progress_own" ON public.lesson_progress;

-- Create comprehensive policies for lesson_progress
CREATE POLICY "Users can insert own progress" ON public.lesson_progress
    FOR INSERT WITH CHECK (auth.uid()::text = user_id::text);

CREATE POLICY "Users can view own progress" ON public.lesson_progress
    FOR SELECT USING (auth.uid()::text = user_id::text);

CREATE POLICY "Users can update own progress" ON public.lesson_progress
    FOR UPDATE USING (auth.uid()::text = user_id::text);

-- Grant necessary permissions
GRANT ALL ON public.lesson_progress TO authenticated;
GRANT SELECT ON public.lesson_progress TO anon;
