-- Blog System Schema Migration
-- This migration creates tables for the blog system with rich content support

-- ============================================
-- BLOG CATEGORIES TABLE (Create FIRST - referenced by blog_posts)
-- ============================================
CREATE TABLE IF NOT EXISTS blog_categories (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    title VARCHAR(255) NOT NULL,
    slug VARCHAR(255) UNIQUE NOT NULL,
    excerpt TEXT,
    content JSONB NOT NULL DEFAULT '{"blocks": []}',
    author_id UUID REFERENCES auth.users(id) ON DELETE SET NULL,
    status VARCHAR(20) NOT NULL DEFAULT 'draft' CHECK (status IN ('draft', 'published', 'archived')),
    featured_image VARCHAR(500),
    category_id UUID REFERENCES blog_categories(id) ON DELETE SET NULL,
    tags TEXT[] DEFAULT '{}',
    meta_title VARCHAR(255),
    meta_description TEXT,
    view_count INTEGER DEFAULT 0,
    published_at TIMESTAMP WITH TIME ZONE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Enable RLS on blog_posts
ALTER TABLE blog_posts ENABLE ROW LEVEL SECURITY;

-- Policies for blog_posts
CREATE POLICY "Allow public read access to published posts"
    ON blog_posts FOR SELECT
    USING (status = 'published');

CREATE POLICY "Allow admin full access to posts"
    ON blog_posts FOR ALL
    TO authenticated
    USING (auth.jwt() ->> 'role' = 'admin')
    WITH CHECK (auth.jwt() ->> 'role' = 'admin');

-- ============================================
-- BLOG POSTS TABLE (Create THIRD - references blog_categories)
-- ============================================
CREATE TABLE IF NOT EXISTS blog_posts (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    title VARCHAR(255) NOT NULL,
    slug VARCHAR(255) UNIQUE NOT NULL,
    excerpt TEXT,
    content JSONB NOT NULL DEFAULT '{"blocks": []}',
    author_id UUID REFERENCES auth.users(id) ON DELETE SET NULL,
    status VARCHAR(20) NOT NULL DEFAULT 'draft' CHECK (status IN ('draft', 'published', 'archived')),
    featured_image VARCHAR(500),
    category_id UUID REFERENCES blog_categories(id) ON DELETE SET NULL,
    tags TEXT[] DEFAULT '{}',
    meta_title VARCHAR(255),
    meta_description TEXT,
    view_count INTEGER DEFAULT 0,
    published_at TIMESTAMP WITH TIME ZONE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Enable RLS on blog_posts
ALTER TABLE blog_posts ENABLE ROW LEVEL SECURITY;

-- Policies for blog_posts
CREATE POLICY "Allow public read access to published posts"
    ON blog_posts FOR SELECT
    USING (status = 'published');

CREATE POLICY "Allow admin full access to posts"
    ON blog_posts FOR ALL
    TO authenticated
    USING (auth.jwt() ->> 'role' = 'admin')
    WITH CHECK (auth.jwt() ->> 'role' = 'admin');

-- ============================================
-- BLOG CATEGORIES TABLE
-- ============================================
CREATE TABLE IF NOT EXISTS blog_categories (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name VARCHAR(100) NOT NULL,
    slug VARCHAR(100) UNIQUE NOT NULL,
    description TEXT,
    color VARCHAR(7) DEFAULT '#6366f1',
    icon VARCHAR(50),
    sort_order INTEGER DEFAULT 0,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Enable RLS on blog_categories
ALTER TABLE blog_categories ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Allow public read access to categories"
    ON blog_categories FOR SELECT
    TO PUBLIC
    USING (true);

CREATE POLICY "Allow admin full access to categories"
    ON blog_categories FOR ALL
    TO authenticated
    USING (auth.jwt() ->> 'role' = 'admin')
    WITH CHECK (auth.jwt() ->> 'role' = 'admin');

-- ============================================
-- BLOG LAYOUTS/TEMPLATES TABLE
-- ============================================
CREATE TABLE IF NOT EXISTS blog_layouts (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name VARCHAR(100) NOT NULL,
    description TEXT,
    layout_type VARCHAR(50) NOT NULL DEFAULT 'standard' CHECK (layout_type IN ('standard', 'magazine', 'minimal', 'hero', 'split')),
    thumbnail VARCHAR(500),
    config JSONB NOT NULL DEFAULT '{}',
    is_default BOOLEAN DEFAULT false,
    is_system BOOLEAN DEFAULT false,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Enable RLS on blog_layouts
ALTER TABLE blog_layouts ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Allow public read access to layouts"
    ON blog_layouts FOR SELECT
    TO PUBLIC
    USING (true);

CREATE POLICY "Allow admin full access to layouts"
    ON blog_layouts FOR ALL
    TO authenticated
    USING (auth.jwt() ->> 'role' = 'admin')
    WITH CHECK (auth.jwt() ->> 'role' = 'admin');

-- ============================================
-- BLOG POST LAYOUT ASSIGNMENT
-- ============================================
CREATE TABLE IF NOT EXISTS blog_post_layouts (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    post_id UUID REFERENCES blog_posts(id) ON DELETE CASCADE,
    layout_id UUID REFERENCES blog_layouts(id) ON DELETE CASCADE,
    custom_config JSONB DEFAULT '{}',
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Enable RLS
ALTER TABLE blog_post_layouts ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Allow public read access"
    ON blog_post_layouts FOR SELECT
    TO PUBLIC
    USING (true);

CREATE POLICY "Allow admin full access"
    ON blog_post_layouts FOR ALL
    TO authenticated
    USING (auth.jwt() ->> 'role' = 'admin')
    WITH CHECK (auth.jwt() ->> 'role' = 'admin');

-- ============================================
-- INSERT DEFAULT BLOG CATEGORIES
-- ============================================
INSERT INTO blog_categories (name, slug, description, color, icon, sort_order) VALUES
    ('Health & Wellness', 'health-wellness', 'Articles about maternal health, baby wellness, and family care', '#ef4444', 'Heart', 1),
    ('Postpartum Care', 'postpartum-care', 'Recovery tips, self-care, and navigating the fourth trimester', '#f97316', 'Baby', 2),
    ('Parenting Tips', 'parenting-tips', 'Guidance for new parents on raising healthy, happy children', '#22c55e', 'Users', 3),
    ('Traditional Wisdom', 'traditional-wisdom', 'Omugwo practices, cultural insights, and intergenerational knowledge', '#8b5cf6', 'BookOpen', 4),
    ('Nutrition', 'nutrition', 'Healthy eating for mothers and babies, including traditional recipes', '#14b8a6', 'Apple', 5),
    ('Mental Health', 'mental-health', 'Emotional wellness, coping strategies, and support resources', '#ec4899', 'Brain', 6)
ON CONFLICT (slug) DO NOTHING;

-- ============================================
-- INSERT DEFAULT BLOG LAYOUTS
-- ============================================
INSERT INTO blog_layouts (name, description, layout_type, thumbnail, config, is_default, is_system) VALUES
    (
        'Standard Article',
        'Classic blog layout with featured image, title, and content blocks',
        'standard',
        '/images/blog/layouts/standard.svg',
        '{
            "showFeaturedImage": true,
            "featuredImagePosition": "top",
            "showAuthor": true,
            "showDate": true,
            "showCategory": true,
            "showTags": true,
            "showShareButtons": true,
            "contentWidth": "max-w-3xl",
            "sidebar": false
        }',
        true,
        true
    ),
    (
        'Magazine Style',
        'Magazine-inspired layout with large hero image and sidebar',
        'magazine',
        '/images/blog/layouts/magazine.svg',
        '{
            "showFeaturedImage": true,
            "featuredImagePosition": "hero",
            "showAuthor": true,
            "showDate": true,
            "showCategory": true,
            "showTags": true,
            "showShareButtons": true,
            "contentWidth": "max-w-4xl",
            "sidebar": true,
            "sidebarPosition": "right",
            "sidebarWidgets": ["related-posts", "categories", "tags"]
        }',
        false,
        true
    ),
    (
        'Minimal Reader',
        'Clean, distraction-free layout focused on readability',
        'minimal',
        '/images/blog/layouts/minimal.svg',
        '{
            "showFeaturedImage": false,
            "showAuthor": false,
            "showDate": true,
            "showCategory": false,
            "showTags": false,
            "showShareButtons": false,
            "contentWidth": "max-w-2xl",
            "sidebar": false,
            "typography": "large"
        }',
        false,
        true
    ),
    (
        'Hero Feature',
        'Full-width hero image with overlay text and content below',
        'hero',
        '/images/blog/layouts/hero.svg',
        '{
            "showFeaturedImage": true,
            "featuredImagePosition": "fullwidth",
            "featuredImageHeight": "h-[60vh]",
            "showAuthor": true,
            "showDate": true,
            "showCategory": true,
            "showTags": true,
            "showShareButtons": true,
            "contentWidth": "max-w-4xl",
            "sidebar": false,
            "overlayText": true
        }',
        false,
        true
    ),
    (
        'Split Layout',
        'Side-by-side image and content layout',
        'split',
        '/images/blog/layouts/split.svg',
        '{
            "showFeaturedImage": true,
            "featuredImagePosition": "split",
            "splitRatio": "50/50",
            "showAuthor": true,
            "showDate": true,
            "showCategory": true,
            "showTags": true,
            "showShareButtons": true,
            "contentWidth": "max-w-6xl",
            "sidebar": false
        }',
        false,
        true
    )
