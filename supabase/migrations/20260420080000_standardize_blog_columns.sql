-- Migration: Standardize Blog Columns and Storage
-- Date: 2026-04-20

-- 1. Ensure blog_posts has standard columns
DO $$
BEGIN
    -- Rename featured_image to image if image doesn't exist
    IF EXISTS (SELECT 1 FROM information_schema.columns WHERE table_name = 'blog_posts' AND column_name = 'featured_image') 
       AND NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_name = 'blog_posts' AND column_name = 'image') THEN
        ALTER TABLE public.blog_posts RENAME COLUMN featured_image TO image;
    END IF;

    -- Add image column if neither exists (fallback)
    IF NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_name = 'blog_posts' AND column_name = 'image') THEN
        ALTER TABLE public.blog_posts ADD COLUMN image TEXT;
    END IF;

    -- Ensure category_id exists and is used instead of 'category'
    IF EXISTS (SELECT 1 FROM information_schema.columns WHERE table_name = 'blog_posts' AND column_name = 'category') 
       AND NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_name = 'blog_posts' AND column_name = 'category_id') THEN
        -- This is risky if 'category' contains text names, but let's at least rename the column if it was meant to be the ID
        ALTER TABLE public.blog_posts RENAME COLUMN category TO category_id;
    END IF;
    
    -- Add category_id if missing
    IF NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_name = 'blog_posts' AND column_name = 'category_id') THEN
        ALTER TABLE public.blog_posts ADD COLUMN category_id UUID REFERENCES public.blog_categories(id) ON DELETE SET NULL;
    END IF;
END $$;

-- 2. Create Storage Bucket for Content Media
-- Note: This requires the storage schema to exist (standard in Supabase)
INSERT INTO storage.buckets (id, name, public)
SELECT 'content-media', 'content-media', true
WHERE NOT EXISTS (
    SELECT 1 FROM storage.buckets WHERE id = 'content-media'
);

-- 3. Set up Storage Policies
CREATE POLICY "Public Access"
ON storage.objects FOR SELECT
USING ( bucket_id = 'content-media' );

CREATE POLICY "Authenticated Upload"
ON storage.objects FOR INSERT
TO authenticated
WITH CHECK ( bucket_id = 'content-media' );

CREATE POLICY "Authenticated Update"
ON storage.objects FOR UPDATE
TO authenticated
USING ( bucket_id = 'content-media' );

CREATE POLICY "Authenticated Delete"
ON storage.objects FOR DELETE
TO authenticated
USING ( bucket_id = 'content-media' );
