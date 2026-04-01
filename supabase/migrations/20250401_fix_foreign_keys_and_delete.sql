-- Fix foreign key constraints for course deletion and blog posts

-- ============================================
-- FIX 1: Add ON DELETE CASCADE to site_pages course_id foreign key
-- This allows courses to be deleted even if they have sales pages
-- ============================================

-- First, drop the existing foreign key constraint if it exists
ALTER TABLE IF EXISTS site_pages 
    DROP CONSTRAINT IF EXISTS site_pages_course_id_fkey;

-- Add the foreign key back with ON DELETE CASCADE
ALTER TABLE site_pages 
    ADD CONSTRAINT site_pages_course_id_fkey 
    FOREIGN KEY (course_id) 
    REFERENCES courses(id) 
    ON DELETE CASCADE;

-- ============================================
-- FIX 2: Fix blog_posts author_id foreign key to use public.users
-- The blog_posts table likely references auth.users, but we need public.users
-- ============================================

-- Drop and recreate the blog_posts author_id foreign key to reference public.users
ALTER TABLE IF EXISTS blog_posts 
    DROP CONSTRAINT IF EXISTS blog_posts_author_id_fkey;

-- Add the foreign key referencing public.users (not auth.users)
ALTER TABLE blog_posts 
    ADD CONSTRAINT blog_posts_author_id_fkey 
    FOREIGN KEY (author_id) 
    REFERENCES users(id) 
    ON DELETE SET NULL;

-- ============================================
-- FIX 3: Also fix archived_at column if missing from courses
-- ============================================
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

-- ============================================
-- FIX 4: Create function for safe course deletion
-- ============================================
CREATE OR REPLACE FUNCTION delete_course_with_dependencies(course_id UUID)
RETURNS JSONB AS $$
DECLARE
    deleted_pages INTEGER := 0;
BEGIN
    -- First delete related site_pages (sales pages)
    DELETE FROM site_pages WHERE course_id = $1;
    GET DIAGNOSTICS deleted_pages = ROW_COUNT;
    
    -- Then delete the course
    DELETE FROM courses WHERE id = $1;
    
    RETURN jsonb_build_object(
        'success', true,
        'message', 'Course deleted successfully',
        'deleted_pages', deleted_pages
    );
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- ============================================
-- FIX 5: Add RPC function for archiving courses
-- ============================================
CREATE OR REPLACE FUNCTION archive_course_rpc(course_id UUID)
RETURNS JSONB AS $$
BEGIN
    UPDATE courses 
    SET 
        is_published = false,
        is_archived = true,
        archived_at = NOW()
    WHERE id = course_id;

    RETURN jsonb_build_object(
        'success', true, 
        'message', 'Course archived successfully'
    );
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;
