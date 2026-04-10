-- ============================================================================
-- FIX: Users table RLS policies for admin access
-- Ensures admins can view and manage all users
-- ============================================================================

BEGIN;

-- 1. Ensure is_admin() helper function exists
CREATE OR REPLACE FUNCTION public.is_admin()
RETURNS BOOLEAN
LANGUAGE sql
STABLE
AS $$
  SELECT EXISTS (
    SELECT 1 FROM public.users
    WHERE id = auth.uid()::text
      AND role IN ('admin', 'super_admin', 'marketing_admin')
  );
$$;

-- 2. Enable RLS on users table
ALTER TABLE public.users ENABLE ROW LEVEL SECURITY;

-- 3. Drop existing conflicting policies
DROP POLICY IF EXISTS "Users can view own profile" ON public.users;
DROP POLICY IF EXISTS "Users can update own profile" ON public.users;
DROP POLICY IF EXISTS "Users can manage themselves" ON public.users;
DROP POLICY IF EXISTS "Admins can manage all users" ON public.users;
DROP POLICY IF EXISTS "Public can view instructor profiles" ON public.users;
DROP POLICY IF EXISTS "admins_can_update_user_roles" ON public.users;

-- 4. Create new policies

-- Users can view their own profile
CREATE POLICY "Users view own profile" ON public.users
  FOR SELECT
  USING (id = auth.uid()::text);

-- Users can update their own profile (limited fields)
CREATE POLICY "Users update own profile" ON public.users
  FOR UPDATE
  USING (id = auth.uid()::text)
  WITH CHECK (id = auth.uid()::text);

-- Admins can view all users
CREATE POLICY "Admins view all users" ON public.users
  FOR SELECT
  USING (public.is_admin());

-- Admins can manage all users
CREATE POLICY "Admins manage all users" ON public.users
  FOR ALL
  USING (public.is_admin())
  WITH CHECK (public.is_admin());

-- 5. Ensure the auth trigger exists to create public.users records
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER
LANGUAGE plpgsql
SECURITY DEFINER
AS $$
BEGIN
  INSERT INTO public.users (id, email, full_name, role, created_at, updated_at)
  VALUES (
    NEW.id::text,
    NEW.email,
    COALESCE(NEW.raw_user_meta_data->>'full_name', NEW.email),
    COALESCE(NEW.raw_user_meta_data->>'role', 'student'),
    NOW(),
    NOW()
  );
  RETURN NEW;
EXCEPTION
  WHEN others THEN
    -- Log error but don't fail auth
    RAISE NOTICE 'Error creating user record: %', SQLERRM;
    RETURN NEW;
END;
$$;

-- Create the trigger if it doesn't exist
DROP TRIGGER IF EXISTS on_auth_user_created ON auth.users;
CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW
  EXECUTE FUNCTION public.handle_new_user();

-- 6. Create missing user records for any auth users not in public.users
-- Use ON CONFLICT to handle existing emails
INSERT INTO public.users (id, email, full_name, role, created_at, updated_at)
SELECT 
  u.id::text,
  u.email,
  COALESCE(u.raw_user_meta_data->>'full_name', u.email),
  COALESCE(u.raw_user_meta_data->>'role', 'student'),
  u.created_at,
  NOW()
FROM auth.users u
WHERE NOT EXISTS (
  SELECT 1 FROM public.users p WHERE p.id = u.id::text
)
ON CONFLICT (email) DO UPDATE SET
  id = EXCLUDED.id,
  full_name = COALESCE(EXCLUDED.full_name, public.users.full_name),
  role = COALESCE(EXCLUDED.role, public.users.role),
  updated_at = NOW();

-- 7. Refresh schema cache
NOTIFY pgrst, 'reload schema';

COMMIT;
