-- Add RLS policies for blog tables

-- Enable RLS on blog tables
ALTER TABLE blog_posts ENABLE ROW LEVEL SECURITY;
ALTER TABLE blog_categories ENABLE ROW LEVEL SECURITY;
ALTER TABLE blog_layouts ENABLE ROW LEVEL SECURITY;
ALTER TABLE blog_post_layouts ENABLE ROW LEVEL SECURITY;

-- Drop existing policies if any
DROP POLICY IF EXISTS "Blog posts are viewable by everyone" ON blog_posts;
DROP POLICY IF EXISTS "Admins and authors can create blog posts" ON blog_posts;
DROP POLICY IF EXISTS "Admins and authors can update blog posts" ON blog_posts;
DROP POLICY IF EXISTS "Admins can delete blog posts" ON blog_posts;

DROP POLICY IF EXISTS "Blog categories are viewable by everyone" ON blog_categories;
DROP POLICY IF EXISTS "Admins can manage blog categories" ON blog_categories;

DROP POLICY IF EXISTS "Blog layouts are viewable by everyone" ON blog_layouts;
DROP POLICY IF EXISTS "Admins can manage blog layouts" ON blog_layouts;

-- Blog Posts Policies
CREATE POLICY "Blog posts are viewable by everyone"
    ON blog_posts FOR SELECT
    USING (status = 'published' OR auth.uid()::text = author_id);

CREATE POLICY "Admins and authors can create blog posts"
    ON blog_posts FOR INSERT
    WITH CHECK (
        EXISTS (
            SELECT 1 FROM users 
            WHERE id = auth.uid()::text 
            AND role IN ('admin', 'instructor')
        )
    );

CREATE POLICY "Admins and authors can update blog posts"
    ON blog_posts FOR UPDATE
    USING (
        auth.uid()::text = author_id 
        OR EXISTS (
            SELECT 1 FROM users 
            WHERE id = auth.uid()::text 
            AND role = 'admin'
        )
    );

CREATE POLICY "Admins can delete blog posts"
    ON blog_posts FOR DELETE
    USING (
        EXISTS (
            SELECT 1 FROM users 
            WHERE id = auth.uid()::text 
            AND role = 'admin'
        )
    );

-- Blog Categories Policies
CREATE POLICY "Blog categories are viewable by everyone"
    ON blog_categories FOR SELECT
    USING (true);

CREATE POLICY "Admins can manage blog categories"
    ON blog_categories FOR ALL
    USING (
        EXISTS (
            SELECT 1 FROM users 
            WHERE id = auth.uid()::text 
            AND role = 'admin'
        )
    );

-- Blog Layouts Policies
CREATE POLICY "Blog layouts are viewable by everyone"
    ON blog_layouts FOR SELECT
    USING (true);

CREATE POLICY "Admins can manage blog layouts"
    ON blog_layouts FOR ALL
    USING (
        EXISTS (
            SELECT 1 FROM users 
            WHERE id = auth.uid()::text 
            AND role = 'admin'
        )
    );
