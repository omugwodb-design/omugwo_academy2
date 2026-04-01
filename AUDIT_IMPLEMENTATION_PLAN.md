# Omugwo Academy - Comprehensive Module Audit & Implementation Plan

## Executive Summary

This document provides a thorough audit of four critical Omugwo Academy modules:
1. Website Builder / Course Sales Page Builder
2. Course Curriculum Builder & Interactive Course Viewer
3. Community Application
4. Webinar Application

Each module has been analyzed for:
- Current functionality status
- Backend database schema completeness
- Frontend component implementation
- Integration gaps
- Missing features
- Priority implementation roadmap

---

## 1. WEBSITE BUILDER / COURSE SALES PAGE BUILDER

### Current State Analysis

#### What Exists:
**Frontend (`src/core/sitebuilder/`)**
- Complete drag-and-drop site builder with canvas, sidebars, and device preview
- 57+ pre-built block types including:
  - Hero blocks (cinematic, luxury, minimalist, playful, scientific, tech)
  - Course curriculum blocks
  - Course overview blocks
  - Testimonials, pricing, CTA blocks
  - Newsletter, contact, footer blocks
  - Webinar registration blocks
  - Community discussion blocks
- Template system with multiple layouts:
  - Course sales templates (`course-sales-templates.ts` - 39KB)
  - Course layout templates (`course-layout-templates.ts` - 31KB)
  - Website templates (`templates.ts` - 49KB)
- Version history modal
- Device context for responsive preview
- Editor store with undo/redo

**Database Schema**
- `site_pages` table exists (inferred from editor-store.ts)
- `site_blocks` table structure
- Support for draft vs published states

### Key Distinctions

| Feature | Website Builder | Course Sales Page Builder |
|---------|-----------------|---------------------------|
| Purpose | General site pages | Course-specific landing pages |
| Templates | General (home, about, contact) | Course-optimized (curriculum, pricing, testimonials) |
| Blocks | All 57+ blocks | Course-focused subset |
| Layout Templates | 12+ layouts | 10+ course-specific layouts |
| Integration | Site navigation | Direct course purchase integration |

### Critical Gaps Identified

#### HIGH PRIORITY
1. **No Page Publishing Workflow**
   - Missing: Scheduled publishing, A/B testing for sales pages
   - Impact: Can't optimize conversion rates

2. **Missing Analytics Integration**
   - No event tracking on block interactions
   - No conversion tracking per template
   - Missing: Heat map integration

3. **No SEO Management**
   - Schema exists (`seo_title`, `seo_description`, `seo_image`) but no:
   - Meta tag generation
   - Open Graph optimization
   - Sitemap generation

4. **Template Personalization Missing**
   - No dynamic content based on user segments
   - No localization support
   - Missing: Personalized pricing display

#### MEDIUM PRIORITY
5. **Limited Block Customization**
   - No custom CSS injection
   - No advanced animation controls
   - Missing: Custom font uploads

6. **No Collaboration Features**
   - No multi-user editing
   - No approval workflow
   - Missing: Comments on designs

### Implementation Priority for Website Builder

**Phase 1 (Immediate - Week 1)**
- [ ] Add SEO meta tag generation to renderer
- [ ] Implement analytics event tracking on all CTA blocks
- [ ] Create sitemap.xml generation endpoint

**Phase 2 (Short-term - Weeks 2-3)**
- [ ] Build A/B testing framework for sales pages
- [ ] Add scheduled publishing with cron job
- [ ] Implement template personalization hooks

**Phase 3 (Medium-term - Month 2)**
- [ ] Add custom CSS injection capability
- [ ] Build collaboration features (comments, approvals)

---

## 2. COURSE CURRICULUM BUILDER & INTERACTIVE COURSE VIEWER

### Current State Analysis

#### What Exists:
**Backend (`src/core/lms/lms-service.ts`)**
- Full CRUD for courses, modules, lessons
- Quiz management with questions
- Enrollment tracking
- Lesson progress tracking
- Certificate generation

