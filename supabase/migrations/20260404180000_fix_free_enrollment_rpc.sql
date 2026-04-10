-- Migration: Fix Free Enrollment RPC
-- Created: 2026-04-04

DO $$
DECLARE
  r RECORD;
BEGIN
  FOR r IN SELECT oid::regprocedure AS sig FROM pg_proc 
           WHERE proname = 'create_free_enrollment' AND pronamespace = 'public'::regnamespace
  LOOP EXECUTE format('DROP FUNCTION IF EXISTS %s CASCADE', r.sig); END LOOP;
END $$;

CREATE OR REPLACE FUNCTION public.create_free_enrollment(
  _user_id    TEXT,
  _course_id  UUID,
  _status     TEXT    DEFAULT 'active',
  _user_email TEXT    DEFAULT NULL,
  _user_name  TEXT    DEFAULT NULL
)
RETURNS JSONB
LANGUAGE plpgsql
SECURITY DEFINER
AS $$
DECLARE
  v_enrollment_id UUID;
  v_is_guest      BOOLEAN;
BEGIN
  v_is_guest := NOT EXISTS (SELECT 1 FROM public.users WHERE id = _user_id);

  INSERT INTO public.users (id, email, full_name, role)
  VALUES (_user_id, _user_email, _user_name, 'student')
  ON CONFLICT (id) DO UPDATE SET
    email     = COALESCE(public.users.email,     EXCLUDED.email),
    full_name = COALESCE(public.users.full_name, EXCLUDED.full_name);

  INSERT INTO public.enrollments (user_id, course_id, status, enrolled_at)
  VALUES (_user_id, _course_id, _status, NOW())
  ON CONFLICT (user_id, course_id) DO UPDATE SET
    status      = EXCLUDED.status,
    enrolled_at = COALESCE(public.enrollments.enrolled_at, EXCLUDED.enrolled_at)
  RETURNING id INTO v_enrollment_id;

  RETURN jsonb_build_object(
    'enrollment_id', v_enrollment_id,
    'user_id',       _user_id,
    'is_guest',      v_is_guest,
    'email',         _user_email
  );
END;
$$;
