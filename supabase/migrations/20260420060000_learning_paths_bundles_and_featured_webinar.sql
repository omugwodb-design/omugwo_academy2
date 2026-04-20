-- Migration: Learning Paths Bundles & Featured Webinars
-- Date: 2026-04-20

-- 1. Upgrade learning_paths for bundling
ALTER TABLE public.learning_paths
    ADD COLUMN IF NOT EXISTS is_bundle BOOLEAN DEFAULT FALSE,
    ADD COLUMN IF NOT EXISTS price DECIMAL(10,2) DEFAULT 0,
    ADD COLUMN IF NOT EXISTS original_price DECIMAL(10,2);

-- 2. Upgrade webinars for mega menu highlighting
ALTER TABLE public.webinars
    ADD COLUMN IF NOT EXISTS is_featured_in_menu BOOLEAN DEFAULT FALSE;

-- Ensure only one webinar is featured at a time (optional but good practice for menu)
-- We can enforce this via a partial unique index if desired, but simple toggle is fine for now.

-- 3. Update RLS policies for new columns
-- No changes needed as they are handled by the same table-level policies.