**Frontend Curriculum Builder (`src/pages/admin/AdminCourseEditor.tsx`)**
- Module/lesson CRUD
- Lesson type selection (video, text, quiz, assignment, PDF)
- Quiz builder with question types
- Drag-and-drop reordering (inferred)
- Block-based lesson editor integration
- Interactive lesson editor (scene-based)

**Frontend Course Viewer (`src/pages/course-layouts/`)**
- 12 different layout templates:
  - Cinematic, Cultural, Interactive, Luxury
  - Minimalist, Playful, Sales-focused
  - Scientific, Storytelling, Tech
  - App Dashboard layout
- Layout selection UI
- Shared components for all layouts

**Interactive Course Features**
- Scene-based interactive lessons (`InteractiveLessonEditor`)
- Lesson blocks system (`src/core/lms/lesson-blocks/`)
- Video, text, quiz, assignment, PDF support

### Critical Gaps Identified

#### HIGH PRIORITY - CRITICAL MISSING
1. **No Video Progress Tracking**
   - `video_duration_seconds` column exists in schema
   - `watch_time_seconds` tracked in `lesson_progress`
   - **BUT**: No actual video player integration with progress sync
   - **Missing**: Video completion percentage calculation

2. **Incomplete Interactive Lesson System**
   - Scene types defined but limited implementation
   - Missing: Branching scenarios, decision trees
   - No gamification elements (points, badges integration)
   - Missing: H5P content type integration

3. **No Assignment/Submission System**
   - `assignment` lesson type exists
   - **BUT**: No file upload for student submissions
   - No grading interface for instructors
   - Missing: Rubric-based grading

4. **Missing Discussion per Lesson**
   - No lesson-level comments/forum
   - Students can't ask questions per video
   - Missing: Instructor Q&A dashboard

#### MEDIUM PRIORITY
5. **Limited Quiz Features**
   - Basic multiple choice, true/false, short answer
   - **Missing**: 
     - Time limits enforcement
     - Question banks/randomization
     - Proctoring features
     - Detailed analytics per question

6. **No Prerequisite System**
   - Can't enforce module/lesson completion order
   - Missing: Drip content scheduling
   - No conditional content unlock

7. **Incomplete Note-Taking System**
   - `user_notes` table exists
   - **BUT**: No rich text editor for notes
   - Missing: Timestamp-based video annotations

### Implementation Priority for Course Builder

**Phase 1 (CRITICAL - Week 1)**
- [ ] Integrate video player with progress tracking (VideoJS or Plyr)
- [ ] Implement video completion percentage calculation
- [ ] Add lesson-level discussion/comments

**Phase 2 (Short-term - Weeks 2-3)**
- [ ] Build assignment submission system with file upload
- [ ] Create instructor grading dashboard
- [ ] Implement prerequisite/gating system

**Phase 3 (Month 2)**
- [ ] Enhance quiz with time limits and question banks
- [ ] Add drip content scheduling
- [ ] Implement rich note-taking with timestamps

---

## 3. COMMUNITY APPLICATION

### Current State Analysis

#### What Exists:
**Backend (`src/core/community/community-service.ts`)**
- Spaces management (CRUD)
- Posts with likes and comments
- Space membership (join/leave)
- Real-time subscriptions (inferred)
- Profile fetching (profiles + users tables)

**Database Schema**
```sql
community_spaces       - ✓ Complete
community_space_members - ✓ Complete  
community_posts        - ✓ Complete (with moderation fields)
community_comments     - ✓ Complete
community_likes        - ✓ Complete (table exists, service uses it)
```

**Frontend (`src/pages/Community.tsx`, `src/pages/community/`)**
- Space browser with icons
- Post creation with content
- Like/unlike functionality
- Comments (one level)
- Search posts
- Real-time updates (inferred from useCommunityData)

### Critical Gaps Identified

#### HIGH PRIORITY - CRITICAL MISSING
1. **Missing Nested Comments/Replies**
   - Schema supports `parent_id` in `community_comments`
   - **BUT**: UI only shows one level
   - Missing: Threaded discussion view

2. **No Moderation Dashboard**
   - Schema has `is_approved`, `is_hidden`, `is_locked` in posts
   - **BUT**: No admin interface to moderate
   - Missing: Report system, auto-moderation

