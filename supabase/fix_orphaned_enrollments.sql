-- Fix orphaned enrollments - link guest enrollments to their users
-- Run this to fix enrollments that weren't properly linked during account completion

-- 1. Link enrollments with guest metadata to users by email
UPDATE public.enrollments e
SET 
  user_id = u.id,
  metadata = NULL
FROM public.users u
WHERE e.metadata->>'guest_email' = u.email
  AND e.user_id IS NULL;

-- 2. Also check for enrollments where user_id doesn't match any user
-- (from the old flow where we used random UUIDs)
UPDATE public.enrollments e
SET user_id = u.id
FROM public.users u
WHERE e.user_id IS NOT NULL
  AND e.metadata->>'guest_email' = u.email
  AND NOT EXISTS (SELECT 1 FROM public.users WHERE id = e.user_id);

-- 3. Verify the fix
SELECT 
  e.id as enrollment_id,
  e.user_id,
  e.course_id,
  e.metadata,
  u.email as user_email,
  c.title as course_title
FROM public.enrollments e
LEFT JOIN public.users u ON u.id = e.user_id
LEFT JOIN public.courses c ON c.id = e.course_id
WHERE e.user_id IS NULL OR e.metadata IS NOT NULL;
