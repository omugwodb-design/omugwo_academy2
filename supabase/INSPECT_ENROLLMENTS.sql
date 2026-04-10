-- INSPECT_ENROLLMENTS.sql
-- Check current schema and constraints for the enrollments table.

SELECT
    conname as constraint_name,
    contype as type,
    pg_get_constraintdef(oid) as definition
FROM
    pg_constraint
WHERE
    conrelid = 'enrollments'::regclass;

-- Also check column types
SELECT
    column_name,
    data_type,
    character_maximum_length,
    is_nullable
FROM
    information_schema.columns
WHERE
    table_name = 'enrollments';