3. **No Rich Content in Posts**
   - Only text content supported
   - **Missing**:
     - Image uploads in posts
     - Video embeds
     - File attachments
     - Polls/surveys
     - Rich text formatting

4. **No Notifications System**
   - No notification table/schema
   - **Missing**:
     - Reply notifications
     - Like notifications
     - Mention notifications (@username)
     - Space activity digest emails

#### MEDIUM PRIORITY
5. **No Direct Messaging**
   - No private messages between users
   - Missing: User-to-user chat

6. **Limited Space Features**
   - No space categories/tags
   - No space analytics
   - Missing: Featured posts, pinned posts UI

7. **No User Reputation System**
   - No karma/points system
   - Missing: Badges for community engagement
   - No user leaderboard

### Implementation Priority for Community

**Phase 1 (CRITICAL - Week 1)**
- [ ] Implement nested/threaded comments UI
- [ ] Add image upload to posts
- [ ] Create moderation dashboard for admins

**Phase 2 (Short-term - Weeks 2-3)**
- [ ] Build notification system (in-app + email)
- [ ] Add rich text editor to posts
- [ ] Implement polls/surveys in posts

**Phase 3 (Month 2)**
- [ ] Add direct messaging
- [ ] Create reputation/karma system
- [ ] Build space analytics dashboard

---

## 4. WEBINAR APPLICATION

### Current State Analysis

#### What Exists:
**Database Schema** (from `20260218000000_schema.sql`)
```sql
webinars                  - ✓ Basic structure
webinar_registrations     - ✓ Basic structure
```

**Frontend (`src/pages/webinars/WebinarSystem.tsx`)**
- Webinar listing with mock data
- Registration form (mock)
- Live webinar viewer UI
- Chat system (mock)
- Polls (mock)
- Screen sharing placeholder
- Attendee count display

**Frontend (`src/pages/admin/AdminWebinars.tsx`)**
- Webinar creation interface
- Webinar management
- Registration tracking

**Site Builder Blocks**
- `webinar-grid-block.tsx` - Display upcoming webinars
- `webinar-registration-block.tsx` - Registration form block

### Critical Gaps Identified

#### HIGH PRIORITY - CRITICAL MISSING
1. **No Live Streaming Integration**
   - UI exists but **no actual video streaming**
   - **Missing**:
     - RTMP/WebRTC integration (Mux, Cloudflare Stream, or AWS IVS)
     - Live chat with WebSockets
     - Screen sharing capability
     - Recording/auto-replay generation

2. **Incomplete Registration System**
   - Schema exists but **no automated workflows**
   - **Missing**:
     - Confirmation emails
     - Reminder emails (24hr, 1hr before)
     - Calendar invite generation (.ics files)
     - SMS reminders

3. **No Webinar Types Implementation**
   - Schema has `type` field (free, paid, members_only, cohort)
   - **BUT**: No payment integration for paid webinars
   - Missing: Member-only access control
   - Missing: Cohort-based webinar series

4. **No Analytics Dashboard**
   - Schema has `attended` boolean
   - **Missing**:
     - Attendance tracking
     - Engagement metrics (chat activity, poll participation)
     - Drop-off points
     - Conversion tracking (registration → attendance)

#### MEDIUM PRIORITY
5. **Missing Engagement Features**
   - Polls UI exists but not connected to backend
   - **Missing**:
     - Q&A management system
     - Raise hand feature
     - Breakout rooms
     - Whiteboard integration

6. **No Replay Management**
   - Schema has `video_url` for replay
   - **BUT**: No automated upload after live stream
   - Missing: Expiry date enforcement
   - Missing: Replay analytics

### Implementation Priority for Webinar

**Phase 1 (CRITICAL - Week 1-2)**
- [ ] Integrate video streaming provider (Mux or Cloudflare Stream)
- [ ] Implement WebSocket-based live chat
- [ ] Build automated email workflow (confirmation + reminders)

