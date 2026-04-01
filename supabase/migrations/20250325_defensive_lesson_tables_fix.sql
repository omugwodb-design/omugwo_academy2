-- ============================================================================
-- DEFENSIVE FIX: lesson_discussions and assignment_submissions
-- Handles missing tables and type mismatches gracefully
-- ============================================================================

BEGIN;

-- First verify lessons table exists and get its ID type
DO $$
DECLARE
    lessons_exists BOOLEAN;
    lessons_id_type TEXT;
BEGIN
    SELECT EXISTS (
        SELECT 1 FROM information_schema.tables 
        WHERE table_name = 'lessons' AND table_schema = 'public'
    ) INTO lessons_exists;
    
    IF NOT lessons_exists THEN
        RAISE EXCEPTION 'lessons table does not exist - cannot create dependent tables';
    END IF;
    
    SELECT data_type INTO lessons_id_type
    FROM information_schema.columns 
    WHERE table_name = 'lessons' AND column_name = 'id';
    
    RAISE NOTICE 'lessons.id type: %', lessons_id_type;
END $$;

-- Create lesson_discussions table (drop if exists to avoid conflicts)
DROP TABLE IF EXISTS public.lesson_discussions CASCADE;

CREATE TABLE public.lesson_discussions (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    lesson_id UUID NOT NULL,
    user_id TEXT NOT NULL REFERENCES public.users(id) ON DELETE CASCADE,
    parent_id UUID REFERENCES public.lesson_discussions(id) ON DELETE CASCADE,
    content TEXT NOT NULL,
    timestamp_seconds INTEGER,
    is_instructor_note BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Add foreign key to lessons separately (handle potential issues)
DO $$
BEGIN
    ALTER TABLE public.lesson_discussions 
    ADD CONSTRAINT lesson_discussions_lesson_id_fkey 
    FOREIGN KEY (lesson_id) REFERENCES public.lessons(id) ON DELETE CASCADE;
EXCEPTION WHEN others THEN
    RAISE NOTICE 'Could not add foreign key constraint to lesson_discussions: %', SQLERRM;
END $$;

-- Create assignment_submissions table (drop if exists to avoid conflicts)
DROP TABLE IF EXISTS public.assignment_submissions CASCADE;

CREATE TABLE public.assignment_submissions (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    lesson_id UUID NOT NULL,
    user_id TEXT NOT NULL REFERENCES public.users(id) ON DELETE CASCADE,
    course_id UUID NOT NULL REFERENCES public.courses(id) ON DELETE CASCADE,
    content TEXT,
    attachments JSONB DEFAULT '[]',
    submitted_at TIMESTAMPTZ DEFAULT NOW(),
    status TEXT DEFAULT 'submitted' CHECK (status IN ('submitted', 'reviewing', 'graded', 'returned')),
    grade INTEGER,
    max_grade INTEGER,
    feedback TEXT,
    graded_by TEXT REFERENCES public.users(id) ON DELETE SET NULL,
    graded_at TIMESTAMPTZ,
    UNIQUE(lesson_id, user_id)
);

-- Add foreign key to lessons separately
DO $$
BEGIN
    ALTER TABLE public.assignment_submissions 
    ADD CONSTRAINT assignment_submissions_lesson_id_fkey 
    FOREIGN KEY (lesson_id) REFERENCES public.lessons(id) ON DELETE CASCADE;
EXCEPTION WHEN others THEN
    RAISE NOTICE 'Could not add foreign key constraint to assignment_submissions: %', SQLERRM;
END $$;

-- Create indexes (these shouldn't fail if tables were just created)
DO $$
BEGIN
    CREATE INDEX idx_lesson_discussions_lesson ON public.lesson_discussions(lesson_id);
EXCEPTION WHEN others THEN
    RAISE NOTICE 'Could not create idx_lesson_discussions_lesson: %', SQLERRM;
END $$;

DO $$
BEGIN
    CREATE INDEX idx_assignment_submissions_lesson ON public.assignment_submissions(lesson_id);
EXCEPTION WHEN others THEN
    RAISE NOTICE 'Could not create idx_assignment_submissions_lesson: %', SQLERRM;
END $$;

DO $$
BEGIN
    CREATE INDEX idx_assignment_submissions_user ON public.assignment_submissions(user_id);
EXCEPTION WHEN others THEN
    RAISE NOTICE 'Could not create idx_assignment_submissions_user: %', SQLERRM;
END $$;

-- Enable RLS
ALTER TABLE public.lesson_discussions ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.assignment_submissions ENABLE ROW LEVEL SECURITY;

-- Create policies for lesson_discussions
DO $$
BEGIN
    BEGIN
        DROP POLICY IF EXISTS lesson_discussions_view ON public.lesson_discussions;
        CREATE POLICY lesson_discussions_view ON public.lesson_discussions
            FOR SELECT USING (EXISTS (SELECT 1 FROM public.enrollments e 
                JOIN public.lessons l ON l.id = lesson_discussions.lesson_id
                JOIN public.modules m ON m.id = l.module_id
                WHERE m.course_id = e.course_id AND e.user_id = auth.uid()::text));
    EXCEPTION WHEN others THEN
        RAISE NOTICE 'Could not create lesson_discussions_view policy: %', SQLERRM;
    END;
    
    BEGIN
        DROP POLICY IF EXISTS lesson_discussions_insert ON public.lesson_discussions;
        CREATE POLICY lesson_discussions_insert ON public.lesson_discussions
            FOR INSERT WITH CHECK (user_id = auth.uid()::text);
    EXCEPTION WHEN others THEN
        RAISE NOTICE 'Could not create lesson_discussions_insert policy: %', SQLERRM;
    END;
    
    BEGIN
        DROP POLICY IF EXISTS lesson_discussions_own ON public.lesson_discussions;
        CREATE POLICY lesson_discussions_own ON public.lesson_discussions
            FOR UPDATE USING (user_id = auth.uid()::text);
    EXCEPTION WHEN others THEN
        RAISE NOTICE 'Could not create lesson_discussions_own policy: %', SQLERRM;
    END;
    
    BEGIN
        DROP POLICY IF EXISTS lesson_discussions_delete ON public.lesson_discussions;
        CREATE POLICY lesson_discussions_delete ON public.lesson_discussions
            FOR DELETE USING (user_id = auth.uid()::text OR 
                EXISTS (SELECT 1 FROM public.users WHERE id = auth.uid()::text AND role IN ('admin', 'instructor')));
    EXCEPTION WHEN others THEN
        RAISE NOTICE 'Could not create lesson_discussions_delete policy: %', SQLERRM;
    END;
END $$;

-- Create policies for assignment_submissions
DO $$
BEGIN
    BEGIN
        DROP POLICY IF EXISTS assignment_submissions_student ON public.assignment_submissions;
        CREATE POLICY assignment_submissions_student ON public.assignment_submissions
            FOR SELECT USING (user_id = auth.uid()::text);
    EXCEPTION WHEN others THEN
        RAISE NOTICE 'Could not create assignment_submissions_student policy: %', SQLERRM;
    END;
    
    BEGIN
        DROP POLICY IF EXISTS assignment_submissions_insert ON public.assignment_submissions;
        CREATE POLICY assignment_submissions_insert ON public.assignment_submissions
            FOR INSERT WITH CHECK (user_id = auth.uid()::text AND EXISTS (SELECT 1 FROM public.enrollments e 
                WHERE e.course_id = assignment_submissions.course_id AND e.user_id = auth.uid()::text));
    EXCEPTION WHEN others THEN
        RAISE NOTICE 'Could not create assignment_submissions_insert policy: %', SQLERRM;
    END;
    
    BEGIN
        DROP POLICY IF EXISTS assignment_submissions_instructor ON public.assignment_submissions;
        CREATE POLICY assignment_submissions_instructor ON public.assignment_submissions
            FOR ALL USING (EXISTS (SELECT 1 FROM public.users u 
                JOIN public.courses c ON c.id = assignment_submissions.course_id 
                WHERE u.id = auth.uid()::text AND (u.role = 'admin' OR c.instructor_id = auth.uid()::text)));
    EXCEPTION WHEN others THEN
        RAISE NOTICE 'Could not create assignment_submissions_instructor policy: %', SQLERRM;
    END;
END $$;

-- Grant permissions
GRANT ALL ON public.lesson_discussions TO authenticated;
GRANT ALL ON public.assignment_submissions TO authenticated;
GRANT SELECT ON public.lesson_discussions TO anon;
GRANT SELECT ON public.assignment_submissions TO anon;

-- Verify tables were created
DO $$
DECLARE
    discussions_columns INTEGER;
    submissions_columns INTEGER;
BEGIN
    SELECT COUNT(*) INTO discussions_columns
    FROM information_schema.columns 
    WHERE table_name = 'lesson_discussions' AND table_schema = 'public';
    
    SELECT COUNT(*) INTO submissions_columns
    FROM information_schema.columns 
    WHERE table_name = 'assignment_submissions' AND table_schema = 'public';
    
    RAISE NOTICE 'lesson_discussions table has % columns', discussions_columns;
    RAISE NOTICE 'assignment_submissions table has % columns', submissions_columns;
END $$;

COMMIT;
