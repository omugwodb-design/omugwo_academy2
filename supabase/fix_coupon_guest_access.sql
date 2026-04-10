-- Fix: Allow guest/unauthenticated users to validate coupons during checkout
-- The current policy only allows authenticated users to read coupons

-- Drop existing policies to avoid conflicts
DROP POLICY IF EXISTS "Authenticated can read active coupons" ON public.coupons;
DROP POLICY IF EXISTS "Anyone can read active coupons" ON public.coupons;

-- Create a new policy that allows anyone to read active coupons
-- This is safe because we only expose active coupons and the code field is not sensitive
CREATE POLICY "Anyone can read active coupons" ON public.coupons
  FOR SELECT
  USING (is_active = true);

NOTIFY pgrst, 'reload schema';
