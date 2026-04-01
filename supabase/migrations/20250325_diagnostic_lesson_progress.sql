-- ============================================================================
-- DIAGNOSTIC: Check lesson_progress table structure
-- Run this to see what's actually in the database
-- ============================================================================

-- Check if table exists
SELECT 
    table_name,
    table_schema,
    table_type
FROM information_schema.tables 
WHERE table_name = 'lesson_progress' AND table_schema = 'public';

-- Check columns in lesson_progress table
SELECT 
    column_name,
    data_type,
    is_nullable,
    column_default
FROM information_schema.columns 
WHERE table_name = 'lesson_progress' AND table_schema = 'public'
ORDER BY ordinal_position;

-- Check constraints
SELECT 
    constraint_name,
    constraint_type,
    column_name
FROM information_schema.key_column_usage kcu
JOIN information_schema.table_constraints tc ON kcu.constraint_name = tc.constraint_name
WHERE kcu.table_name = 'lesson_progress' AND kcu.table_schema = 'public';

-- Check RLS status
SELECT 
    relname,
    relrowsecurity,
    relforcerowsecurity
FROM pg_class 
WHERE relname = 'lesson_progress';

-- Check existing policies
SELECT 
    policyname,
    permissive,
    roles,
    cmd,
    qual,
    with_check
FROM pg_policies 
WHERE tablename = 'lesson_progress';

-- Check indexes
SELECT 
    indexname,
    indexdef
FROM pg_indexes 
WHERE tablename = 'lesson_progress' AND schemaname = 'public'
ORDER BY indexname;
