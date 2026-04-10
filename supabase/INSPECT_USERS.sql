-- INSPECT_USERS.sql
-- Check current schema for the users table.

-- Check column types and constraints
SELECT
    column_name,
    data_type,
    is_nullable,
    column_default
FROM
    information_schema.columns
WHERE
    table_name = 'users';

-- Check for any unique constraints on email or id
SELECT
    conname as constraint_name,
    contype as type,
    pg_get_constraintdef(oid) as definition
FROM
    pg_constraint
WHERE
    conrelid = 'users'::regclass;
