-- Migration: Blog Featured Support & Webinar Fixes
-- Date: 2026-04-20

-- 1. Add is_featured to blog_posts
ALTER TABLE public.blog_posts
    ADD COLUMN IF NOT EXISTS is_featured BOOLEAN DEFAULT FALSE;

-- Ensure only one blog post is featured if desired (optional toggle)
-- UPDATE public.blog_posts SET is_featured = FALSE WHERE id != [new_id];

-- 2. Fix webinars table for mega menu (Ensure column exists)
-- This was already in 20260420060000 but re-enforcing here just in case of order issues.
DO $$ 
BEGIN
    IF NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_name = 'webinars' AND column_name = 'is_featured_in_menu') THEN
        ALTER TABLE public.webinars ADD COLUMN is_featured_in_menu BOOLEAN DEFAULT FALSE;
    END IF;
END $$;

-- 3. Update RLS policies for blog_posts featured flag
-- No changes needed as status='published' is the main filter.

-- 4. Enable tags extraction via RPC (Optional, but let's do it for performance)
CREATE OR REPLACE FUNCTION get_all_blog_tags()
RETURNS TABLE (tag TEXT) AS $$
BEGIN
    RETURN QUERY
    SELECT DISTINCT unnest(tags)
    FROM public.blog_posts
    WHERE status = 'published'
    ORDER BY 1;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;
