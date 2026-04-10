-- Diagnostic: Check user and enrollment data
-- Run this to see exactly what's happening

-- 1. Check the users table schema (what type is id?)
SELECT column_name, data_type, udt_name
FROM information_schema.columns
WHERE table_schema = 'public' AND table_name = 'users'
AND column_name IN ('id', 'email');

-- 2. Check ALL enrollments (no RLS bypass)
SELECT 
  e.id,
  e.user_id,
  e.course_id,
  e.status,
  e.metadata->>'guest_email' as guest_email,
  e.enrolled_at
FROM public.enrollments e
ORDER BY e.enrolled_at DESC
LIMIT 5;

-- 3. Check ALL users
SELECT 
  id,
  email,
  full_name,
  role,
  status
FROM public.users
ORDER BY created_at DESC
LIMIT 5;

-- 4. Check if user_id in enrollment matches any user
SELECT 
  e.id as enrollment_id,
  e.user_id as enrollment_user_id,
  u.id as user_table_id,
  u.email as user_email,
  CASE WHEN e.user_id = u.id::text THEN 'MATCH' ELSE 'NO MATCH' END as match_status
FROM public.enrollments e
LEFT JOIN public.users u ON u.email = e.metadata->>'guest_email'
ORDER BY e.enrolled_at DESC
LIMIT 5;
