-- Diagnostic: Check enrollment and user data
-- Run this to see what's happening with the enrollment

-- 1. Check the current user's auth ID and public.users record
SELECT 
  'Current Auth User' as info,
  auth.uid() as auth_id;

-- 2. Check the user record
SELECT 
  'User Record' as info,
  id, email, full_name, role, status
FROM public.users
WHERE id = auth.uid() OR email = auth.jwt() ->> 'email';

-- 3. Check all enrollments for this user (by auth ID or email)
SELECT 
  'Enrollments by user_id' as info,
  e.id, e.user_id, e.course_id, e.status, e.metadata
FROM public.enrollments e
WHERE e.user_id = auth.uid();

-- 4. Check enrollments with guest metadata matching user email
SELECT 
  'Enrollments by guest email' as info,
  e.id, e.user_id, e.course_id, e.status, e.metadata->>'guest_email' as guest_email
FROM public.enrollments e
WHERE e.metadata->>'guest_email' = (SELECT email FROM public.users WHERE id = auth.uid());

-- 5. Check all enrollments (admin view - remove RLS temporarily)
-- This shows if the enrollment exists at all
SET LOCAL role = postgres;
SELECT 
  'All enrollments (admin)' as info,
  e.id, e.user_id, e.course_id, e.status, e.metadata
FROM public.enrollments e
ORDER BY e.created_at DESC
LIMIT 10;
