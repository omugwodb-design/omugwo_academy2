-- Fix for Enrollment UUID Type Mismatch Error
-- Drop ALL variants of create_free_enrollment function (using CASCADE to handle dependencies)
DROP FUNCTION IF EXISTS public.create_free_enrollment(TEXT, TEXT, TEXT) CASCADE;
DROP FUNCTION IF EXISTS public.create_free_enrollment(TEXT, TEXT, TEXT, TEXT, TEXT) CASCADE;
DROP FUNCTION IF EXISTS public.create_enrollment(TEXT, TEXT, TEXT, TIMESTAMP WITH TIME ZONE) CASCADE;
DROP FUNCTION IF EXISTS public.create_enrollment(TEXT, TEXT, TEXT) CASCADE;

-- Create a function to handle enrollment with proper UUID casting
-- For guest users, we DON'T create a user record (it violates FK constraint to auth.users)
-- Instead, we store guest info in enrollment metadata and create the user on account completion
CREATE OR REPLACE FUNCTION public.create_free_enrollment(
  _user_id TEXT,
  _course_id TEXT,
  _status TEXT DEFAULT 'active',
  _user_email TEXT DEFAULT NULL,
  _user_name TEXT DEFAULT NULL
)
RETURNS JSON
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
  v_user_exists BOOLEAN;
  v_uuid UUID;
  v_enrollment_id UUID;
  v_is_guest BOOLEAN := FALSE;
BEGIN
  -- Convert text to UUID
  v_uuid := _user_id::UUID;
  
  -- Check if user exists in users table
  SELECT EXISTS(SELECT 1 FROM public.users WHERE id = v_uuid) INTO v_user_exists;
  
  -- If user doesn't exist, this is a guest checkout
  IF NOT v_user_exists THEN
    v_is_guest := TRUE;
    
    -- Create a lead record for follow-up (ignore if email is null)
    IF _user_email IS NOT NULL THEN
      INSERT INTO public.leads (email, full_name, source, status, created_at)
      VALUES (
        _user_email,
        _user_name,
        'guest_checkout',
        'new',
        NOW()
      )
      ON CONFLICT (email) DO UPDATE SET
        source = 'guest_checkout',
        updated_at = NOW();
    END IF;
    
    -- Create enrollment with guest metadata (no user_id yet)
    INSERT INTO public.enrollments (
      course_id,
      status,
      enrolled_at,
      metadata
    )
    VALUES (
      _course_id::uuid,
      _status,
      NOW(),
      jsonb_build_object(
        'guest_email', _user_email,
        'guest_name', _user_name,
        'is_guest', true
      )
    )
    RETURNING id INTO v_enrollment_id;
  ELSE
    -- User exists, create normal enrollment
    INSERT INTO public.enrollments (
      user_id,
      course_id,
      status,
      enrolled_at
    )
    VALUES (
      v_uuid,
      _course_id::uuid,
      _status,
      NOW()
    )
    RETURNING id INTO v_enrollment_id;
  END IF;
  
  -- Return enrollment info with guest flag
  RETURN json_build_object(
    'enrollment_id', v_enrollment_id::text,
    'user_id', v_uuid::text,
    'is_guest', v_is_guest,
    'email', _user_email
  );
END;
$$;
