-- Migration: Fix Blog and Site RLS Policies
-- Date: 2026-04-20
-- Description: Standardizes RLS policies for blog_posts and site_pages to ensure admins can manage content reliably.

DO $$
BEGIN
    -- 1. Fix blog_posts policies
    DROP POLICY IF EXISTS "Admins can manage blog posts" ON public.blog_posts;
    CREATE POLICY "Admins can manage blog posts" ON public.blog_posts
    FOR ALL TO authenticated
    USING (
        (auth.jwt() ->> 'role') IN ('admin', 'super_admin', 'marketing_admin', 'instructor')
        OR EXISTS (
            SELECT 1 FROM public.users u
            WHERE u.id = auth.uid()::text
            AND u.role IN ('admin', 'super_admin', 'marketing_admin', 'instructor')
        )
    )
    WITH CHECK (
        (auth.jwt() ->> 'role') IN ('admin', 'super_admin', 'marketing_admin', 'instructor')
        OR EXISTS (
            SELECT 1 FROM public.users u
            WHERE u.id = auth.uid()::text
            AND u.role IN ('admin', 'super_admin', 'marketing_admin', 'instructor')
        )
    );

    -- 2. Fix site_pages policies
    DROP POLICY IF EXISTS "Admins can manage site pages" ON public.site_pages;
    CREATE POLICY "Admins can manage site pages" ON public.site_pages
    FOR ALL TO authenticated
    USING (
        (auth.jwt() ->> 'role') IN ('admin', 'super_admin', 'marketing_admin')
        OR EXISTS (
            SELECT 1 FROM public.users u
            WHERE u.id = auth.uid()::text
            AND u.role IN ('admin', 'super_admin', 'marketing_admin')
        )
    )
    WITH CHECK (
        (auth.jwt() ->> 'role') IN ('admin', 'super_admin', 'marketing_admin')
        OR EXISTS (
            SELECT 1 FROM public.users u
            WHERE u.id = auth.uid()::text
            AND u.role IN ('admin', 'super_admin', 'marketing_admin')
        )
    );

    -- 3. Fix site_page_versions policies
    DROP POLICY IF EXISTS "Admins can manage site_page_versions" ON public.site_page_versions;
    CREATE POLICY "Admins can manage site_page_versions" ON public.site_page_versions
    FOR ALL TO authenticated
    USING (
        (auth.jwt() ->> 'role') IN ('admin', 'super_admin', 'marketing_admin')
        OR EXISTS (
            SELECT 1 FROM public.users u
            WHERE u.id = auth.uid()::text
            AND u.role IN ('admin', 'super_admin', 'marketing_admin')
        )
    )
    WITH CHECK (
        (auth.jwt() ->> 'role') IN ('admin', 'super_admin', 'marketing_admin')
        OR EXISTS (
            SELECT 1 FROM public.users u
            WHERE u.id = auth.uid()::text
            AND u.role IN ('admin', 'super_admin', 'marketing_admin')
        )
    );

    -- 4. Fix learning_paths policies (replace broken is_admin() calls)
    DROP POLICY IF EXISTS "Allow admin full access to learning_paths" ON public.learning_paths;
    CREATE POLICY "Admins can manage learning paths" ON public.learning_paths
    FOR ALL TO authenticated
    USING (
        (auth.jwt() ->> 'role') IN ('admin', 'super_admin', 'marketing_admin')
        OR EXISTS (
            SELECT 1 FROM public.users u
            WHERE u.id = auth.uid()::text
            AND u.role IN ('admin', 'super_admin', 'marketing_admin')
        )
    )
    WITH CHECK (
        (auth.jwt() ->> 'role') IN ('admin', 'super_admin', 'marketing_admin')
        OR EXISTS (
            SELECT 1 FROM public.users u
            WHERE u.id = auth.uid()::text
            AND u.role IN ('admin', 'super_admin', 'marketing_admin')
        )
    );

    DROP POLICY IF EXISTS "Allow admin full access to learning_path_courses" ON public.learning_path_courses;
    CREATE POLICY "Admins can manage learning path courses" ON public.learning_path_courses
    FOR ALL TO authenticated
    USING (
        (auth.jwt() ->> 'role') IN ('admin', 'super_admin', 'marketing_admin')
        OR EXISTS (
            SELECT 1 FROM public.users u
            WHERE u.id = auth.uid()::text
            AND u.role IN ('admin', 'super_admin', 'marketing_admin')
        )
    )
    WITH CHECK (
        (auth.jwt() ->> 'role') IN ('admin', 'super_admin', 'marketing_admin')
        OR EXISTS (
            SELECT 1 FROM public.users u
            WHERE u.id = auth.uid()::text
            AND u.role IN ('admin', 'super_admin', 'marketing_admin')
        )
    );

END $$;

NOTIFY pgrst, 'reload schema';
