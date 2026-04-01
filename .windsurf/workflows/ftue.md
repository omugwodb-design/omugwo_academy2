---
description: First Time User Experience - Guide for implementing user onboarding flows
---

# First Time User Experience (FTUE) Workflow

This workflow outlines how to implement and manage the first-time user experience for Omugwo Academy.

## Overview

The FTUE guides new users from registration through their first meaningful interaction with the platform, ensuring they understand key features and complete essential setup steps.

## User Onboarding Flow

### 1. Registration & Account Creation
- User completes signup form
- Email verification sent
- Account created in `auth.users` and `public.users` tables
- Welcome email triggered

### 2. Welcome Sequence
**Immediate (on first login):**
- Display welcome modal with platform overview
- Show personalized greeting with user's name
- Highlight key features (Courses, Community, Resources)

**Within 24 hours:**
- Send welcome email with:
  - Quick start guide
  - Recommended first course based on profile
  - Links to community/support

### 3. Profile Setup
**Required:**
- Name and profile photo
- Pregnancy/postpartum status
- Due date or baby's birth date (if applicable)
- Preferred learning topics

**Optional:**
- Partner/spouse information
- Previous children
- Specific concerns/questions

### 4. Course Recommendations
Based on profile data, recommend:
- **Expecting mothers**: "Essential Postnatal Care" + "Moms Masterclass"
- **New mothers (0-3 months)**: "Moms Masterclass" priority
- **Fathers/Partners**: "Partner Support Training"
- **Grandmothers/Family**: "Traditional Omugwo Practices"

### 5. First Lesson Experience
- Guide user to start their first lesson
- Show lesson player tutorial overlay:
  - How to navigate modules
  - Using interactive elements
  - Taking notes
  - Marking complete

### 6. Community Introduction
- Prompt to join community after first lesson
- Show featured discussions
- Highlight expert Q&A sessions

## Implementation

### Database Schema

```sql
-- User onboarding progress
CREATE TABLE user_onboarding (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE,
    step VARCHAR(50) NOT NULL,
    completed_at TIMESTAMP WITH TIME ZONE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- User preferences for recommendations
CREATE TABLE user_preferences (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE,
    role VARCHAR(50), -- 'expecting_mother', 'new_mother', 'father', 'grandmother', etc.
    due_date DATE,
    baby_birth_date DATE,
    topics_of_interest TEXT[],
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);
```

### Key Components

1. **WelcomeModal.tsx** - Initial welcome overlay
2. **OnboardingProgress.tsx** - Progress indicator component
3. **CourseRecommendations.tsx** - AI-powered suggestions
4. **LessonTutorial.tsx** - First-time lesson guidance

### API Endpoints

- `POST /api/onboarding/track` - Track step completion
- `GET /api/onboarding/progress` - Get user's onboarding status
- `GET /api/recommendations` - Get personalized course suggestions

## Success Metrics

Track these metrics to measure onboarding effectiveness:

1. **Completion Rate**: % users who complete all onboarding steps
2. **Time to First Lesson**: Average time from signup to starting first lesson
3. **First Course Completion**: % users who complete their first recommended course
4. **Community Join Rate**: % users who join community within first week
5. **7-Day Retention**: % users who return within 7 days

## A/B Testing Ideas

Test variations to optimize conversion:

1. **Welcome Email Timing**: Immediate vs. 1-hour delay
2. **Recommendation Algorithm**: Profile-based vs. popular courses
3. **Tutorial Style**: Interactive overlay vs. video walkthrough
4. **Incentive Structure**: Discount code vs. free mini-course

## Edge Cases

Handle these scenarios:

1. **Incomplete Onboarding**: Reminder emails for users who drop off
2. **Returning Inactive Users**: Simplified re-onboarding flow
3. **Multi-Role Users**: Mothers who are also healthcare professionals
4. **International Users**: Adjust for cultural differences in postnatal care

## Resources

- [User Onboarding Best Practices](https://example.com/onboarding-guide)
- [FTUE Analytics Dashboard](https://analytics.omugwo.com/ftue)
- [A/B Testing Framework](https://docs.omugwo.com/ab-testing)
