-- Check the actual column types in enrollments table
SELECT 
  column_name,
  data_type,
  udt_name,
  is_nullable
FROM information_schema.columns
WHERE table_schema = 'public' 
  AND table_name = 'enrollments'
ORDER BY ordinal_position;
