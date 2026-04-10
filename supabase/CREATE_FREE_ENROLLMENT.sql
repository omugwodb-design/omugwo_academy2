-- Consolidate: Create Free Enrollment RPC
-- This script replaces the missing create_free_enrollment function and fixes the type cast issues.

CREATE OR REPLACE FUNCTION public.create_free_enrollment(
  _user_id TEXT,
  _course_id UUID,
  _status TEXT DEFAULT 'active',
  _user_email TEXT DEFAULT NULL,
  _user_name TEXT DEFAULT NULL
)
RETURNS JSONB
LANGUAGE plpgsql
SECURITY DEFINER
AS $$
DECLARE
  v_id UUID;
BEGIN
  -- 1. Ensure the user exists in public.users to satisfy foreign key constraints.
  -- The users table 'id' column was converted to TEXT for Clerk integration.
  INSERT INTO public.users (id, email, full_name, role)
  VALUES (_user_id, _user_email, _user_name, 'student')
  ON CONFLICT (id) DO UPDATE SET
    email = COALESCE(public.users.email, EXCLUDED.email),
    full_name = COALESCE(public.users.full_name, EXCLUDED.full_name);

  -- 2. Create the enrollment with conflict handling.
  -- The enrollments table 'user_id' column was converted to TEXT in recent migrations.
  INSERT INTO public.enrollments (
    user_id,
    course_id,
    status,
    enrolled_at
  )
  VALUES (
    _user_id,
    _course_id,
    _status,
    NOW()
  )
  ON CONFLICT (user_id, course_id) 
  DO UPDATE SET 
    status = EXCLUDED.status,
    enrolled_at = COALESCE(public.enrollments.enrolled_at, EXCLUDED.enrolled_at)
  RETURNING id INTO v_id;

  -- 3. Return the enrollment ID in the format expected by Checkout.tsx
  RETURN jsonb_build_object('id', v_id);
END;
$$;
