-- FIX: PGRST203 - Drop ALL overloads of create_free_enrollment, then recreate cleanly.
-- Run this in your Supabase SQL editor.

-- Step 1: Drop every overload of create_free_enrollment that may exist.
DO $$
DECLARE
  r RECORD;
BEGIN
  FOR r IN
    SELECT oid::regprocedure AS sig
    FROM pg_proc
    WHERE proname = 'create_free_enrollment'
      AND pronamespace = 'public'::regnamespace
  LOOP
    EXECUTE format('DROP FUNCTION IF EXISTS %s CASCADE', r.sig);
  END LOOP;
END $$;

-- Step 2: Also drop any legacy overload of create_enrollment that may conflict.
DO $$
DECLARE
  r RECORD;
BEGIN
  FOR r IN
    SELECT oid::regprocedure AS sig
    FROM pg_proc
    WHERE proname = 'create_enrollment'
      AND pronamespace = 'public'::regnamespace
  LOOP
    EXECUTE format('DROP FUNCTION IF EXISTS %s CASCADE', r.sig);
  END LOOP;
END $$;

-- Step 3: Create the single canonical version of create_free_enrollment.
CREATE FUNCTION public.create_free_enrollment(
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
  v_id UUID;
BEGIN
  -- Upsert the user row (Clerk IDs are TEXT, not UUID)
  INSERT INTO public.users (id, email, full_name, role)
  VALUES (_user_id, _user_email, _user_name, 'student')
  ON CONFLICT (id) DO UPDATE SET
    email     = COALESCE(public.users.email,     EXCLUDED.email),
    full_name = COALESCE(public.users.full_name, EXCLUDED.full_name);

  -- Upsert the enrollment
  INSERT INTO public.enrollments (user_id, course_id, status, enrolled_at)
  VALUES (_user_id, _course_id, _status, NOW())
  ON CONFLICT (user_id, course_id) DO UPDATE SET
    status      = EXCLUDED.status,
    enrolled_at = COALESCE(public.enrollments.enrolled_at, EXCLUDED.enrolled_at)
  RETURNING id INTO v_id;

  RETURN jsonb_build_object('id', v_id);
END;
$$;

-- Step 4: Reload PostgREST schema cache so the new function is discovered immediately.
NOTIFY pgrst, 'reload schema';
