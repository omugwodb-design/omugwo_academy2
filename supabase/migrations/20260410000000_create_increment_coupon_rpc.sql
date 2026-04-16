-- Migration: Create atomic increment_coupon_usage RPC function
-- Prevents race condition when multiple users use the same coupon simultaneously

CREATE OR REPLACE FUNCTION public.increment_coupon_usage(coupon_id_input UUID)
RETURNS void
LANGUAGE plpgsql
SECURITY DEFINER
AS $$
BEGIN
  UPDATE public.coupons
  SET uses_total = uses_total + 1
  WHERE id = coupon_id_input;
END;
$$;

-- Also add missing columns to payments table if they don't exist
ALTER TABLE public.payments ADD COLUMN IF NOT EXISTS metadata JSONB DEFAULT '{}';
ALTER TABLE public.payments ADD COLUMN IF NOT EXISTS access_code TEXT;
ALTER TABLE public.payments ADD COLUMN IF NOT EXISTS verified_at TIMESTAMPTZ;
ALTER TABLE public.payments ADD COLUMN IF NOT EXISTS callback_url TEXT;

-- Add starts_at/expires_at to coupons if they don't exist (some migrations use valid_from/valid_until)
ALTER TABLE public.coupons ADD COLUMN IF NOT EXISTS starts_at TIMESTAMPTZ;
ALTER TABLE public.coupons ADD COLUMN IF NOT EXISTS expires_at TIMESTAMPTZ;

-- Backfill starts_at/expires_at from valid_from/valid_until if empty
UPDATE public.coupons
SET starts_at = valid_from
WHERE starts_at IS NULL AND valid_from IS NOT NULL;

UPDATE public.coupons
SET expires_at = valid_until
WHERE expires_at IS NULL AND valid_until IS NOT NULL;

-- Refresh schema cache
NOTIFY pgrst, 'reload schema';
