-- ============================================================================
-- COMPREHENSIVE FIX: lesson_progress table alignment
-- Ensures lesson_progress table exists and lesson_id column is properly typed
-- ============================================================================

BEGIN;

-- First, let's see what we're working with
DO $$
DECLARE
    table_exists BOOLEAN;
    lesson_id_type TEXT;
BEGIN
    -- Check if lesson_progress table exists
    SELECT EXISTS (
        SELECT 1 FROM information_schema.tables 
        WHERE table_name = 'lesson_progress' AND table_schema = 'public'
    ) INTO table_exists;
    
    IF table_exists THEN
        -- Get the current lesson_id column type
        SELECT data_type INTO lesson_id_type
        FROM information_schema.columns 
        WHERE table_name = 'lesson_progress' AND column_name = 'lesson_id';
        
        RAISE NOTICE 'lesson_progress table exists with lesson_id type: %', lesson_id_type;
        
        -- If lesson_id doesn't exist, add it
        IF lesson_id_type IS NULL THEN
            RAISE NOTICE 'Adding lesson_id column to lesson_progress table';
            ALTER TABLE public.lesson_progress ADD COLUMN lesson_id TEXT;
        END IF;
    ELSE
        RAISE NOTICE 'Creating lesson_progress table';
        CREATE TABLE public.lesson_progress (
            id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
            user_id TEXT NOT NULL REFERENCES public.users(id) ON DELETE CASCADE,
            lesson_id TEXT NOT NULL REFERENCES public.lessons(id) ON DELETE CASCADE,
            is_completed BOOLEAN DEFAULT FALSE,
            completed_at TIMESTAMPTZ,
            watch_time_seconds INTEGER DEFAULT 0,
            created_at TIMESTAMPTZ DEFAULT NOW(),
            updated_at TIMESTAMPTZ DEFAULT NOW(),
            UNIQUE(user_id, lesson_id)
        );
    END IF;
END $$;

-- Ensure lessons table has the right ID type for the foreign key
DO $$
DECLARE
    lesson_id_type TEXT;
BEGIN
    SELECT data_type INTO lesson_id_type
    FROM information_schema.columns 
    WHERE table_name = 'lessons' AND column_name = 'id';
    
    -- If lessons.id is still UUID, we need to handle the foreign key differently
    IF lesson_id_type = 'uuid' THEN
        RAISE NOTICE 'Lessons table uses UUID, adjusting lesson_progress lesson_id to UUID';
        
        -- Try to alter lesson_progress lesson_id to UUID if it's TEXT
        IF EXISTS (
            SELECT 1 FROM information_schema.columns 
            WHERE table_name = 'lesson_progress' AND column_name = 'lesson_id' AND data_type = 'text'
        ) THEN
            -- This might fail if there's data, so we'll handle it gracefully
            BEGIN
                ALTER TABLE public.lesson_progress ALTER COLUMN lesson_id TYPE UUID USING lesson_id::UUID;
            EXCEPTION WHEN others THEN
                RAISE NOTICE 'Could not convert lesson_id to UUID, keeping as TEXT';
            END;
        END IF;
    END IF;
END $$;

-- Add missing columns if they don't exist
DO $$
BEGIN
    IF NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_name = 'lesson_progress' AND column_name = 'updated_at') THEN
        ALTER TABLE public.lesson_progress ADD COLUMN updated_at TIMESTAMPTZ DEFAULT NOW();
    END IF;
    
    IF NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_name = 'lesson_progress' AND column_name = 'watch_time_seconds') THEN
        ALTER TABLE public.lesson_progress ADD COLUMN watch_time_seconds INTEGER DEFAULT 0;
    END IF;
    
    IF NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_name = 'lesson_progress' AND column_name = 'completed_at') THEN
        ALTER TABLE public.lesson_progress ADD COLUMN completed_at TIMESTAMPTZ;
    END IF;
END $$;

-- Create indexes if they don't exist
CREATE INDEX IF NOT EXISTS idx_lesson_progress_user ON public.lesson_progress(user_id);
CREATE INDEX IF NOT EXISTS idx_lesson_progress_lesson ON public.lesson_progress(lesson_id);

-- Enable RLS
ALTER TABLE public.lesson_progress ENABLE ROW LEVEL SECURITY;

-- Create or replace policies (handle gracefully)
DO $$
BEGIN
    -- Drop policies if they exist
    DROP POLICY IF EXISTS "Users can insert own progress" ON public.lesson_progress;
    DROP POLICY IF EXISTS "Users can view own progress" ON public.lesson_progress;
    DROP POLICY IF EXISTS "Users can update own progress" ON public.lesson_progress;
    
    -- Create new policies
    CREATE POLICY "Users can insert own progress" ON public.lesson_progress
        FOR INSERT WITH CHECK (auth.uid()::text = user_id);
    
    CREATE POLICY "Users can view own progress" ON public.lesson_progress
        FOR SELECT USING (auth.uid()::text = user_id);
    
    CREATE POLICY "Users can update own progress" ON public.lesson_progress
        FOR UPDATE USING (auth.uid()::text = user_id);
EXCEPTION WHEN others THEN
    RAISE NOTICE 'Policy creation failed, continuing...';
END $$;

-- Grant permissions
GRANT ALL ON public.lesson_progress TO authenticated;
GRANT SELECT ON public.lesson_progress TO anon;

-- Create a simple function to test the table
CREATE OR REPLACE FUNCTION test_lesson_progress_table()
RETURNS TEXT AS $$
DECLARE
    column_count INTEGER;
BEGIN
    SELECT COUNT(*) INTO column_count
    FROM information_schema.columns 
    WHERE table_name = 'lesson_progress' AND table_schema = 'public';
    
    RETURN format('lesson_progress table has %s columns', column_count);
END;
$$ LANGUAGE plpgsql;

COMMIT;
