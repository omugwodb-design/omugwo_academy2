-- Function to complete guest account setup
-- This runs as SECURITY DEFINER so it can modify user records without auth context

CREATE OR REPLACE FUNCTION public.complete_guest_account(
  _email TEXT,
  _password TEXT,
  _name TEXT,
  _enrollment_id TEXT
)
RETURNS JSON
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
  v_auth_user UUID;
  v_old_user_id UUID;
  v_course_id UUID;
BEGIN
  -- Get the old placeholder user ID and enrollment info
  SELECT id INTO v_old_user_id FROM public.users WHERE email = _email;
  
  IF v_old_user_id IS NULL THEN
    RETURN json_build_object('success', false, 'error', 'No guest user found with this email');
  END IF;
  
  -- Get the course_id from enrollment
  SELECT course_id INTO v_course_id FROM public.enrollments WHERE id = _enrollment_id::UUID;
  
  -- Delete the placeholder user (this will cascade to enrollment if configured)
  -- First update the enrollment to point to a temporary value, then we'll update it after auth user is created
  DELETE FROM public.users WHERE id = v_old_user_id;
  
  -- Create the auth user using Supabase auth
  -- Note: This requires the supabase_auth_admin role or we use the auth schema
  -- We'll return the info needed for the frontend to call signUp
  
  RETURN json_build_object(
    'success', true,
    'old_user_deleted', true,
    'course_id', v_course_id::TEXT,
    'message', 'Placeholder user deleted. Proceed with signUp.'
  );
END;
$$;

-- Grant execute permission to anon and authenticated users
GRANT EXECUTE ON FUNCTION public.complete_guest_account(TEXT, TEXT, TEXT, TEXT) TO anon;
GRANT EXECUTE ON FUNCTION public.complete_guest_account(TEXT, TEXT, TEXT, TEXT) TO authenticated;
