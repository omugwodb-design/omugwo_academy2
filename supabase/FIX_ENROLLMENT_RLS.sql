-- Fix for Enrollment 403 Forbidden Error & Type Cast Issues
-- Adding missing INSERT and UPDATE policies for enrollments table

ALTER TABLE public.enrollments ENABLE ROW LEVEL SECURITY;

-- Allow users to enroll themselves
DROP POLICY IF EXISTS "Users can enroll themselves" ON public.enrollments;
CREATE POLICY "Users can enroll themselves" ON public.enrollments
  FOR INSERT WITH CHECK (auth.uid()::text = user_id);

-- Allow users to update their own progress/status
DROP POLICY IF EXISTS "Users can update own enrollments" ON public.enrollments;
CREATE POLICY "Users can update own enrollments" ON public.enrollments
  FOR UPDATE USING (auth.uid()::text = user_id);

-- Allow users to insert their own payments
DROP POLICY IF EXISTS "Users can insert own payments" ON public.payments;
CREATE POLICY "Users can insert own payments" ON public.payments
  FOR INSERT WITH CHECK (auth.uid()::text = user_id);

-- Allow users to update their own payments
DROP POLICY IF EXISTS "Users can update own payments" ON public.payments;
CREATE POLICY "Users can update own payments" ON public.payments
  FOR UPDATE USING (auth.uid()::text = user_id);

-- Ensure public users can view instructors/profiles needed for courses
DROP POLICY IF EXISTS "Public can view instructor profiles" ON public.users;
CREATE POLICY "Public can view instructor profiles" ON public.users
  FOR SELECT USING (role = 'instructor' OR role = 'admin');

-- Add policy for coupon_usages with explicit cast for TEXT columns
-- user_id in coupon_usages is defined as TEXT in some migrations
ALTER TABLE public.coupon_usages ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Users can insert own coupon usages" ON public.coupon_usages;
CREATE POLICY "Users can insert own coupon usages" ON public.coupon_usages
  FOR INSERT WITH CHECK (auth.uid()::text = user_id);

DROP POLICY IF EXISTS "Users can view own coupon usages" ON public.coupon_usages;
CREATE POLICY "Users can view own coupon usages" ON public.coupon_usages
  FOR SELECT USING (auth.uid()::text = user_id);
