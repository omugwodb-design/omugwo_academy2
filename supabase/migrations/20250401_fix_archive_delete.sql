-- Fix for archive/delete functionality
-- Add archived_at column to courses table if it doesn't exist
 
-- Check and add archived_at column to courses table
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
 
-- Check and add archived_at column to modules table (if archiving modules)
DO $$
BEGIN
    IF NOT EXISTS (
        SELECT 1 
        FROM information_schema.columns 
        WHERE table_name = 'modules' 
        AND column_name = 'archived_at'
    ) THEN
        ALTER TABLE modules ADD COLUMN archived_at TIMESTAMP WITH TIME ZONE;
    END IF;
END $$;
 
-- Check and add archived_at column to lessons table (if archiving lessons)
DO $$
BEGIN
    IF NOT EXISTS (
        SELECT 1 
        FROM information_schema.columns 
        WHERE table_name = 'lessons' 
        AND column_name = 'archived_at'
    ) THEN
        ALTER TABLE lessons ADD COLUMN archived_at TIMESTAMP WITH TIME ZONE;
    END IF;
END $$;
 
-- Also ensure is_archived column exists for backwards compatibility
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
 
-- Update archive policy to handle both old and new archive fields
CREATE OR REPLACE FUNCTION archive_course(course_id UUID)
RETURNS JSONB AS $$
DECLARE
    result JSONB;
BEGIN
    -- Check if course exists
    IF NOT EXISTS (SELECT 1 FROM courses WHERE id = course_id) THEN
        RETURN jsonb_build_object('success', false, 'message', 'Course not found');
    END IF;
 
    -- Archive the course (unpublish and mark as archived)
    UPDATE courses 
    SET 
        is_published = false,
        is_archived = true,
        archived_at = NOW(),
        status = 'archived'
    WHERE id = course_id;
 
    RETURN jsonb_build_object(
        'success', true, 
        'message', 'Course archived successfully',
        'course_id', course_id
    );
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;
 
-- Function to restore archived course
CREATE OR REPLACE FUNCTION restore_course(course_id UUID)
RETURNS JSONB AS $$
BEGIN
    UPDATE courses 
    SET 
        is_archived = false,
        archived_at = NULL,
        status = 'draft'
    WHERE id = course_id;
 
    RETURN jsonb_build_object(
        'success', true, 
        'message', 'Course restored successfully'
    );
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;
 