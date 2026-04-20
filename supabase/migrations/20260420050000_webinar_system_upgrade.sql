-- Webinar System Upgrade Migration
-- Date: 2026-04-20
-- Objective: Production-ready webinar hosting, registration, and access control.

-- 1. Upgrade webinars table
ALTER TABLE public.webinars 
  RENAME COLUMN "type" TO "access_type";

-- Fix constraint for renamed column
ALTER TABLE public.webinars 
  DROP CONSTRAINT IF EXISTS webinars_type_check;

ALTER TABLE public.webinars 
  ADD CONSTRAINT webinars_access_type_check 
  CHECK (access_type IN ('free','paid','members_only','cohort'));

-- Add new requested columns
ALTER TABLE public.webinars
  ADD COLUMN IF NOT EXISTS host_id TEXT REFERENCES public.users(id) ON DELETE SET NULL,
  ADD COLUMN IF NOT EXISTS "type" TEXT DEFAULT 'live' CHECK ("type" IN ('live', 'recorded')),
  ADD COLUMN IF NOT EXISTS is_paid BOOLEAN DEFAULT FALSE,
  ADD COLUMN IF NOT EXISTS price DECIMAL(10,2) DEFAULT 0,
  ADD COLUMN IF NOT EXISTS status TEXT DEFAULT 'scheduled' CHECK (status IN ('draft', 'scheduled', 'live', 'completed')),
  ADD COLUMN IF NOT EXISTS slug TEXT UNIQUE;

-- Backfill slugs for existing webinars
UPDATE public.webinars SET slug = LOWER(REPLACE(title, ' ', '-')) WHERE slug IS NULL;
ALTER TABLE public.webinars ALTER COLUMN slug SET NOT NULL;

-- 2. Upgrade webinar_registrations table
-- Convert user_id from UUID to TEXT to match users.id (Clerk schema)
DO $$
BEGIN
  IF EXISTS (SELECT 1 FROM information_schema.columns WHERE table_name = 'webinar_registrations' AND column_name = 'user_id' AND data_type != 'text') THEN
    ALTER TABLE public.webinar_registrations ALTER COLUMN user_id TYPE TEXT USING user_id::text;
  END IF;
END $$;

ALTER TABLE public.webinar_registrations
  ADD COLUMN IF NOT EXISTS payment_status TEXT DEFAULT 'free' CHECK (payment_status IN ('pending', 'paid', 'free'));

-- 3. Enhanced RLS Policies
ALTER TABLE public.webinars ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.webinar_registrations ENABLE ROW LEVEL SECURITY;

-- Drop ALL existing policies on webinars and webinar_registrations dynamically
-- (avoids missing policies that cause uuid=text errors during RLS evaluation)
DO $$
DECLARE
  pol record;
BEGIN
  FOR pol IN SELECT policyname FROM pg_policies WHERE tablename = 'webinars'
  LOOP
    EXECUTE format('DROP POLICY IF EXISTS %I ON public.webinars', pol.policyname);
  END LOOP;
  FOR pol IN SELECT policyname FROM pg_policies WHERE tablename = 'webinar_registrations'
  LOOP
    EXECUTE format('DROP POLICY IF EXISTS %I ON public.webinar_registrations', pol.policyname);
  END LOOP;
END $$;

-- Webinar Policies
CREATE POLICY "Webinars are viewable by everyone" 
  ON public.webinars FOR SELECT 
  USING (status != 'draft' OR (auth.uid()::text IN (SELECT id::text FROM public.users WHERE role IN ('admin', 'super_admin'))));

CREATE POLICY "Admins can manage webinars" 
  ON public.webinars FOR ALL 
  TO authenticated 
  USING ((SELECT role FROM public.users WHERE id::text = auth.uid()::text) IN ('admin', 'super_admin'))
  WITH CHECK ((SELECT role FROM public.users WHERE id::text = auth.uid()::text) IN ('admin', 'super_admin'));

-- Registration Policies
CREATE POLICY "Users can view own registrations" 
  ON public.webinar_registrations FOR SELECT 
  TO authenticated 
  USING (auth.uid()::text = user_id);

CREATE POLICY "Users can register themselves" 
  ON public.webinar_registrations FOR INSERT 
  TO authenticated 
  WITH CHECK (auth.uid()::text = user_id);

CREATE POLICY "Admins can view and manage all registrations" 
  ON public.webinar_registrations FOR ALL 
  TO authenticated 
  USING ((SELECT role FROM public.users WHERE id::text = auth.uid()::text) IN ('admin', 'super_admin'))
  WITH CHECK ((SELECT role FROM public.users WHERE id::text = auth.uid()::text) IN ('admin', 'super_admin'));

-- 4. Registry Count Privacy (Optional Server-side enforcement)
-- Note: Registry counts should be fetched via a secure RPC or filtered in the frontend.
