-- Check column types for lesson_progress and user_badges
SELECT 
  column_name,
  data_type,
  udt_name,
  is_nullable
FROM information_schema.columns
WHERE table_schema = 'public' 
  AND table_name IN ('lesson_progress', 'user_badges')
  AND column_name = 'user_id';
