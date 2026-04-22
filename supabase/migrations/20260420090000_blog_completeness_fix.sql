-- Migration: Blog Completeness Fix
-- Adds missing columns needed by the blog system for feature parity

-- 1. Add is_featured flag to blog_posts (for admin-selected featured posts)
ALTER TABLE public.blog_posts ADD COLUMN IF NOT EXISTS is_featured BOOLEAN DEFAULT FALSE;

-- 2. Add read_time column for display on cards (estimated reading time in minutes)
ALTER TABLE public.blog_posts ADD COLUMN IF NOT EXISTS read_time INTEGER;

-- 3. Ensure the 'image' column exists (was previously 'featured_image')
DO $$
BEGIN
    IF EXISTS (
        SELECT 1 FROM information_schema.columns
        WHERE table_schema = 'public' AND table_name = 'blog_posts' AND column_name = 'featured_image'
    ) AND NOT EXISTS (
        SELECT 1 FROM information_schema.columns
        WHERE table_schema = 'public' AND table_name = 'blog_posts' AND column_name = 'image'
    ) THEN
        ALTER TABLE public.blog_posts RENAME COLUMN featured_image TO image;
    ELSIF NOT EXISTS (
        SELECT 1 FROM information_schema.columns
        WHERE table_schema = 'public' AND table_name = 'blog_posts' AND column_name = 'image'
    ) THEN
        ALTER TABLE public.blog_posts ADD COLUMN image TEXT;
    END IF;
END $$;

-- 4. Create index on is_featured for fast lookups
CREATE INDEX IF NOT EXISTS idx_blog_posts_is_featured ON public.blog_posts(is_featured) WHERE is_featured = TRUE;

-- 5. Admin RLS: use auth.uid()::text for all user ID comparisons
--    (blog_posts.author_id and users.id are stored as TEXT in this DB)
DROP POLICY IF EXISTS "Allow admin full access to posts" ON public.blog_posts;
CREATE POLICY "Allow admin full access to posts"
    ON public.blog_posts FOR ALL
    TO authenticated
    USING (
        (auth.jwt() ->> 'role') IN ('admin', 'super_admin')
        OR EXISTS (
            SELECT 1 FROM public.users u
            WHERE u.id = auth.uid()::text
              AND u.role IN ('admin', 'super_admin')
        )
    )
    WITH CHECK (
        (auth.jwt() ->> 'role') IN ('admin', 'super_admin')
        OR EXISTS (
            SELECT 1 FROM public.users u
            WHERE u.id = auth.uid()::text
              AND u.role IN ('admin', 'super_admin')
        )
    );

-- 6. Allow authenticated authors to manage their own posts
--    Cast auth.uid() to text so it matches the TEXT author_id column
DROP POLICY IF EXISTS "Authors can manage own posts" ON public.blog_posts;
CREATE POLICY "Authors can manage own posts"
    ON public.blog_posts FOR ALL
    TO authenticated
    USING (author_id = auth.uid()::text)
    WITH CHECK (author_id = auth.uid()::text);

