-- Fix: Allow guest enrollments without user_id
-- This enables guest checkout flow where user is created after enrollment

-- 1. Add metadata column if it doesn't exist
ALTER TABLE public.enrollments ADD COLUMN IF NOT EXISTS metadata JSONB;

-- 2. Make user_id nullable (allows guest enrollments)
ALTER TABLE public.enrollments ALTER COLUMN user_id DROP NOT NULL;

-- 3. Add a check constraint to ensure either user_id or metadata with guest_email exists
ALTER TABLE public.enrollments DROP CONSTRAINT IF EXISTS valid_enrollment_user_or_guest;
ALTER TABLE public.enrollments ADD CONSTRAINT valid_enrollment_user_or_guest
  CHECK (
    user_id IS NOT NULL 
    OR (metadata ? 'guest_email' AND metadata ? 'guest_name')
  );

-- 4. Create index on metadata for guest lookups (use btree for text)
CREATE INDEX IF NOT EXISTS idx_enrollments_guest_email ON public.enrollments 
  ((metadata->>'guest_email'));

-- 5. Update the handle_new_user trigger to link guest enrollments
-- This trigger runs AFTER a new auth user is created
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER AS $$
DECLARE
  v_existing_user_id UUID;
BEGIN
  -- Check if user with this email already exists
  SELECT id INTO v_existing_user_id FROM public.users WHERE email = new.email;
  
  IF v_existing_user_id IS NOT NULL THEN
    -- User exists (from guest checkout or other source), update status
    UPDATE public.users 
    SET status = 'active'
    WHERE id = v_existing_user_id;
  ELSE
    -- New user, insert record
    INSERT INTO public.users (id, email, full_name, role, status)
    VALUES (
      new.id, 
      new.email, 
      COALESCE(new.raw_user_meta_data->>'full_name', new.raw_user_meta_data->>'name', ''),
      COALESCE(new.raw_user_meta_data->>'role', 'student'),
      'active'
    );
  END IF;
  
  -- Link any guest enrollments with matching email to this user
  UPDATE public.enrollments
  SET 
    user_id = COALESCE(v_existing_user_id, new.id),
    metadata = NULL
  WHERE metadata->>'guest_email' = new.email
    AND user_id IS NULL;
  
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

-- Re-attach trigger
DROP TRIGGER IF EXISTS on_auth_user_created ON auth.users;
CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE FUNCTION public.handle_new_user();
