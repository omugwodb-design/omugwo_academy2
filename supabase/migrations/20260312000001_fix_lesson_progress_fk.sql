-- Fix foreign key constraint violation for lesson_progress
-- This migration ensures users exist before lesson progress can be created

-- Create a function to handle user creation if needed
CREATE OR REPLACE FUNCTION ensure_user_exists()
RETURNS TRIGGER AS $$
BEGIN
  -- This trigger will be called when lesson_progress is inserted
  -- If the user doesn't exist, we'll create a basic user record
  INSERT INTO public.users (id, email, created_at, updated_at)
  VALUES (
    NEW.user_id,
    COALESCE((SELECT email FROM auth.users WHERE id = NEW.user_id), 'unknown@example.com'),
    NOW(),
    NOW()
  )
  ON CONFLICT (id) DO NOTHING;
  
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Drop existing trigger if it exists
DROP TRIGGER IF EXISTS ensure_user_exists_trigger ON public.lesson_progress;

-- Create trigger to ensure user exists before lesson progress insertion
CREATE TRIGGER ensure_user_exists_trigger
  BEFORE INSERT ON public.lesson_progress
  FOR EACH ROW
  EXECUTE FUNCTION ensure_user_exists();

-- Also add a more permissive policy for lesson_progress that handles user creation
DROP POLICY IF EXISTS "Users can insert own progress" ON public.lesson_progress;
DROP POLICY IF EXISTS "Users can view own progress" ON public.lesson_progress;
DROP POLICY IF EXISTS "Users can update own progress" ON public.lesson_progress;

-- Create comprehensive policies for lesson_progress with user handling
CREATE POLICY "Users can insert own progress" ON public.lesson_progress
    FOR INSERT WITH CHECK (
      auth.uid()::text = user_id::text
    );

CREATE POLICY "Users can view own progress" ON public.lesson_progress
    FOR SELECT USING (auth.uid()::text = user_id::text);

CREATE POLICY "Users can update own progress" ON public.lesson_progress
    FOR UPDATE USING (auth.uid()::text = user_id::text);

-- Grant necessary permissions
GRANT ALL ON public.lesson_progress TO authenticated;
GRANT SELECT ON public.lesson_progress TO anon;
