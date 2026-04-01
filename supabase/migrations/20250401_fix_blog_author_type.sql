-- Fix type mismatch between blog_posts.author_id and users.id
-- users.id is TEXT, but blog_posts.author_id is UUID

-- Drop the existing foreign key constraint
ALTER TABLE IF EXISTS blog_posts 
    DROP CONSTRAINT IF EXISTS blog_posts_author_id_fkey;

-- Change the column type to match users.id (TEXT)
ALTER TABLE blog_posts 
    ALTER COLUMN author_id TYPE TEXT;

-- Add the foreign key referencing users(id) with correct types
ALTER TABLE blog_posts 
    ADD CONSTRAINT blog_posts_author_id_fkey 
    FOREIGN KEY (author_id) 
    REFERENCES users(id) 
    ON DELETE SET NULL;

-- Also fix site_pages course_id cascade delete
ALTER TABLE IF EXISTS site_pages 
    DROP CONSTRAINT IF EXISTS site_pages_course_id_fkey;

ALTER TABLE site_pages 
    ADD CONSTRAINT site_pages_course_id_fkey 
    FOREIGN KEY (course_id) 
    REFERENCES courses(id) 
    ON DELETE CASCADE;

-- Fix archived_at and is_archived columns if missing
DO $$
BEGIN
    IF NOT EXISTS (
        SELECT 1 
        FROM information_schema.columns 
        WHERE table_name = 'courses' 
        AND column_name = 'archived_at'
    ) THEN
        ALTER TABLE courses ADD COLUMN archived_at TIMESTAMP WITH TIME ZONE;
    END IF;
END $$;

DO $$
BEGIN
    IF NOT EXISTS (
        SELECT 1 
        FROM information_schema.columns 
        WHERE table_name = 'courses' 
        AND column_name = 'is_archived'
    ) THEN
        ALTER TABLE courses ADD COLUMN is_archived BOOLEAN DEFAULT false;
    END IF;
END $$;
