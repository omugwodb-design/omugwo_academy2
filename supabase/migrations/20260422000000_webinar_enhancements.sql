-- Migration: Webinar Enhancements
-- Date: 2026-04-22
-- Objective: Add featured flag and meeting links for better webinar management.

-- 1. Add is_featured to webinars
ALTER TABLE public.webinars
    ADD COLUMN IF NOT EXISTS is_featured BOOLEAN DEFAULT FALSE;

-- 2. Add meeting_link for live sessions
ALTER TABLE public.webinars
    ADD COLUMN IF NOT EXISTS meeting_link TEXT;

-- 3. Add attended column to registrations if missing
ALTER TABLE public.webinar_registrations
    ADD COLUMN IF NOT EXISTS attended BOOLEAN DEFAULT FALSE;

-- 4. Enable RLS for new columns (usually handled by existing policies, but good to check)
-- No explicit permission changes needed since 'Admins can manage webinars' is sudah ALL.
