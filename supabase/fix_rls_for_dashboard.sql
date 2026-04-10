-- Fix RLS policies for lesson_progress and user_badges
-- These tables have TEXT user_id columns

-- 1. Fix lesson_progress RLS policies
ALTER TABLE public.lesson_progress ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Users view own progress" ON public.lesson_progress;
DROP POLICY IF EXISTS "Users insert own progress" ON public.lesson_progress;
DROP POLICY IF EXISTS "Users update own progress" ON public.lesson_progress;
DROP POLICY IF EXISTS "Users can view own progress" ON public.lesson_progress;
DROP POLICY IF EXISTS "Users can insert own progress" ON public.lesson_progress;
DROP POLICY IF EXISTS "Users can update own progress" ON public.lesson_progress;
DROP POLICY IF EXISTS "lesson_progress_own" ON public.lesson_progress;

-- Create new policies with correct type casting
CREATE POLICY "Users can view own progress" ON public.lesson_progress
  FOR SELECT USING (user_id = auth.uid()::text);

CREATE POLICY "Users can insert own progress" ON public.lesson_progress
  FOR INSERT WITH CHECK (user_id = auth.uid()::text);

CREATE POLICY "Users can update own progress" ON public.lesson_progress
  FOR UPDATE USING (user_id = auth.uid()::text);

-- 2. Fix user_badges RLS policies
ALTER TABLE public.user_badges ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Users view own badges" ON public.user_badges;
DROP POLICY IF EXISTS "Users can view own badges" ON public.user_badges;

CREATE POLICY "Users can view own badges" ON public.user_badges
  FOR SELECT USING (user_id = auth.uid()::text);

-- 3. Verify the policies
SELECT 
  schemaname,
  tablename,
  policyname,
  permissive,
  roles,
  cmd,
  qual
FROM pg_policies
WHERE tablename IN ('lesson_progress', 'user_badges')
ORDER BY tablename, policyname;
