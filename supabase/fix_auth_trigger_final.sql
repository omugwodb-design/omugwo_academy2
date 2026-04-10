-- Final fix for auth trigger and guest checkout
-- Run this to fix the "Database error saving new user" issue

-- 1. First, check and fix the users table constraints
-- The FK constraint to auth.users prevents updating user IDs
ALTER TABLE public.users DROP CONSTRAINT IF EXISTS users_id_fkey;

-- 2. Add a unique constraint on email if not exists (for ON CONFLICT)
DO $$ 
BEGIN
  IF NOT EXISTS (SELECT 1 FROM pg_constraint WHERE conname = 'users_email_unique' AND conrelid = 'public.users'::regclass) THEN
    -- Check if unique index exists
    IF NOT EXISTS (SELECT 1 FROM pg_indexes WHERE indexname = 'users_email_key' AND tablename = 'users') THEN
      -- Create unique index on email
      CREATE UNIQUE INDEX IF NOT EXISTS users_email_key ON public.users(email);
    END IF;
  END IF;
END $$;

-- 3. Create a robust handle_new_user trigger
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER AS $$
DECLARE
  v_existing_user RECORD;
BEGIN
  -- Check if user with this email already exists
  SELECT * INTO v_existing_user FROM public.users WHERE email = new.email LIMIT 1;
  
  IF v_existing_user IS NOT NULL THEN
    -- User exists (from guest checkout or previous attempt)
    -- Update the existing user record with the new auth ID
    UPDATE public.users 
    SET 
      id = new.id,  -- Update to the new auth user ID
      status = 'active'
    WHERE email = new.email;
    
    -- Link any guest enrollments to this user
    UPDATE public.enrollments
    SET 
      user_id = new.id,
      metadata = NULL
    WHERE metadata->>'guest_email' = new.email
      AND user_id IS NULL;
  ELSE
    -- New user, create record
    INSERT INTO public.users (id, email, full_name, role, status)
    VALUES (
      new.id, 
      new.email, 
      COALESCE(new.raw_user_meta_data->>'full_name', new.raw_user_meta_data->>'name', ''),
      COALESCE(new.raw_user_meta_data->>'role', 'student'),
      'active'
    );
  END IF;
  
  -- Update lead status to converted
  UPDATE public.leads
  SET status = 'converted', updated_at = NOW()
  WHERE email = new.email AND status != 'converted';
  
  RETURN new;
EXCEPTION
  WHEN OTHERS THEN
    -- Log error but don't fail the auth signup
    RAISE WARNING 'Error in handle_new_user trigger: %', SQLERRM;
    RETURN new;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- 4. Re-attach trigger
DROP TRIGGER IF EXISTS on_auth_user_created ON auth.users;
CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE FUNCTION public.handle_new_user();

-- 5. Re-add the FK constraint (optional - for data integrity)
-- Uncomment if you want to enforce the FK relationship
-- ALTER TABLE public.users ADD CONSTRAINT users_id_fkey 
--   FOREIGN KEY (id) REFERENCES auth.users(id) ON DELETE CASCADE;
