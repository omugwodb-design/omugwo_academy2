-- Check actual columns in quiz_responses and courses tables
SELECT 
  table_name,
  column_name,
  data_type
FROM information_schema.columns
WHERE table_schema = 'public' 
  AND table_name IN ('quiz_responses', 'courses')
ORDER BY table_name, ordinal_position;