**Phase 2 (Short-term - Weeks 3-4)**
- [ ] Connect polls to backend with real-time results
- [ ] Add Q&A management system
- [ ] Implement attendance tracking

**Phase 3 (Month 2)**
- [ ] Build webinar analytics dashboard
- [ ] Add replay auto-upload and management
- [ ] Implement breakout rooms

---

## IMPLEMENTATION ROADMAP

### Week 1: Critical Fixes

#### Day 1-2: Course Video System
- Integrate VideoJS player with Supabase storage
- Implement video progress tracking
- Add video completion calculation

#### Day 3-4: Community Core
- Fix nested comments UI
- Add image upload to posts
- Create basic moderation panel

#### Day 5-7: Website Builder SEO
- Add meta tag generation to site renderer
- Implement analytics event tracking
- Create sitemap endpoint

### Week 2: Essential Features

#### Webinar Foundation
- Set up Mux/Cloudflare Stream account
- Implement basic live streaming
- Connect chat to WebSockets

#### Course Assignments
- Build file upload for student submissions
- Create instructor grading interface
- Add rubric support

### Week 3-4: Integration & Polish

- Payment integration for paid webinars
- Email automation for webinar reminders
- Prerequisite system for courses
- Notification system for community

### Month 2: Advanced Features

- A/B testing for sales pages
- Analytics dashboards (webinar, community)
- Gamification (course badges, community karma)
- H5P integration for interactive content

---

## DATABASE MIGRATIONS NEEDED

### Migration 1: Community Enhancements
```sql
-- Add notification tables
CREATE TABLE notifications (
    id UUID PRIMARY KEY,
    user_id TEXT REFERENCES users(id),
    type TEXT, -- 'comment', 'like', 'mention', 'webinar_reminder'
    content TEXT,
    is_read BOOLEAN DEFAULT FALSE,
    link TEXT,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Add direct messages
CREATE TABLE direct_messages (
    id UUID PRIMARY KEY,
    sender_id TEXT REFERENCES users(id),
    recipient_id TEXT REFERENCES users(id),
    content TEXT,
    is_read BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMPTZ DEFAULT NOW()
);
```

### Migration 2: Webinar Enhancements
```sql
-- Add email tracking
ALTER TABLE webinar_registrations ADD COLUMN confirmation_sent BOOLEAN DEFAULT FALSE;
ALTER TABLE webinar_registrations ADD COLUMN reminder_sent_24hr BOOLEAN DEFAULT FALSE;
ALTER TABLE webinar_registrations ADD COLUMN reminder_sent_1hr BOOLEAN DEFAULT FALSE;

-- Add webinar engagement tracking
CREATE TABLE webinar_engagement (
    id UUID PRIMARY KEY,
    webinar_id UUID REFERENCES webinars(id),
    user_id TEXT REFERENCES users(id),
    joined_at TIMESTAMPTZ,
    left_at TIMESTAMPTZ,
    chat_messages_count INTEGER DEFAULT 0,
    poll_responses_count INTEGER DEFAULT 0,
    q_submitted BOOLEAN DEFAULT FALSE
);
```

### Migration 3: Course Enhancements
```sql
-- Add prerequisites
CREATE TABLE course_prerequisites (
    id UUID PRIMARY KEY,
    course_id UUID REFERENCES courses(id),
    prerequisite_course_id UUID REFERENCES courses(id),
    is_required BOOLEAN DEFAULT TRUE
);

-- Add drip content scheduling
ALTER TABLE modules ADD COLUMN release_date TIMESTAMPTZ;
ALTER TABLE modules ADD COLUMN release_after_days INTEGER;
ALTER TABLE lessons ADD COLUMN release_date TIMESTAMPTZ;
```

---

## SUMMARY

All four modules have solid foundations but require critical integrations to be production-ready:

1. **Website Builder**: Needs SEO, analytics, and A/B testing for conversion optimization
2. **Course Builder**: Needs video progress tracking, assignment submissions, and prerequisites
3. **Community**: Needs nested comments, notifications, and rich content support
4. **Webinar**: Needs actual streaming integration, email automation, and analytics

Recommended immediate focus: Video tracking, community comments, webinar streaming.
