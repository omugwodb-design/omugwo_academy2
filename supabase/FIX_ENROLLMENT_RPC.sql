-- Updated Fix for Enrollment RPC with Clerk ID Support (TEXT)
-- Based on migration 20260226201500_model_a_clerk_text_user_ids.sql,
-- user_id in enrollments table was converted to TEXT.

CREATE OR REPLACE FUNCTION public.create_enrollment(
  p_user_id TEXT,
  p_course_id UUID,
  p_status TEXT DEFAULT 'active',
  p_enrolled_at TIMESTAMPTZ DEFAULT NOW()
)
RETURNS TABLE (
  id UUID,
  user_id TEXT,
  course_id UUID,
  status TEXT,
  progress DECIMAL(5,2),
  enrolled_at TIMESTAMPTZ,
  completed_at TIMESTAMPTZ,
  expires_at TIMESTAMPTZ
)
LANGUAGE plpgsql
SECURITY DEFINER
AS $$
BEGIN
  RETURN QUERY
  INSERT INTO public.enrollments (
    user_id,
    course_id,
    status,
    enrolled_at
  )
  VALUES (
    p_user_id,
    p_course_id,
    p_status,
    p_enrolled_at
  )
  ON CONFLICT (user_id, course_id) 
  DO UPDATE SET 
    status = EXCLUDED.status,
    enrolled_at = COALESCE(enrollments.enrolled_at, EXCLUDED.enrolled_at)
  RETURNING 
    enrollments.id,
    enrollments.user_id,
    enrollments.course_id,
    enrollments.status,
    enrollments.progress,
    enrollments.enrolled_at,
    enrollments.completed_at,
    enrollments.expires_at;
END;
$$;
