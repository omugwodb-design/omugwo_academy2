-- Comprehensive fix for dashboard KPIs
-- Run this to fix RLS policies for lesson_progress and user_badges

-- 1. Check column types first
SELECT 
  table_name,
  column_name,
  data_type,
  udt_name
FROM information_schema.columns
WHERE table_schema = 'public' 
  AND table_name IN ('lesson_progress', 'user_badges', 'enrollments')
  AND column_name = 'user_id';

-- 2. Drop all existing policies on lesson_progress
DO $$
DECLARE
  pol record;
BEGIN
  FOR pol IN 
    SELECT policyname 
    FROM pg_policies 
    WHERE tablename = 'lesson_progress' AND schemaname = 'public'
  LOOP
    EXECUTE format('DROP POLICY IF EXISTS %I ON public.lesson_progress', pol.policyname);
  END LOOP;
END $$;

-- 3. Create new policies for lesson_progress
-- First check if user_id is UUID or TEXT and create appropriate policy
DO $$
DECLARE
  col_type text;
BEGIN
  SELECT data_type INTO col_type 
  FROM information_schema.columns 
  WHERE table_schema = 'public' 
    AND table_name = 'lesson_progress' 
    AND column_name = 'user_id';
  
  IF col_type = 'uuid' THEN
    -- UUID type - use auth.uid() directly
    CREATE POLICY "Users can view own progress" ON public.lesson_progress
      FOR SELECT USING (user_id = auth.uid());
    CREATE POLICY "Users can insert own progress" ON public.lesson_progress
      FOR INSERT WITH CHECK (user_id = auth.uid());
    CREATE POLICY "Users can update own progress" ON public.lesson_progress
      FOR UPDATE USING (user_id = auth.uid());
  ELSE
    -- TEXT type - cast auth.uid() to text
    CREATE POLICY "Users can view own progress" ON public.lesson_progress
      FOR SELECT USING (user_id = auth.uid()::text);
    CREATE POLICY "Users can insert own progress" ON public.lesson_progress
      FOR INSERT WITH CHECK (user_id = auth.uid()::text);
    CREATE POLICY "Users can update own progress" ON public.lesson_progress
      FOR UPDATE USING (user_id = auth.uid()::text);
  END IF;
END $$;

-- 4. Drop all existing policies on user_badges
DO $$
DECLARE
  pol record;
BEGIN
  FOR pol IN 
    SELECT policyname 
    FROM pg_policies 
    WHERE tablename = 'user_badges' AND schemaname = 'public'
  LOOP
    EXECUTE format('DROP POLICY IF EXISTS %I ON public.user_badges', pol.policyname);
  END LOOP;
END $$;

-- 5. Create new policies for user_badges
DO $$
DECLARE
  col_type text;
BEGIN
  SELECT data_type INTO col_type 
  FROM information_schema.columns 
  WHERE table_schema = 'public' 
    AND table_name = 'user_badges' 
    AND column_name = 'user_id';
  
  IF col_type = 'uuid' THEN
    CREATE POLICY "Users can view own badges" ON public.user_badges
      FOR SELECT USING (user_id = auth.uid());
  ELSE
    CREATE POLICY "Users can view own badges" ON public.user_badges
      FOR SELECT USING (user_id = auth.uid()::text);
  END IF;
END $$;

-- 6. Verify the fix
SELECT 
  tablename,
  policyname,
  cmd,
  qual
FROM pg_policies
WHERE schemaname = 'public' 
  AND tablename IN ('lesson_progress', 'user_badges')
ORDER BY tablename, policyname;
