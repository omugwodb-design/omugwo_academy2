# CEO Copy Rewrite — Implementation Plan

**Source:** `Omugwo Academy Website Copy Rewrites April2026.docx`
**Date:** 2026-04-30
**Status:** ⏸️ AWAITING APPROVAL — no code has been changed.

---

## Summary

The CEO document covers **8 pages**. Of those, the current site has **5 already routed** and is missing **3 entirely**:

| CEO doc page | Current route | Status |
|--------------|---------------|--------|
| 1. Homepage | `/` (`SmartHome` → `Home.tsx`) | Exists; partially aligned, mostly missing sections |
| 2. Our Founder (`/drmegor/`) | — | **MISSING — page does not exist** |
| 3. About Omugwo Academy (`/about/`) | `/about` (`About.tsx`) | Exists; **needs full rebuild** |
| 4. Service (`/service/`) | — | **MISSING — page does not exist** |
| 5. Courses (`/courses/`) | `/courses` (`Courses.tsx`) | Exists; needs new hero + role-based card section |
| 6. Blog (`/blog/`) | `/blog` (`Blog.tsx`) + `BlogPost.tsx` | Exists; needs new header + 7 category-based end-of-article CTAs |
| 7. Contact Us (`/contact-us/`) | `/contact` (`Contact.tsx`) | Exists; needs new heading, FAQ section, after-form note |
| 8. Meet Us (`/meet-us/`) | — | **MISSING — page does not exist** (CEO offers 3 options to choose from) |

Plus a global change: the **footer tagline** must be replaced.

---

## Detailed Page-by-Page Plan

### Page 1 — Homepage (`src/pages/Home.tsx`)

**What already matches the CEO copy:**
- ✅ Hero headline: "The first 40 days shape more than you think." (line 242)
- ✅ Subheadline: "When a mother is supported well in the early weeks…" (line 252)
- ✅ Primary CTA: "Explore Courses" (already linked to `/courses`)

**What needs to change:**

| # | Section | Action | Notes |
|---|---------|--------|-------|
| 1.1 | Top-right nav CTA | Remove "Join us" duplicate; keep one "Explore Courses" button | Edit `Header.tsx` / Navbar |
| 1.2 | Secondary hero CTA | Currently "Watch Free Masterclass" → CEO doc has only one CTA ("Explore Courses"). Confirm if we keep the Masterclass button or remove it | Decision needed |
| 1.3 | Welcome / Intro section | **NEW** — add a section titled *"A structured, medically grounded system of care for new families."* with the 3-paragraph body copy | Insert between hero and existing problem-solution section |
| 1.4 | "Imagine 2 Weeks From Now" section | **NEW** — heading *"Two weeks from now, this could look very different."* + 5 bullet points (cues, body healing, rhythm, partner, supported) | New `<section>` |
| 1.5 | Course Card section | **NEW or REPLACE** existing problem-solution — heading *"Postpartum is not a solo journey. Choose the path designed for your role."* with 3 cards: HEALING & NEW RHYTHMS (Moms), THE CONFIDENT PARTNER (Dads), SUPPORT WITHOUT OVERWHELM (Caregivers) | Each card links to its course |
| 1.6 | Lead Magnet section | **NEW** — *"Your First 40 Days: A Preparation Checklist"* heading + body + button "Send me the checklist." | Add before footer; wire to email platform; deliver checklist PDF |
| 1.7 | Footer tagline | Replace `"Modern postnatal education for African families…"` (line 89 of Footer.tsx) with *"Every mother deserves to be held. Every family deserves a strong start."* | One-line change |

**Files touched:** `src/pages/Home.tsx`, `src/components/layout/Header.tsx`, `src/components/layout/Footer.tsx`. New asset needed: First 40 Days Checklist PDF.

---

### Page 2 — Our Founder (`/drmegor/`) — **NEW PAGE**

The CEO doc says this page already has strong narrative content close to her voice, and only the opening, closing, and CTA section need rewrites. **But the route does not currently exist** — there's no `/drmegor` in `App.tsx`, no `DrMegor.tsx` in `src/pages/`.

**Plan:**

