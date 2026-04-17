-- Migration: Fix all missing columns for course analytics engine
-- Addresses column mismatches causing 400 errors on quiz_responses, enrollments, etc.

-- =============================================
-- 1. QUIZ_RESPONSES: Ensure completed_at column exists
--    (some early migrations used submitted_at instead)
-- =============================================
ALTER TABLE public.quiz_responses ADD COLUMN IF NOT EXISTS completed_at TIMESTAMPTZ DEFAULT NOW();
ALTER TABLE public.quiz_responses ADD COLUMN IF NOT EXISTS submitted_at TIMESTAMPTZ;

-- Backfill submitted_at from completed_at if empty
UPDATE public.quiz_responses
SET submitted_at = completed_at
WHERE submitted_at IS NULL AND completed_at IS NOT NULL;

-- Backfill completed_at from submitted_at if empty
UPDATE public.quiz_responses
SET completed_at = submitted_at
WHERE completed_at IS NULL AND submitted_at IS NOT NULL;

-- =============================================
-- 2. ENROLLMENTS: Add metadata column (for payment_id etc.)
--    Fix progress column naming
-- =============================================
ALTER TABLE public.enrollments ADD COLUMN IF NOT EXISTS metadata JSONB DEFAULT '{}';
ALTER TABLE public.enrollments ADD COLUMN IF NOT EXISTS progress DECIMAL(5,2) DEFAULT 0;

-- Add progress_percentage as alias column if code still references it
ALTER TABLE public.enrollments ADD COLUMN IF NOT EXISTS progress_percentage DECIMAL(5,2);

-- Backfill progress_percentage from progress
UPDATE public.enrollments SET progress_percentage = progress WHERE progress_percentage IS NULL AND progress IS NOT NULL;

-- Backfill progress from progress_percentage
UPDATE public.enrollments SET progress = progress_percentage WHERE progress IS NULL AND progress_percentage IS NOT NULL;

-- =============================================
-- 3. LESSONS: Ensure module_id column exists
--    (some migrations may have missed this)
-- =============================================
ALTER TABLE public.lessons ADD COLUMN IF NOT EXISTS module_id UUID REFERENCES public.modules(id) ON DELETE CASCADE;

-- =============================================
-- 4. QUIZZES: Ensure all analytics-relevant columns exist
-- =============================================
ALTER TABLE public.quizzes ADD COLUMN IF NOT EXISTS max_attempts INTEGER;
ALTER TABLE public.quizzes ADD COLUMN IF NOT EXISTS show_correct_answers BOOLEAN DEFAULT FALSE;
ALTER TABLE public.quizzes ADD COLUMN IF NOT EXISTS shuffle_options BOOLEAN DEFAULT FALSE;
ALTER TABLE public.quizzes ADD COLUMN IF NOT EXISTS shuffle_questions BOOLEAN DEFAULT FALSE;

-- =============================================
-- 5. COURSES: Ensure all analytics-relevant columns exist
-- =============================================
ALTER TABLE public.courses ADD COLUMN IF NOT EXISTS drip_config JSONB;
ALTER TABLE public.courses ADD COLUMN IF NOT EXISTS drip_type TEXT;

-- =============================================
-- 6. LESSON_PROGRESS: Ensure all columns exist
-- =============================================
ALTER TABLE public.lesson_progress ADD COLUMN IF NOT EXISTS last_position_seconds INTEGER DEFAULT 0;
ALTER TABLE public.lesson_progress ADD COLUMN IF NOT EXISTS updated_at TIMESTAMPTZ DEFAULT NOW();

-- =============================================
-- 7. PAYMENTS: Ensure metadata column exists
-- =============================================
ALTER TABLE public.payments ADD COLUMN IF NOT EXISTS metadata JSONB DEFAULT '{}';
ALTER TABLE public.payments ADD COLUMN IF NOT EXISTS access_code TEXT;
ALTER TABLE public.payments ADD COLUMN IF NOT EXISTS verified_at TIMESTAMPTZ;
ALTER TABLE public.payments ADD COLUMN IF NOT EXISTS callback_url TEXT;

-- =============================================
-- 8. COUPONS: Ensure starts_at/expires_at exist
-- =============================================
ALTER TABLE public.coupons ADD COLUMN IF NOT EXISTS starts_at TIMESTAMPTZ;
ALTER TABLE public.coupons ADD COLUMN IF NOT EXISTS expires_at TIMESTAMPTZ;

-- Backfill from valid_from/valid_until
UPDATE public.coupons SET starts_at = valid_from WHERE starts_at IS NULL AND valid_from IS NOT NULL;
UPDATE public.coupons SET expires_at = valid_until WHERE expires_at IS NULL AND valid_until IS NOT NULL;

-- =============================================
-- 9. INDEXES for analytics performance
-- =============================================
CREATE INDEX IF NOT EXISTS idx_enrollments_course_status ON public.enrollments(course_id, status);
CREATE INDEX IF NOT EXISTS idx_lesson_progress_lesson ON public.lesson_progress(lesson_id);
CREATE INDEX IF NOT EXISTS idx_quiz_responses_quiz ON public.quiz_responses(quiz_id);
CREATE INDEX IF NOT EXISTS idx_payments_course_status ON public.payments(course_id, status);
CREATE INDEX IF NOT EXISTS idx_quizzes_course ON public.quizzes(course_id);

-- =============================================
-- 10. RLS for admin analytics access
-- =============================================

-- Ensure admins can read all enrollments for analytics
DROP POLICY IF EXISTS "Admins can view all enrollments" ON public.enrollments;
CREATE POLICY "Admins can view all enrollments" ON public.enrollments
  FOR SELECT USING (
    EXISTS (SELECT 1 FROM public.users WHERE users.id::text = auth.uid()::text AND users.role IN ('admin', 'instructor', 'super_admin'))
  );

-- Ensure admins can read all lesson_progress for analytics
DROP POLICY IF EXISTS "Admins can view all lesson_progress" ON public.lesson_progress;
CREATE POLICY "Admins can view all lesson_progress" ON public.lesson_progress
  FOR SELECT USING (
    EXISTS (SELECT 1 FROM public.users WHERE users.id::text = auth.uid()::text AND users.role IN ('admin', 'instructor', 'super_admin'))
  );

-- Ensure admins can read all payments for analytics
DROP POLICY IF EXISTS "Admins can view all payments" ON public.payments;
CREATE POLICY "Admins can view all payments" ON public.payments
  FOR SELECT USING (
    EXISTS (SELECT 1 FROM public.users WHERE users.id::text = auth.uid()::text AND users.role IN ('admin', 'super_admin'))
  );

-- Ensure admins can read all quiz_responses for analytics
DROP POLICY IF EXISTS "Admins can manage quiz responses" ON public.quiz_responses;
CREATE POLICY "Admins can manage quiz responses" ON public.quiz_responses
  FOR ALL USING (
    EXISTS (SELECT 1 FROM public.users WHERE users.id::text = auth.uid()::text AND users.role IN ('admin', 'instructor', 'super_admin'))
  );

-- Refresh schema cache
NOTIFY pgrst, 'reload schema';
