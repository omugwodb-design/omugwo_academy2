-- Final RLS Fix for Content Tables
-- This migration ensures that all admin levels can manage content without restriction.

-- 1. DROP OLD POLICIES
DROP POLICY IF EXISTS "Admins can manage blog posts" ON public.blog_posts;
DROP POLICY IF EXISTS "Public can view published blog posts" ON public.blog_posts;
DROP POLICY IF EXISTS "Admins can manage site pages" ON public.site_pages;
DROP POLICY IF EXISTS "Public can view site pages" ON public.site_pages;

-- 2. CREATE ROBUST POLICIES FOR BLOG POSTS
CREATE POLICY "Admins can manage blog posts" ON public.blog_posts
FOR ALL TO authenticated
USING (
    (auth.jwt() ->> 'role') IN ('admin', 'super_admin', 'marketing_admin', 'instructor')
)
WITH CHECK (
    (auth.jwt() ->> 'role') IN ('admin', 'super_admin', 'marketing_admin', 'instructor')
);

CREATE POLICY "Public can view published blog posts" ON public.blog_posts
FOR SELECT TO anon, authenticated
USING (status = 'published');

-- 3. CREATE ROBUST POLICIES FOR SITE PAGES
CREATE POLICY "Admins can manage site pages" ON public.site_pages
FOR ALL TO authenticated
USING (
    (auth.jwt() ->> 'role') IN ('admin', 'super_admin', 'marketing_admin', 'instructor')
)
WITH CHECK (
    (auth.jwt() ->> 'role') IN ('admin', 'super_admin', 'marketing_admin', 'instructor')
);

CREATE POLICY "Public can view site pages" ON public.site_pages
FOR SELECT TO anon, authenticated
USING (true);

-- 4. FIX LEARNING PATHS RLS IF STILL BROKEN
DROP POLICY IF EXISTS "Admins can manage learning paths" ON public.learning_paths;
CREATE POLICY "Admins can manage learning paths" ON public.learning_paths
FOR ALL TO authenticated
USING (
    (auth.jwt() ->> 'role') IN ('admin', 'super_admin', 'marketing_admin', 'instructor')
)
WITH CHECK (
    (auth.jwt() ->> 'role') IN ('admin', 'super_admin', 'marketing_admin', 'instructor')
);

-- 5. ENSURE is_published -> status MIGRATION IF NEEDED
-- (Checking if status column exists, if not we add it)
DO $$
BEGIN
    IF NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_name = 'blog_posts' AND column_name = 'status') THEN
        ALTER TABLE public.blog_posts ADD COLUMN status TEXT DEFAULT 'draft';
    END IF;
    IF NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_name = 'site_pages' AND column_name = 'status') THEN
        ALTER TABLE public.site_pages ADD COLUMN status TEXT DEFAULT 'draft';
    END IF;
END $$;
