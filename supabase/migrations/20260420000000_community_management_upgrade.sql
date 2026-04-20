-- Migration: Upgrade Community Management System
-- Date: 2026-04-20
-- Description: Adds communities table, hierarchy, and enhanced moderation/analytics support.

-- 1. Create top-level communities table
CREATE TABLE IF NOT EXISTS public.communities (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    name TEXT NOT NULL,
    slug TEXT UNIQUE NOT NULL,
    description TEXT,
    icon TEXT,
    banner_url TEXT,
    course_id UUID REFERENCES public.courses(id) ON DELETE SET NULL,
    status TEXT DEFAULT 'active' CHECK (status IN ('active', 'archived', 'draft')),
    access_type TEXT DEFAULT 'open' CHECK (access_type IN ('open', 'course_based', 'invite_only', 'approval_based')),
    is_premium BOOLEAN DEFAULT FALSE,
    settings JSONB DEFAULT '{}'::jsonb,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW(),
    created_by TEXT REFERENCES public.users(id) ON DELETE SET NULL
);

-- 2. Link spaces to communities
ALTER TABLE public.community_spaces ADD COLUMN IF NOT EXISTS community_id UUID REFERENCES public.communities(id) ON DELETE CASCADE;

-- 3. Add community member table (distinct from space members)
CREATE TABLE IF NOT EXISTS public.community_members (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    community_id UUID REFERENCES public.communities(id) ON DELETE CASCADE,
    user_id TEXT REFERENCES public.users(id) ON DELETE CASCADE,
    role TEXT DEFAULT 'member' CHECK (role IN ('member', 'moderator', 'admin', 'instructor')),
    joined_at TIMESTAMPTZ DEFAULT NOW(),
    last_active_at TIMESTAMPTZ DEFAULT NOW(),
    is_banned BOOLEAN DEFAULT FALSE,
    ban_reason TEXT,
    UNIQUE(community_id, user_id)
);

-- 4. Add report tracking enhancements
ALTER TABLE public.community_reports ADD COLUMN IF NOT EXISTS community_id UUID REFERENCES public.communities(id) ON DELETE CASCADE;

-- Ensure reported_by exists (rename if it was reporter_id)
DO $$
BEGIN
    IF EXISTS (SELECT 1 FROM information_schema.columns WHERE table_name = 'community_reports' AND column_name = 'reporter_id') THEN
        ALTER TABLE public.community_reports RENAME COLUMN reporter_id TO reported_by;
    END IF;
END $$;

-- Link reported_by to users (ensure it is UUID for foreign key)
-- Must drop ALL policies referencing reported_by before altering its type
DO $$
DECLARE
  pol record;
BEGIN
  FOR pol IN
    SELECT policyname
    FROM pg_policies
    WHERE tablename = 'community_reports'
  LOOP
    EXECUTE format('DROP POLICY IF EXISTS %I ON public.community_reports', pol.policyname);
  END LOOP;
END $$;

-- users.id is TEXT (Clerk-based schema), so reported_by must be TEXT to match
DO $$
BEGIN
  -- Only alter if currently not text
  IF EXISTS (
    SELECT 1 FROM information_schema.columns
    WHERE table_name = 'community_reports' AND column_name = 'reported_by'
    AND data_type != 'text'
  ) THEN
    ALTER TABLE public.community_reports ALTER COLUMN reported_by TYPE TEXT USING reported_by::text;
  END IF;
END $$;

ALTER TABLE public.community_reports DROP CONSTRAINT IF EXISTS community_reports_reported_by_fkey;
ALTER TABLE public.community_reports
    ADD CONSTRAINT community_reports_reported_by_fkey
    FOREIGN KEY (reported_by) REFERENCES public.users(id) ON DELETE SET NULL;

-- Recreate community_reports policies after column type change
CREATE POLICY "Users can create reports" ON public.community_reports
  FOR INSERT TO authenticated
  WITH CHECK (reported_by = auth.uid()::text);

CREATE POLICY "Users can view own reports" ON public.community_reports
  FOR SELECT TO authenticated
  USING (reported_by = auth.uid()::text);

CREATE POLICY "Admins can manage reports" ON public.community_reports
  FOR ALL TO authenticated
  USING (
    EXISTS (SELECT 1 FROM public.users WHERE users.id::text = auth.uid()::text AND users.role IN ('admin', 'super_admin', 'community_manager'))
  );

