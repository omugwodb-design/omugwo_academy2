-- Nuclear option: Drop ALL versions of create_free_enrollment and create_enrollment
-- This queries the system catalog to find and drop all variants

-- Drop all create_free_enrollment variants
DO $$
DECLARE
  func_record RECORD;
BEGIN
  FOR func_record IN 
    SELECT proname, oidvectortypes(proargtypes) as args
    FROM pg_proc 
    WHERE proname = 'create_free_enrollment' 
    AND pronamespace = (SELECT oid FROM pg_namespace WHERE nspname = 'public')
  LOOP
    EXECUTE format('DROP FUNCTION IF EXISTS public.%s(%s) CASCADE', 
                   func_record.proname, func_record.args);
  END LOOP;
END $$;

-- Drop all create_enrollment variants
DO $$
DECLARE
  func_record RECORD;
BEGIN
  FOR func_record IN 
    SELECT proname, oidvectortypes(proargtypes) as args
    FROM pg_proc 
    WHERE proname = 'create_enrollment' 
    AND pronamespace = (SELECT oid FROM pg_namespace WHERE nspname = 'public')
  LOOP
    EXECUTE format('DROP FUNCTION IF EXISTS public.%s(%s) CASCADE', 
                   func_record.proname, func_record.args);
  END LOOP;
END $$;

-- Verify functions are gone
SELECT proname, oidvectortypes(proargtypes) as args
FROM pg_proc 
WHERE proname IN ('create_free_enrollment', 'create_enrollment')
AND pronamespace = (SELECT oid FROM pg_namespace WHERE nspname = 'public');