| Step | Action |
|------|--------|
| 2.1 | Confirm with user: does the founder content already live somewhere (e.g. embedded in About) or do we need it from scratch? |
| 2.2 | Create new file `src/pages/DrMegor.tsx` |
| 2.3 | Add route `<Route path="/drmegor" element={<DrMegor />} />` to `App.tsx` |
| 2.4 | Implement opening per CEO doc: category label "A Personal Story" + H2 *"I became a doctor before I became a mother. Only motherhood taught me what medicine could not."* |
| 2.5 | Insert/keep the existing personal narrative body (CEO says don't change it — needs to be sourced) |
| 2.6 | Replace the closing two paragraphs with the new ending *"Every society is ultimately built in the quiet spaces…"* |
| 2.7 | Move "Mark's Family" testimonial above the CTA section |
| 2.8 | Primary CTA button "Book a Consultation" → `https://learn.omugwoacademy.com/orderform` |
| 2.9 | Secondary text-link CTA "Not ready for a consultation? Explore the courses…" → `/courses` |
| 2.10 | Add link from About page and from header/footer if appropriate |

**Open question for the user:** Where does the current founder narrative live? If it's not anywhere yet, we'll need the body copy from Dr. Megor.

---

### Page 3 — About (`src/pages/About.tsx`) — **FULL REBUILD**

The CEO doc says all existing content is replaced. Current page has different headings ("Our Heritage, Your Future", value cards, team section). The new structure is:

1. Page heading: H1 *"About Omugwo Academy"*
2. **Section 1: The Problem** — Label "What We Saw" / Heading "Something has changed." + 3-paragraph body
3. **Section 2: The Science** — Label "The Science" / Heading "The early weeks after birth are not a recovery period…" + 3-paragraph body
4. **Section 3: The Tradition** — Label "The Wisdom We Recovered" / Heading "African families have understood this for generations." + 3-paragraph body
5. **Section 4: The Platform** — Label "The Platform" / Heading "Omugwo Academy is what we built in response." + 4-paragraph body
6. **Section 5: Who This Is For** — Label "Who We Serve" / Heading "If you are preparing to welcome a baby, this is for you." + 3-paragraph body
7. **Human Capital Callout block** — full-width warm-background callout: *"Postpartum care is not a luxury."* + body
8. **Mission statement** — Label + body
9. **Vision statement** — Label + body
10. **Page CTAs** — Primary button "Explore our courses" → `/courses`; Secondary text link "Read Dr. Megor's story" → `/drmegor`

**Implementation notes:**
- All prose, no bullet lists per CEO instruction
- Keep current page width, hero spacing, but swap content
- Remove `values` array, team section, Heritage/Future hero
- Need 1–2 supporting visuals (decision: keep current photography or sourcing new images?)

**Files touched:** `src/pages/About.tsx` (large rewrite — currently 329 lines, will likely be ~400 after rebuild).

---

### Page 4 — Service (`/service/`) — **NEW PAGE**

This is the consultation services page. It does not exist on the current site.

**Plan:**

| Step | Action |
|------|--------|
| 4.1 | Create `src/pages/Service.tsx` |
| 4.2 | Add route `<Route path="/service" element={<Service />} />` to `App.tsx` |
| 4.3 | Hero opening: H2 *"This is where we begin."* + 3-paragraph body |
| 4.4 | Three Pillars section: heading *"Three perspectives. One coherent approach."* + intro + 3 boxes (Medical Insight, Early Childhood Development, African Postpartum Wisdom) |
| 4.5 | Service Card 1: "Pregnancy & Postpartum Consultation" — full text from doc (needs PLACEHOLDER for duration/format/price) |
| 4.6 | Service Card 2: "Comprehensive Postpartum Preparation Plan" — full text from doc (needs PLACEHOLDER for duration/format/price) |
| 4.7 | Closing CTA: heading *"Every family's starting point is different…"* + button "Book a Consultation" → `https://learn.omugwoacademy.com/orderform` |
| 4.8 | Add link from header/footer Resources or Company section |

**Open question for the user:** What are the actual consultation durations and prices? CEO doc says these are placeholders.

---

### Page 5 — Courses (`src/pages/Courses.tsx`)

Current page is functional and reads from Supabase. CEO wants:

**What needs to change:**

| # | Section | Action |
|---|---------|--------|
| 5.1 | Page hero H1 | Replace with *"The preparation most families skip is the one that matters most."* |
| 5.2 | Subheadline | Replace with *"Labour has a plan. The early weeks after birth deserve one too…"* |
| 5.3 | Section heading above cards | *"Choose the path designed for your role."* + sub-text |
| 5.4 | Three role-based course cards | **NEW CURATED SECTION** — display the For Moms / For Dads / For Caregivers cards prominently, ABOVE the dynamic Supabase course grid. Each card has the formal title (HEALING & NEW RHYTHMS, etc.), subtitle, description, outcomes (PLACEHOLDER bullets), course details (PLACEHOLDER), and button |
| 5.5 | "Why Omugwo Academy" section | Add new section below cards: heading *"What makes these courses different."* + 3-paragraph body |
| 5.6 | Testimonials section | Add testimonials block with placeholder structure |

**Open question for the user:**
- The course-detail outcomes are PLACEHOLDER. We need real Module 2/3 outcomes per course
- The course details (X modules, X hours, price) — these should come from the existing courses table in Supabase if they're already populated; if not we need them
- The Caregivers course status — "live" or "coming soon"? If coming soon, we use a "Notify me when this launches" email capture instead of a Start button

**Files touched:** `src/pages/Courses.tsx`. Possibly new components: `RoleBasedCourseCards.tsx`.

---

### Page 6 — Blog (`src/pages/Blog.tsx` + `src/pages/BlogPost.tsx`)

**What needs to change:**

| # | Section | Action |
|---|---------|--------|
| 6.1 | Blog index page heading | Replace "Blogs" with *"Read. Understand. Return when you need to."* |
| 6.2 | Blog index intro paragraph | Add new intro below heading: *"Knowledge given at the right moment changes everything…"* |
| 6.3 | End-of-article CTA system | **NEW infrastructure** — wire a category-based CTA into `BlogPost.tsx` so the right CTA renders based on `post.category.slug` |

**Categories to support (from CEO doc):**
1. Postpartum Recovery → "Want structured support…" → Moms Course
2. Breastfeeding → "Breastfeeding is learned…" → Moms Course
3. Mental Health / Baby Blues / PPD → "You do not have to figure this out alone." → Consultation
4. Newborn Care → "Knowing your baby makes everything calmer." → Moms Course
5. For Dads → "Ready to show up well?" → Dads Course
6. African Traditions / Omugwo Culture → "The wisdom was always there…" → Courses or About
7. Pregnancy / Labour → "Preparation does not end at delivery." → First 40 Days Checklist

**Implementation:**
- Create `src/components/blog/EndOfArticleCTA.tsx` with category → CTA mapping
- Render at the bottom of every blog post
- Default fallback CTA if category isn't matched (e.g., generic "Explore Courses")

**Files touched:** `src/pages/Blog.tsx`, `src/pages/BlogPost.tsx`, new `EndOfArticleCTA.tsx`.

**Open question for the user:** Which slug values do the existing blog categories use in Supabase? We need to confirm they match (e.g., "postpartum-recovery", "breastfeeding", "mental-health"). The CEO doc mentions blog URL slugs are still broken — that's flagged as a separate technical issue.

---

### Page 7 — Contact (`src/pages/Contact.tsx`)

**What needs to change:**

| # | Section | Action |
|---|---------|--------|
| 7.1 | Page H1 | Replace "We're Here to Help" with *"Contact us"* |
| 7.2 | Subheading | Replace "Have questions about our courses…" with *"We read every message and respond within two business days."* |
| 7.3 | Sub-copy below subheading | Add *"If you are looking for a quick answer, the questions below cover the most common ones…"* |
| 7.4 | FAQ section | **NEW** — add "Common questions" heading + 5 FAQ entries (course access, diaspora, consultation booking, course retrieval, media/partnership) — full Q&A from CEO doc |
| 7.5 | Form field labels | Verify match: "Your name", "Your email address", "Your message" |
| 7.6 | Submit button | Confirm reads "Send message" |
| 7.7 | After-form note | Add *"We aim to respond within two business days. For urgent matters, you can also reach us via Instagram DM at @omugwoacademy."* below submit button |
| 7.8 | Route consideration | CEO doc references `/contact-us/` but current is `/contact` — keep `/contact` (already used everywhere); add `/contact-us` redirect |

**Files touched:** `src/pages/Contact.tsx`, `src/App.tsx` (redirect).

---

### Page 8 — Meet Us (`/meet-us/`) — **NEW PAGE**

The CEO doc offers **3 options**. **Decision required from the user** before implementation.

| Option | Recommended for | Page contents |
|--------|----------------|---------------|
| **A. Speaking & Media** | If Dr. Megor is active in conferences/media | H1 "Speaking, Media & Events" + topics list + past appearances (PLACEHOLDER) + CTA |
| **B. Team** | If platform has team beyond Dr. Megor | H1 "The People Behind Omugwo Academy" + intro + team member cards (PLACEHOLDER) |
| **C. Upcoming Events / Webinars** | If you run regular webinars | H1 "Find us here." + upcoming events (PLACEHOLDER) + email capture for notifications |

**Plan after option chosen:**
| Step | Action |
|------|--------|
| 8.1 | Create `src/pages/MeetUs.tsx` |
| 8.2 | Add route `<Route path="/meet-us" element={<MeetUs />} />` |
| 8.3 | Implement chosen option's content |
| 8.4 | Add nav link if needed |

**Note:** The current site already has a `/team` route and `/webinars` route. If the user chooses **Option B**, we may want to consolidate `/team` and `/meet-us`. If **Option C**, it overlaps with `/webinars`.

---

## Cross-Cutting Items

### Footer Tagline (Global)
File: `src/components/layout/Footer.tsx` line 89.
Change `"Modern postnatal education for African families. Bridging tradition and science for a healthier motherhood journey."` → `"Every mother deserves to be held. Every family deserves a strong start."`

### Navigation
- Remove duplicate "Join us" CTA in top-right (Header)
- Add nav links for new pages: `/drmegor`, `/service`, `/meet-us`
- Confirm `/courses` is the primary nav CTA

### Email Marketing Wiring
- Lead magnet (Home page) needs to deliver "Your First 40 Days: A Preparation Checklist" PDF on signup
- Wire to existing Resend integration (already in place — `/api/send-email.js`)
- Need the PDF asset itself

### Brand voice on existing pages already covered by other audits
- Encoding bugs (`â‚¦` → `₦`, etc.) already fixed in earlier passes
- Footer copyright `©` already fixed

---

## Open Questions for You Before We Implement

1. **`/drmegor/` page** — Does the founder narrative content already exist somewhere on the site (e.g., embedded inside About), or do we need to source it from Dr. Megor?
2. **Mark's Family testimonial** — Where does this live currently? Need to locate or get the copy.
3. **Service page placeholders** — What are the consultation durations and prices?
4. **Course outcomes placeholders** — Need real Module 2/3 specific outcomes for the For Moms and For Dads courses.
5. **Caregivers course status** — Live, or coming soon (use email capture)?
6. **First 40 Days Checklist PDF** — Does the asset exist? If not, we need it.
7. **Meet Us page** — Which of the 3 options (A: Speaking, B: Team, C: Events)?
8. **Hero secondary CTA on Home** — CEO doc only specifies "Explore Courses". Do we keep "Watch Free Masterclass" or remove it?
9. **About page imagery** — Keep current photography or commission new images?
10. **Blog category slugs** — Need to confirm Supabase `blog_categories.slug` values match the 7 CEO-defined categories (or map them).

---

## Suggested Implementation Order (after approval)

1. **Footer tagline** (1-line change, instant)
2. **Homepage** new sections (intro, "Imagine 2 weeks", role cards, lead magnet)
3. **Contact page** copy refresh + FAQ
4. **Courses page** copy refresh + role-based card section
5. **About page** full rebuild
6. **Blog page** header refresh + category-based end-of-article CTA system
7. **`/drmegor` page** (NEW) — once founder narrative is sourced
8. **`/service` page** (NEW) — once placeholder details are filled
9. **`/meet-us` page** (NEW) — once option (A/B/C) is chosen
10. **Navigation cleanup** — remove "Join us" duplicate, add new page links
11. **Lead magnet PDF wiring** — once PDF asset is delivered

---

## Out of Scope (per CEO note)

The CEO's "Final Note" calls out two things explicitly out of scope of the copy rewrite but flagged as the highest-priority technical tasks:

1. **Broken blog URL slugs** — needs separate investigation (already partially addressed in earlier audit but worth re-verifying)
2. **Email infrastructure** — already in place via Resend; the open item is verifying `omugwo.academy` DNS in the Resend dashboard so emails reach end users (flagged in earlier audit pass)

---

## What I Will NOT Do Until You Approve

- No source code edits to any of the 8 pages
- No new files created (`DrMegor.tsx`, `Service.tsx`, `MeetUs.tsx`)
- No route changes in `App.tsx`
- No footer tagline change
- No Supabase data changes

When you approve, I'll work through the 11-step order above and pause at each open question for your input. Ready when you are.
