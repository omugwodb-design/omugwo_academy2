-- Complete fix for enrollment visibility issue
-- Run each section one at a time to diagnose and fix

-- ============================================================================
-- STEP 1: Fix RLS policies on enrollments (most likely cause)
-- ============================================================================
ALTER TABLE public.enrollments ENABLE ROW LEVEL SECURITY;

-- Drop all existing policies
DROP POLICY IF EXISTS "Users can view own enrollments" ON public.enrollments;
DROP POLICY IF EXISTS "Users view own enrollments" ON public.enrollments;
DROP POLICY IF EXISTS "enrollments_own_read" ON public.enrollments;
DROP POLICY IF EXISTS "Users can enroll themselves" ON public.enrollments;
DROP POLICY IF EXISTS "Users can update own enrollments" ON public.enrollments;

-- Create correct policies - user_id is TEXT, auth.uid() is UUID
CREATE POLICY "Users can view own enrollments" ON public.enrollments
  FOR SELECT USING (user_id = auth.uid()::text);

CREATE POLICY "Users can enroll themselves" ON public.enrollments
  FOR INSERT WITH CHECK (user_id = auth.uid()::text);

CREATE POLICY "Users can update own enrollments" ON public.enrollments
  FOR UPDATE USING (user_id = auth.uid()::text);

-- ============================================================================
-- STEP 2: Link orphaned enrollments to users by email
-- ============================================================================
UPDATE public.enrollments e
SET 
  user_id = u.id::text,
  metadata = NULL
FROM public.users u
WHERE e.metadata->>'guest_email' = u.email
  AND (e.user_id IS NULL OR e.user_id::text != u.id::text);

-- ============================================================================
-- STEP 3: Verify the fix - check if enrollment exists and is linked
-- ============================================================================
-- Run this query to see the current state:
SELECT 
  e.id as enrollment_id,
  e.user_id::text as enrollment_user_id,
  u.id::text as user_id,
  u.email as user_email,
  c.title as course_title,
  e.status,
  e.metadata
FROM public.enrollments e
LEFT JOIN public.users u ON u.id = e.user_id
LEFT JOIN public.courses c ON c.id = e.course_id
ORDER BY e.enrolled_at DESC
LIMIT 5;