ON CONFLICT DO NOTHING;

-- ============================================
-- CREATE INDEXES FOR PERFORMANCE
-- ============================================
CREATE INDEX IF NOT EXISTS idx_blog_posts_status ON blog_posts(status);
CREATE INDEX IF NOT EXISTS idx_blog_posts_slug ON blog_posts(slug);
CREATE INDEX IF NOT EXISTS idx_blog_posts_category ON blog_posts(category_id);
CREATE INDEX IF NOT EXISTS idx_blog_posts_author ON blog_posts(author_id);
CREATE INDEX IF NOT EXISTS idx_blog_posts_published_at ON blog_posts(published_at DESC);
CREATE INDEX IF NOT EXISTS idx_blog_posts_tags ON blog_posts USING GIN(tags);
CREATE INDEX IF NOT EXISTS idx_blog_posts_created_at ON blog_posts(created_at DESC);

CREATE INDEX IF NOT EXISTS idx_blog_categories_slug ON blog_categories(slug);
CREATE INDEX IF NOT EXISTS idx_blog_layouts_type ON blog_layouts(layout_type);

-- ============================================
-- TRIGGER FOR UPDATED_AT
-- ============================================
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = NOW();
    RETURN NEW;
END;
$$ language 'plpgsql';

DROP TRIGGER IF EXISTS update_blog_posts_updated_at ON blog_posts;
CREATE TRIGGER update_blog_posts_updated_at
    BEFORE UPDATE ON blog_posts
    FOR EACH ROW
    EXECUTE FUNCTION update_updated_at_column();

DROP TRIGGER IF EXISTS update_blog_layouts_updated_at ON blog_layouts;
CREATE TRIGGER update_blog_layouts_updated_at
    BEFORE UPDATE ON blog_layouts
    FOR EACH ROW
    EXECUTE FUNCTION update_updated_at_column();

-- ============================================
-- RPC FUNCTION FOR INCREMENTING VIEW COUNT
-- ============================================
CREATE OR REPLACE FUNCTION increment_blog_view(post_id UUID)
RETURNS VOID AS $$
BEGIN
    UPDATE blog_posts 
    SET view_count = COALESCE(view_count, 0) + 1 
    WHERE id = post_id;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;
