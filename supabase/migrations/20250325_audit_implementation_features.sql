-- ============================================================================
-- MIGRATION: Enhanced Features for Audit Implementation
-- Adds tables for video progress tracking, webinar streaming, and community
-- ============================================================================

BEGIN;

-- ============================================================================
-- 1. WEBINAR ENHANCEMENT TABLES
-- ============================================================================

-- Webinar engagement tracking (viewer attendance, chat activity, etc.)
CREATE TABLE IF NOT EXISTS webinar_engagement (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    webinar_id UUID NOT NULL REFERENCES public.webinars(id) ON DELETE CASCADE,
    user_id TEXT NOT NULL REFERENCES public.users(id) ON DELETE CASCADE,
    joined_at TIMESTAMPTZ DEFAULT NOW(),
    left_at TIMESTAMPTZ,
    chat_messages_count INTEGER DEFAULT 0,
    poll_responses_count INTEGER DEFAULT 0,
    q_submitted BOOLEAN DEFAULT FALSE,
    UNIQUE(webinar_id, user_id)
);

-- Webinar chat messages
CREATE TABLE IF NOT EXISTS webinar_chat_messages (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    webinar_id UUID NOT NULL REFERENCES public.webinars(id) ON DELETE CASCADE,
    user_id TEXT NOT NULL REFERENCES public.users(id) ON DELETE CASCADE,
    message TEXT NOT NULL,
    is_host BOOLEAN DEFAULT FALSE,
    is_pinned BOOLEAN DEFAULT FALSE,
    reply_to_id UUID REFERENCES public.webinar_chat_messages(id) ON DELETE SET NULL,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Webinar polls
CREATE TABLE IF NOT EXISTS webinar_polls (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    webinar_id UUID NOT NULL REFERENCES public.webinars(id) ON DELETE CASCADE,
    question TEXT NOT NULL,
    options JSONB NOT NULL DEFAULT '[]',
    is_active BOOLEAN DEFAULT FALSE,
    is_multiple_choice BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    ended_at TIMESTAMPTZ
);

-- Webinar poll responses
CREATE TABLE IF NOT EXISTS webinar_poll_responses (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    poll_id UUID NOT NULL REFERENCES public.webinar_polls(id) ON DELETE CASCADE,
    user_id TEXT NOT NULL REFERENCES public.users(id) ON DELETE CASCADE,
    selected_options INTEGER[] NOT NULL,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    UNIQUE(poll_id, user_id)
);

-- Add Mux streaming fields to webinars table
ALTER TABLE public.webinars 
    ADD COLUMN IF NOT EXISTS mux_live_stream_id TEXT,
    ADD COLUMN IF NOT EXISTS mux_playback_id TEXT,
    ADD COLUMN IF NOT EXISTS mux_stream_key TEXT,
    ADD COLUMN IF NOT EXISTS stream_status TEXT DEFAULT 'idle' CHECK (stream_status IN ('idle', 'active', 'disabled')),
    ADD COLUMN IF NOT EXISTS recording_url TEXT,
    ADD COLUMN IF NOT EXISTS recording_ready_at TIMESTAMPTZ;

-- ============================================================================
-- 2. COMMUNITY ENHANCEMENT TABLES
-- ============================================================================

-- Add likes table for comments (if not exists)
CREATE TABLE IF NOT EXISTS community_comment_likes (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    comment_id UUID NOT NULL REFERENCES public.community_comments(id) ON DELETE CASCADE,
    user_id TEXT NOT NULL REFERENCES public.users(id) ON DELETE CASCADE,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    UNIQUE(comment_id, user_id)
);

-- Notifications system
CREATE TABLE IF NOT EXISTS notifications (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id TEXT NOT NULL REFERENCES public.users(id) ON DELETE CASCADE,
    type TEXT NOT NULL, -- 'comment_reply', 'post_like', 'mention', 'webinar_reminder', 'webinar_starting'
    title TEXT NOT NULL,
    content TEXT,
    link TEXT,
    is_read BOOLEAN DEFAULT FALSE,
    source_id UUID, -- ID of the source (post, comment, webinar, etc.)
    source_type TEXT, -- 'post', 'comment', 'webinar', 'course'
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Direct messages
CREATE TABLE IF NOT EXISTS direct_messages (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    sender_id TEXT NOT NULL REFERENCES public.users(id) ON DELETE CASCADE,
    recipient_id TEXT NOT NULL REFERENCES public.users(id) ON DELETE CASCADE,
    content TEXT NOT NULL,
    is_read BOOLEAN DEFAULT FALSE,
    read_at TIMESTAMPTZ,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Post reports (for moderation)
CREATE TABLE IF NOT EXISTS community_reports (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    reporter_id TEXT NOT NULL REFERENCES public.users(id) ON DELETE CASCADE,
    post_id UUID REFERENCES public.community_posts(id) ON DELETE CASCADE,
    comment_id UUID REFERENCES public.community_comments(id) ON DELETE CASCADE,
    reason TEXT NOT NULL,
    description TEXT,
    status TEXT DEFAULT 'pending' CHECK (status IN ('pending', 'reviewed', 'resolved', 'dismissed')),
    reviewed_by TEXT REFERENCES public.users(id) ON DELETE SET NULL,
    reviewed_at TIMESTAMPTZ,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Add notification preferences to users
ALTER TABLE public.users 
    ADD COLUMN IF NOT EXISTS notification_preferences JSONB DEFAULT '{
        "email_comment_replies": true,
        "email_post_likes": false,
        "email_mentions": true,
        "email_webinar_reminders": true,
        "push_enabled": true
    }'::jsonb;

-- ============================================================================
-- 3. COURSE ENHANCEMENT TABLES
-- ============================================================================

-- Course prerequisites
CREATE TABLE IF NOT EXISTS course_prerequisites (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    course_id UUID NOT NULL REFERENCES public.courses(id) ON DELETE CASCADE,
    prerequisite_course_id UUID NOT NULL REFERENCES public.courses(id) ON DELETE CASCADE,
    is_required BOOLEAN DEFAULT TRUE,
    min_completion_percentage INTEGER DEFAULT 100,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    UNIQUE(course_id, prerequisite_course_id)
);

-- Module drip scheduling
ALTER TABLE public.modules 
    ADD COLUMN IF NOT EXISTS release_date TIMESTAMPTZ,
    ADD COLUMN IF NOT EXISTS release_after_days INTEGER, -- Days after enrollment
    ADD COLUMN IF NOT EXISTS release_based_on_module_id UUID REFERENCES public.modules(id) ON DELETE SET NULL;

-- Lesson discussion/comments
CREATE TABLE IF NOT EXISTS lesson_discussions (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    lesson_id UUID NOT NULL REFERENCES public.lessons(id) ON DELETE CASCADE,
    user_id TEXT NOT NULL REFERENCES public.users(id) ON DELETE CASCADE,
    parent_id UUID REFERENCES public.lesson_discussions(id) ON DELETE CASCADE,
    content TEXT NOT NULL,
    timestamp_seconds INTEGER, -- For video timestamp-based discussions
    is_instructor_note BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Assignment submissions
CREATE TABLE IF NOT EXISTS assignment_submissions (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    lesson_id UUID NOT NULL REFERENCES public.lessons(id) ON DELETE CASCADE,
    user_id TEXT NOT NULL REFERENCES public.users(id) ON DELETE CASCADE,
    course_id UUID NOT NULL REFERENCES public.courses(id) ON DELETE CASCADE,
    content TEXT,
    attachments JSONB DEFAULT '[]',
    submitted_at TIMESTAMPTZ DEFAULT NOW(),
    status TEXT DEFAULT 'submitted' CHECK (status IN ('submitted', 'reviewing', 'graded', 'returned')),
    grade INTEGER,
    max_grade INTEGER,
    feedback TEXT,
    graded_by TEXT REFERENCES public.users(id) ON DELETE SET NULL,
    graded_at TIMESTAMPTZ,
    UNIQUE(lesson_id, user_id)
);

-- ============================================================================
-- 4. INDEXES
-- ============================================================================

-- Webinar indexes
CREATE INDEX IF NOT EXISTS idx_webinar_engagement_webinar_id ON public.webinar_engagement(webinar_id);
CREATE INDEX IF NOT EXISTS idx_webinar_engagement_user_id ON public.webinar_engagement(user_id);
CREATE INDEX IF NOT EXISTS idx_webinar_chat_messages_webinar_id ON public.webinar_chat_messages(webinar_id);
CREATE INDEX IF NOT EXISTS idx_webinar_chat_messages_created_at ON public.webinar_chat_messages(created_at);
CREATE INDEX IF NOT EXISTS idx_webinar_polls_webinar_id ON public.webinar_polls(webinar_id);

-- Notification indexes
CREATE INDEX IF NOT EXISTS idx_notifications_user_id ON public.notifications(user_id);
CREATE INDEX IF NOT EXISTS idx_notifications_unread ON public.notifications(user_id, is_read) WHERE is_read = FALSE;
CREATE INDEX IF NOT EXISTS idx_notifications_created_at ON public.notifications(created_at DESC);

-- Direct messages indexes
CREATE INDEX IF NOT EXISTS idx_direct_messages_sender ON public.direct_messages(sender_id);
CREATE INDEX IF NOT EXISTS idx_direct_messages_recipient ON public.direct_messages(recipient_id);
CREATE INDEX IF NOT EXISTS idx_direct_messages_conversation ON public.direct_messages(sender_id, recipient_id);
CREATE INDEX IF NOT EXISTS idx_direct_messages_unread ON public.direct_messages(recipient_id, is_read) WHERE is_read = FALSE;

-- Community indexes
CREATE INDEX IF NOT EXISTS idx_comment_likes_comment_id ON public.community_comment_likes(comment_id);
CREATE INDEX IF NOT EXISTS idx_community_reports_status ON public.community_reports(status);

-- Course indexes
CREATE INDEX IF NOT EXISTS idx_course_prerequisites_course ON public.course_prerequisites(course_id);
CREATE INDEX IF NOT EXISTS idx_lesson_discussions_lesson ON public.lesson_discussions(lesson_id);
CREATE INDEX IF NOT EXISTS idx_assignment_submissions_lesson ON public.assignment_submissions(lesson_id);
CREATE INDEX IF NOT EXISTS idx_assignment_submissions_user ON public.assignment_submissions(user_id);

-- ============================================================================
-- 5. RLS POLICIES
-- ============================================================================

-- Enable RLS on new tables
ALTER TABLE public.webinar_engagement ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.webinar_chat_messages ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.webinar_polls ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.webinar_poll_responses ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.notifications ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.direct_messages ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.community_comment_likes ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.community_reports ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.course_prerequisites ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.lesson_discussions ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.assignment_submissions ENABLE ROW LEVEL SECURITY;

-- Webinar engagement policies
CREATE POLICY webinar_engagement_own ON public.webinar_engagement
    FOR SELECT USING (user_id = auth.uid()::text OR 
        EXISTS (SELECT 1 FROM public.webinars w WHERE w.id = webinar_id AND 
            EXISTS (SELECT 1 FROM public.users WHERE id = auth.uid()::text AND role IN ('admin', 'instructor'))));

-- Webinar chat policies
CREATE POLICY webinar_chat_view ON public.webinar_chat_messages
    FOR SELECT USING (EXISTS (SELECT 1 FROM public.webinar_registrations wr 
        WHERE wr.webinar_id = webinar_chat_messages.webinar_id AND wr.user_id = auth.uid()::text));

CREATE POLICY webinar_chat_insert ON public.webinar_chat_messages
    FOR INSERT WITH CHECK (user_id = auth.uid()::text AND EXISTS (SELECT 1 FROM public.webinar_registrations wr 
        WHERE wr.webinar_id = webinar_chat_messages.webinar_id AND wr.user_id = auth.uid()::text));

-- Notification policies
CREATE POLICY notifications_own ON public.notifications
    FOR ALL USING (user_id = auth.uid()::text);

-- Direct message policies
CREATE POLICY direct_messages_participant ON public.direct_messages
    FOR SELECT USING (sender_id = auth.uid()::text OR recipient_id = auth.uid()::text);

CREATE POLICY direct_messages_insert ON public.direct_messages
    FOR INSERT WITH CHECK (sender_id = auth.uid()::text);

CREATE POLICY direct_messages_update ON public.direct_messages
    FOR UPDATE USING (recipient_id = auth.uid()::text) WITH CHECK (recipient_id = auth.uid()::text);

-- Community comment likes policies
CREATE POLICY comment_likes_own ON public.community_comment_likes
    FOR ALL USING (user_id = auth.uid()::text);

-- Community reports policies
CREATE POLICY community_reports_admin ON public.community_reports
    FOR ALL USING (EXISTS (SELECT 1 FROM public.users WHERE id = auth.uid()::text AND role = 'admin'));

CREATE POLICY community_reports_reporter ON public.community_reports
    FOR SELECT USING (reporter_id = auth.uid()::text);

CREATE POLICY community_reports_insert ON public.community_reports
    FOR INSERT WITH CHECK (reporter_id = auth.uid()::text);

-- Course prerequisites policies
CREATE POLICY course_prerequisites_view ON public.course_prerequisites
    FOR SELECT USING (true);

CREATE POLICY course_prerequisites_admin ON public.course_prerequisites
    FOR ALL USING (EXISTS (SELECT 1 FROM public.users WHERE id = auth.uid()::text AND role IN ('admin', 'instructor')));

-- Lesson discussions policies
DO $$
BEGIN
    DROP POLICY IF EXISTS lesson_discussions_view ON public.lesson_discussions;
    CREATE POLICY lesson_discussions_view ON public.lesson_discussions
        FOR SELECT USING (EXISTS (SELECT 1 FROM public.enrollments e 
            JOIN public.lessons l ON l.id = lesson_discussions.lesson_id
            JOIN public.modules m ON m.id = l.module_id
            WHERE m.course_id = e.course_id AND e.user_id = auth.uid()::text));
EXCEPTION WHEN others THEN
    RAISE NOTICE 'Could not create lesson_discussions_view policy: %', SQLERRM;
END $$;

DO $$
BEGIN
    DROP POLICY IF EXISTS lesson_discussions_insert ON public.lesson_discussions;
    CREATE POLICY lesson_discussions_insert ON public.lesson_discussions
        FOR INSERT WITH CHECK (user_id = auth.uid()::text);
EXCEPTION WHEN others THEN
    RAISE NOTICE 'Could not create lesson_discussions_insert policy: %', SQLERRM;
END $$;

DO $$
BEGIN
    DROP POLICY IF EXISTS lesson_discussions_own ON public.lesson_discussions;
    CREATE POLICY lesson_discussions_own ON public.lesson_discussions
        FOR UPDATE USING (user_id = auth.uid()::text);
EXCEPTION WHEN others THEN
    RAISE NOTICE 'Could not create lesson_discussions_own policy: %', SQLERRM;
END $$;

DO $$
BEGIN
    DROP POLICY IF EXISTS lesson_discussions_delete ON public.lesson_discussions;
    CREATE POLICY lesson_discussions_delete ON public.lesson_discussions
        FOR DELETE USING (user_id = auth.uid()::text OR 
            EXISTS (SELECT 1 FROM public.users WHERE id = auth.uid()::text AND role IN ('admin', 'instructor')));
EXCEPTION WHEN others THEN
    RAISE NOTICE 'Could not create lesson_discussions_delete policy: %', SQLERRM;
END $$;

-- Assignment submissions policies
DO $$
BEGIN
    DROP POLICY IF EXISTS assignment_submissions_student ON public.assignment_submissions;
    CREATE POLICY assignment_submissions_student ON public.assignment_submissions
        FOR SELECT USING (user_id = auth.uid()::text);
EXCEPTION WHEN others THEN
    RAISE NOTICE 'Could not create assignment_submissions_student policy: %', SQLERRM;
END $$;

DO $$
BEGIN
    DROP POLICY IF EXISTS assignment_submissions_insert ON public.assignment_submissions;
    CREATE POLICY assignment_submissions_insert ON public.assignment_submissions
        FOR INSERT WITH CHECK (user_id = auth.uid()::text AND EXISTS (SELECT 1 FROM public.enrollments e 
            WHERE e.course_id = assignment_submissions.course_id AND e.user_id = auth.uid()::text));
EXCEPTION WHEN others THEN
    RAISE NOTICE 'Could not create assignment_submissions_insert policy: %', SQLERRM;
END $$;

DO $$
BEGIN
    DROP POLICY IF EXISTS assignment_submissions_instructor ON public.assignment_submissions;
    CREATE POLICY assignment_submissions_instructor ON public.assignment_submissions
        FOR ALL USING (EXISTS (SELECT 1 FROM public.users u 
            JOIN public.courses c ON c.id = assignment_submissions.course_id 
            WHERE u.id = auth.uid()::text AND (u.role = 'admin' OR c.instructor_id = auth.uid()::text)));
EXCEPTION WHEN others THEN
    RAISE NOTICE 'Could not create assignment_submissions_instructor policy: %', SQLERRM;
END $$;

-- ============================================================================
-- 6. FUNCTIONS
-- ============================================================================

-- Function to increment comment count on posts
CREATE OR REPLACE FUNCTION increment_comment_count(post_id UUID)
RETURNS void AS $$
BEGIN
    UPDATE public.community_posts 
    SET comment_count = comment_count + 1,
        updated_at = NOW()
    WHERE id = post_id;
END;
$$ LANGUAGE plpgsql;

-- Function to increment chat message count
CREATE OR REPLACE FUNCTION increment_chat_count(webinar_id UUID, user_id TEXT)
RETURNS void AS $$
BEGIN
    UPDATE public.webinar_engagement 
    SET chat_messages_count = chat_messages_count + 1
    WHERE webinar_id = webinar_id AND user_id = user_id;
END;
$$ LANGUAGE plpgsql;

-- Function to create notification on comment reply
CREATE OR REPLACE FUNCTION notify_comment_reply()
RETURNS TRIGGER AS $$
DECLARE
    post_author_id TEXT;
    parent_author_id TEXT;
BEGIN
    -- Get the parent comment author
    IF NEW.parent_id IS NOT NULL THEN
        SELECT user_id INTO parent_author_id 
        FROM public.community_comments 
        WHERE id = NEW.parent_id;
        
        IF parent_author_id IS NOT NULL AND parent_author_id != NEW.user_id THEN
            INSERT INTO public.notifications (user_id, type, title, content, link, source_id, source_type)
            VALUES (
                parent_author_id,
                'comment_reply',
                'New reply to your comment',
                (SELECT LEFT(NEW.content, 100)),
                '/community?post=' || NEW.post_id || '&comment=' || NEW.id,
                NEW.id,
                'comment'
            );
        END IF;
    END IF;
    
    -- Get post author for post comments
    SELECT user_id INTO post_author_id FROM public.community_posts WHERE id = NEW.post_id;
    IF post_author_id IS NOT NULL AND post_author_id != NEW.user_id AND (NEW.parent_id IS NULL OR post_author_id != parent_author_id) THEN
        INSERT INTO public.notifications (user_id, type, title, content, link, source_id, source_type)
        VALUES (
            post_author_id,
            'post_comment',
            'New comment on your post',
            (SELECT LEFT(NEW.content, 100)),
            '/community?post=' || NEW.post_id || '&comment=' || NEW.id,
            NEW.id,
            'comment'
        );
    END IF;
    
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Trigger for comment notifications
DROP TRIGGER IF EXISTS comment_reply_notification ON public.community_comments;
CREATE TRIGGER comment_reply_notification
    AFTER INSERT ON public.community_comments
    FOR EACH ROW
    EXECUTE FUNCTION notify_comment_reply();

-- ============================================================================
-- 7. ANALYZE TABLES
-- ============================================================================

ANALYZE public.webinar_engagement;
ANALYZE public.webinar_chat_messages;
ANALYZE public.webinar_polls;
ANALYZE public.notifications;
ANALYZE public.direct_messages;
ANALYZE public.community_comment_likes;
ANALYZE public.community_reports;
ANALYZE public.course_prerequisites;
ANALYZE public.lesson_discussions;
ANALYZE public.assignment_submissions;

-- ============================================================================
-- MIGRATION COMPLETE
-- ============================================================================

COMMIT;
