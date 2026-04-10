-- Migration: Fix Auth Sync Trigger
-- Created: 2026-04-04

CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER AS $$
BEGIN
  INSERT INTO public.users (id, email, full_name, avatar_url, role, auth_id, status)
  VALUES (
    new.id, 
    new.email, 
    new.raw_user_meta_data->>'full_name', 
    new.raw_user_meta_data->>'avatar_url', 
    'student',
    new.id,
    'active'
  )
  ON CONFLICT (email) DO UPDATE SET
    auth_id = EXCLUDED.id,
    full_name = COALESCE(users.full_name, EXCLUDED.full_name),
    status = 'active';
  RETURN new;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Re-attach trigger if needed
DROP TRIGGER IF EXISTS on_auth_user_created ON auth.users;
CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE FUNCTION public.handle_new_user();