-- Convert UUID user columns to TEXT to match users.id (Clerk-based schema)
DO $$
BEGIN
  -- community_posts.user_id (may be author_id in some schemas)
  IF EXISTS (SELECT 1 FROM information_schema.columns WHERE table_name = 'community_posts' AND column_name = 'user_id' AND data_type != 'text') THEN
    ALTER TABLE public.community_posts ALTER COLUMN user_id TYPE TEXT USING user_id::text;
  END IF;
  IF EXISTS (SELECT 1 FROM information_schema.columns WHERE table_name = 'community_posts' AND column_name = 'author_id' AND data_type != 'text') THEN
    ALTER TABLE public.community_posts ALTER COLUMN author_id TYPE TEXT USING author_id::text;
  END IF;
  -- community_spaces.created_by
  IF EXISTS (SELECT 1 FROM information_schema.columns WHERE table_name = 'community_spaces' AND column_name = 'created_by' AND data_type != 'text') THEN
    ALTER TABLE public.community_spaces ALTER COLUMN created_by TYPE TEXT USING created_by::text;
  END IF;
  -- community_comments.user_id
  IF EXISTS (SELECT 1 FROM information_schema.columns WHERE table_name = 'community_comments' AND column_name = 'user_id' AND data_type != 'text') THEN
    ALTER TABLE public.community_comments ALTER COLUMN user_id TYPE TEXT USING user_id::text;
  END IF;
  -- community_likes.user_id
  IF EXISTS (SELECT 1 FROM information_schema.columns WHERE table_name = 'community_likes' AND column_name = 'user_id' AND data_type != 'text') THEN
    ALTER TABLE public.community_likes ALTER COLUMN user_id TYPE TEXT USING user_id::text;
  END IF;
  -- community_space_members.user_id
  IF EXISTS (SELECT 1 FROM information_schema.columns WHERE table_name = 'community_space_members' AND column_name = 'user_id' AND data_type != 'text') THEN
    ALTER TABLE public.community_space_members ALTER COLUMN user_id TYPE TEXT USING user_id::text;
  END IF;
  -- community_reports.reporter_id (if still exists)
  IF EXISTS (SELECT 1 FROM information_schema.columns WHERE table_name = 'community_reports' AND column_name = 'reporter_id' AND data_type != 'text') THEN
    ALTER TABLE public.community_reports ALTER COLUMN reporter_id TYPE TEXT USING reporter_id::text;
  END IF;
END $$;

-- Now add FK constraints (both sides are TEXT)
ALTER TABLE public.community_posts DROP CONSTRAINT IF EXISTS community_posts_user_id_fkey;
ALTER TABLE public.community_posts DROP CONSTRAINT IF EXISTS community_posts_author_id_fkey;
DO $$
BEGIN
  IF EXISTS (SELECT 1 FROM information_schema.columns WHERE table_name = 'community_posts' AND column_name = 'user_id') THEN
    ALTER TABLE public.community_posts ADD CONSTRAINT community_posts_user_id_fkey FOREIGN KEY (user_id) REFERENCES public.users(id) ON DELETE SET NULL;
  END IF;
  IF EXISTS (SELECT 1 FROM information_schema.columns WHERE table_name = 'community_posts' AND column_name = 'author_id') THEN
    ALTER TABLE public.community_posts ADD CONSTRAINT community_posts_author_id_fkey FOREIGN KEY (author_id) REFERENCES public.users(id) ON DELETE SET NULL;
  END IF;
END $$;

ALTER TABLE public.community_spaces DROP CONSTRAINT IF EXISTS community_spaces_created_by_fkey;
ALTER TABLE public.community_spaces
    ADD CONSTRAINT community_spaces_created_by_fkey
    FOREIGN KEY (created_by) REFERENCES public.users(id) ON DELETE SET NULL;

-- 5. Enable RLS
ALTER TABLE public.communities ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.community_members ENABLE ROW LEVEL SECURITY;

-- 6. Basic Policies

-- Public Read
DROP POLICY IF EXISTS "Public can read active communities" ON public.communities;
CREATE POLICY "Public can read active communities" ON public.communities 
FOR SELECT USING (status = 'active');

-- Admin Manage
DROP POLICY IF EXISTS "Admins can manage all communities" ON public.communities;
CREATE POLICY "Admins can manage all communities" ON public.communities 
FOR ALL TO authenticated 
USING (
    (auth.jwt() ->> 'role') IN ('admin', 'super_admin', 'community_manager')
    OR EXISTS (
        SELECT 1 FROM public.users u 
        WHERE u.id::text = auth.uid()::text
        AND u.role IN ('admin', 'super_admin', 'community_manager')
    )
);

-- Member Read
DROP POLICY IF EXISTS "Members can read community data" ON public.community_members;
CREATE POLICY "Members can read community data" ON public.community_members 
FOR SELECT TO authenticated USING (true);

-- Admin Manage Members
DROP POLICY IF EXISTS "Admins can manage community members" ON public.community_members;
CREATE POLICY "Admins can manage community members" ON public.community_members 
FOR ALL TO authenticated 
USING (
    (auth.jwt() ->> 'role') IN ('admin', 'super_admin', 'community_manager')
    OR EXISTS (
        SELECT 1 FROM public.users u 
        WHERE u.id::text = auth.uid()::text
        AND u.role IN ('admin', 'super_admin', 'community_manager')
    )
);

-- 7. Automated stats trigger (optional but good for performance)
-- We can also query these directly for now.

-- 8. Seed a default community if none exists
DO $$
DECLARE
    comm_id UUID;
BEGIN
    IF NOT EXISTS (SELECT 1 FROM public.communities) THEN
        INSERT INTO public.communities (name, slug, description, access_type)
        VALUES ('General Community', 'general', 'Our main discussion area for all students.', 'open')
        RETURNING id INTO comm_id;
        
        -- Link existing spaces to this general community
        UPDATE public.community_spaces SET community_id = comm_id WHERE community_id IS NULL;
    END IF;
END $$;
