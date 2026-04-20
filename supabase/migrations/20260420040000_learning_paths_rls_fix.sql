-- Migration: Learning Paths Scalability Fixes
-- This migration ensures correct RLS and relationships for the learning path module.

-- 1. FIX RLS FOR learning_path_courses (Junction Table)
DROP POLICY IF EXISTS "Allow public read access to learning_path_courses" ON public.learning_path_courses;
DROP POLICY IF EXISTS "Allow admin full access to learning_path_courses" ON public.learning_path_courses;

CREATE POLICY "Allow public read access to learning_path_courses"
    ON public.learning_path_courses FOR SELECT
    TO anon, authenticated
    USING (true);

CREATE POLICY "Admins can manage learning_path_courses"
    ON public.learning_path_courses FOR ALL
    TO authenticated
    USING (
        (auth.jwt() ->> 'role') IN ('admin', 'super_admin', 'marketing_admin', 'instructor')
    )
    WITH CHECK (
        (auth.jwt() ->> 'role') IN ('admin', 'super_admin', 'marketing_admin', 'instructor')
    );

-- 2. ENSURE learning_paths HAS Correct Admin Policies
DROP POLICY IF EXISTS "Allow admin full access to learning_paths" ON public.learning_paths;
CREATE POLICY "Admins can manage learning_paths"
    ON public.learning_paths FOR ALL
    TO authenticated
    USING (
        (auth.jwt() ->> 'role') IN ('admin', 'super_admin', 'marketing_admin', 'instructor')
    )
    WITH CHECK (
        (auth.jwt() ->> 'role') IN ('admin', 'super_admin', 'marketing_admin', 'instructor')
    );

-- 3. ENSURE learning_paths are viewable by public
DROP POLICY IF EXISTS "Allow public read access to learning_paths" ON public.learning_paths;
CREATE POLICY "Public can view active learning paths"
    ON public.learning_paths FOR SELECT
    TO anon, authenticated
    USING (is_active = true);
