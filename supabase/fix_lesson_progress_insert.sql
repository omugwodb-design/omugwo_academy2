-- Fix the broken INSERT policy on lesson_progress

-- Drop the broken policy
DROP POLICY IF EXISTS "Users can insert own progress" ON public.lesson_progress;

-- Create correct INSERT policy with WITH CHECK clause
CREATE POLICY "Users can insert own progress" ON public.lesson_progress
  FOR INSERT WITH CHECK (user_id = auth.uid()::text);

-- Verify the fix
SELECT 
  policyname,
  cmd,
  qual,
  with_check
FROM pg_policies
WHERE tablename = 'lesson_progress' AND schemaname = 'public';
