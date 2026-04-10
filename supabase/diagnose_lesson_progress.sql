-- Diagnostic: Check if lesson_progress and user_badges data exists for current user
-- Run this to see what's happening

-- 1. Get current auth user ID
SELECT 
  id as auth_user_id,
  id::text as auth_user_id_text,
  email
FROM auth.users
ORDER BY created_at DESC
LIMIT 1;

-- 2. Check lesson_progress for this user (bypass RLS as admin)
SELECT 
  lp.id,
  lp.user_id,
  lp.lesson_id,
  lp.is_completed,
  lp.completed_at
FROM public.lesson_progress lp
ORDER BY lp.updated_at DESC NULLS LAST
LIMIT 10;

-- 3. Check if there's a type mismatch
SELECT 
  lp.user_id as progress_user_id,
  au.id::text as auth_id_text,
  CASE WHEN lp.user_id = au.id::text THEN 'MATCH' ELSE 'NO MATCH' END as match_status
FROM public.lesson_progress lp
CROSS JOIN auth.users au
WHERE au.email = 'allyaddex@gmail.com'
LIMIT 5;

-- 4. Check user_badges
SELECT 
  ub.id,
  ub.user_id,
  ub.badge_id,
  b.name as badge_name
FROM public.user_badges ub
LEFT JOIN public.badges b ON b.id = ub.badge_id
LIMIT 10;
