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
  ADD COLUMN IF NOT EXISTS host_id UUID REFERENCES public.users(id) ON DELETE SET NULL,
  ADD COLUMN IF NOT EXISTS "type" TEXT DEFAULT 'live' CHECK ("type" IN ('live', 'recorded')),
  ADD COLUMN IF NOT EXISTS is_paid BOOLEAN DEFAULT FALSE,
  ADD COLUMN IF NOT EXISTS price DECIMAL(10,2) DEFAULT 0,
  ADD COLUMN IF NOT EXISTS status TEXT DEFAULT 'scheduled' CHECK (status IN ('draft', 'scheduled', 'live', 'completed')),
  ADD COLUMN IF NOT EXISTS slug TEXT UNIQUE;

-- Backfill slugs for existing webinars
UPDATE public.webinars SET slug = LOWER(REPLACE(title, ' ', '-')) WHERE slug IS NULL;
ALTER TABLE public.webinars ALTER COLUMN slug SET NOT NULL;

-- 2. Upgrade webinar_registrations table
ALTER TABLE public.webinar_registrations
  ADD COLUMN IF NOT EXISTS payment_status TEXT DEFAULT 'free' CHECK (payment_status IN ('pending', 'paid', 'free'));

-- 3. Enhanced RLS Policies
ALTER TABLE public.webinars ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.webinar_registrations ENABLE ROW LEVEL SECURITY;

-- Reset existing policies
DROP POLICY IF EXISTS "Webinars are publicly viewable" ON public.webinars;
DROP POLICY IF EXISTS "Allow admin full access to webinars" ON public.webinars;

-- Webniar Policies
DROP POLICY IF EXISTS "Webinars are viewable by everyone" ON public.webinars;
CREATE POLICY "Webinars are viewable by everyone" 
  ON public.webinars FOR SELECT 
  USING (status != 'draft' OR (auth.uid()::uuid IN (SELECT id::uuid FROM public.users WHERE role IN ('admin', 'super_admin'))));

DROP POLICY IF EXISTS "Admins can manage webinars" ON public.webinars;
CREATE POLICY "Admins can manage webinars" 
  ON public.webinars FOR ALL 
  TO authenticated 
  USING ((SELECT role FROM public.users WHERE id = auth.uid()::uuid) IN ('admin', 'super_admin'))
  WITH CHECK ((SELECT role FROM public.users WHERE id = auth.uid()::uuid) IN ('admin', 'super_admin'));

-- Registration Policies
DROP POLICY IF EXISTS "Users can view own webinar registrations" ON public.webinar_registrations;
DROP POLICY IF EXISTS "Admins can view all registrations" ON public.webinar_registrations;
DROP POLICY IF EXISTS "Users can view own registrations" ON public.webinar_registrations;
DROP POLICY IF EXISTS "Users can register themselves" ON public.webinar_registrations;
DROP POLICY IF EXISTS "Admins can view and manage all registrations" ON public.webinar_registrations;

CREATE POLICY "Users can view own registrations" 
  ON public.webinar_registrations FOR SELECT 
  TO authenticated 
  USING (auth.uid()::uuid = user_id::uuid);

CREATE POLICY "Users can register themselves" 
  ON public.webinar_registrations FOR INSERT 
  TO authenticated 
  WITH CHECK (auth.uid()::uuid = user_id::uuid);

CREATE POLICY "Admins can view and manage all registrations" 
  ON public.webinar_registrations FOR ALL 
  TO authenticated 
  USING ((SELECT role FROM public.users WHERE id = auth.uid()::uuid) IN ('admin', 'super_admin'))
  WITH CHECK ((SELECT role FROM public.users WHERE id = auth.uid()::uuid) IN ('admin', 'super_admin'));

-- 4. Registry Count Privacy (Optional Server-side enforcement)
-- Note: Registry counts should be fetched via a secure RPC or filtered in the frontend.
