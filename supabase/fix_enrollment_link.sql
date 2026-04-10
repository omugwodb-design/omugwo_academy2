-- Fix: Link enrollment to the correct user automatically
-- Run this entire script to fix the orphaned enrollment

-- 1. Get the most recent auth user and link the enrollment
DO $$
DECLARE
  v_auth_id UUID;
  v_auth_email TEXT;
BEGIN
  -- Get the most recent auth user
  SELECT id, email INTO v_auth_id, v_auth_email
  FROM auth.users
  ORDER BY created_at DESC
  LIMIT 1;
  
  IF v_auth_id IS NOT NULL THEN
    -- FIRST: Update existing user with this email to use the auth ID
    -- Or insert if doesn't exist
    INSERT INTO public.users (id, email, full_name, role)
    VALUES (
      v_auth_id,
      v_auth_email,
      '',
      'student'
    )
    ON CONFLICT (email) DO UPDATE SET id = v_auth_id;
    
    -- SECOND: Update the enrollment to use this auth user
    UPDATE public.enrollments
    SET 
      user_id = v_auth_id::text,
      metadata = NULL
    WHERE id = '11e7a553-602e-4170-86b5-7d3624f09c31';
    
    RAISE NOTICE 'Linked enrollment to user: % (%)', v_auth_email, v_auth_id;
  END IF;
END $$;

-- 2. Verify the fix
SELECT 
  e.id as enrollment_id,
  e.user_id as enrollment_user_id,
  u.id as user_id,
  u.email as user_email,
  c.title as course_title
FROM public.enrollments e
LEFT JOIN public.users u ON u.id::text = e.user_id
LEFT JOIN public.courses c ON c.id = e.course_id
WHERE e.id = '11e7a553-602e-4170-86b5-7d3624f09c31';
