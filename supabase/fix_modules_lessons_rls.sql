-- ============================================================================
-- FIX: Modules and Lessons RLS policies for TEXT user IDs
-- Resolves 403 Forbidden on POST modules and 400 Bad Request on PATCH lessons
-- ============================================================================

BEGIN;

-- 1. Ensure is_admin() helper function exists with correct TEXT type
CREATE OR REPLACE FUNCTION public.is_admin()
RETURNS BOOLEAN
LANGUAGE sql
STABLE
AS $$
  SELECT EXISTS (
    SELECT 1 FROM public.users
    WHERE id = auth.uid()::text
      AND role IN ('admin', 'super_admin', 'marketing_admin')
  );
$$;

-- 2. Fix modules RLS policies
ALTER TABLE public.modules ENABLE ROW LEVEL SECURITY;

-- Drop all existing policies
DROP POLICY IF EXISTS "Admins can manage modules" ON public.modules;
DROP POLICY IF EXISTS "Modules are viewable" ON public.modules;
DROP POLICY IF EXISTS "modules_admin_all" ON public.modules;
DROP POLICY IF EXISTS "modules_public_view" ON public.modules;

-- Create new consistent policies
CREATE POLICY "Admins can manage modules" ON public.modules
  FOR ALL
  USING (public.is_admin())
  WITH CHECK (public.is_admin());

-- Allow public to view modules of published courses
CREATE POLICY "Modules are viewable" ON public.modules
  FOR SELECT
  USING (
    EXISTS (
      SELECT 1 FROM public.courses
      WHERE id = course_id AND is_published = true
    )
  );

-- 3. Fix lessons RLS policies
ALTER TABLE public.lessons ENABLE ROW LEVEL SECURITY;

-- Drop all existing policies
DROP POLICY IF EXISTS "Admins can manage lessons" ON public.lessons;
DROP POLICY IF EXISTS "Lessons viewable policy" ON public.lessons;
DROP POLICY IF EXISTS "lessons_admin_all" ON public.lessons;
DROP POLICY IF EXISTS "lessons_enrolled_view" ON public.lessons;

-- Create new consistent policies
CREATE POLICY "Admins can manage lessons" ON public.lessons
  FOR ALL
  USING (public.is_admin())
  WITH CHECK (public.is_admin());

-- Allow enrolled users to view lessons
CREATE POLICY "Lessons viewable policy" ON public.lessons
  FOR SELECT
  USING (
    is_free = true
    OR EXISTS (
      SELECT 1 FROM public.enrollments e
      JOIN public.modules m ON m.course_id = e.course_id
      WHERE m.id = module_id
        AND e.user_id = auth.uid()::text
        AND e.status = 'active'
    )
  );

-- 4. Fix quiz_responses RLS policies for admin access
ALTER TABLE public.quiz_responses ENABLE ROW LEVEL SECURITY;

-- Drop existing policies
DROP POLICY IF EXISTS "Users can view their own quiz responses" ON public.quiz_responses;
DROP POLICY IF EXISTS "Users can insert their own quiz responses" ON public.quiz_responses;
DROP POLICY IF EXISTS "Instructors and admins can view all quiz responses" ON public.quiz_responses;

-- Create new policies
CREATE POLICY "Users can view their own quiz responses" ON public.quiz_responses
  FOR SELECT
  USING (user_id = auth.uid()::text);

CREATE POLICY "Users can insert their own quiz responses" ON public.quiz_responses
  FOR INSERT
  WITH CHECK (user_id = auth.uid()::text);

CREATE POLICY "Admins can manage quiz responses" ON public.quiz_responses
  FOR ALL
  USING (public.is_admin())
  WITH CHECK (public.is_admin());

-- 5. Refresh schema cache
NOTIFY pgrst, 'reload schema';

COMMIT;
