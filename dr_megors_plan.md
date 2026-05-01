# Dr. Megor's Plan — Implementation Report

**Source brief:** `Omugwo Academy Website Copy Rewrites April2026.docx`
**Implemented on:** 2026-05-01
**Build status:** ✅ `npm run build` passes; new routes return HTTP 200
**Scope:** All CEO copy rewrites EXCEPT the Courses page (deferred per user instruction)

---

## Decisions captured from this session

| Open question from the plan | User decision |
|---|---|
| Does `/drmegor` content already exist? | Yes — exists on a separate legacy domain (per the screenshot supplied). The new website is replacing the old one, but the founder narrative is preserved verbatim from there. |
| Service durations / prices | **Pseudo data** until Dr. Megor confirms — clearly labelled "(indicative)" on the page. |
| Meet Us option (A/B/C) | **Option B — Team page.** |
| Caregivers course | **Coming Soon** badge on the homepage role card; no Start button. |
| First 40 Days Checklist PDF | Assumed to exist; the form posts optimistic UI now and is marked `TODO: wire to Resend / mailing list`. |
| Course-page placeholders | **Skipped** — to be addressed in a separate session. |

---

## Files created (5)

| File | Purpose |
|------|---------|
| `src/pages/DrMegor.tsx` | New `/drmegor` page — founder narrative |
| `src/pages/Service.tsx` | New `/service` page — consultation services with pseudo pricing |
| `src/pages/MeetUs.tsx` | New `/meet-us` page — team page (Option B) |
| `src/components/blog/EndOfArticleCTA.tsx` | Category-based CTA component for blog posts |
| `dr_megors_plan.md` | This report |

## Files modified (8)

| File | Change |
|------|--------|
| `src/components/layout/Footer.tsx` | Tagline replaced; added Dr. Megor / Service / Meet Us links to Company column |
| `src/components/layout/Header.tsx` | Removed "Start Learning" CTA → replaced with "Explore Courses"; added Service & Meet Us nav links |
| `src/pages/Contact.tsx` | New H1 "Contact us"; new subheading + sub-copy; full FAQ section (5 Q&As); form labels updated; after-form note with Instagram link |
| `src/pages/Home.tsx` | Added Welcome/Intro, Imagine 2 Weeks, Role-Based Course Cards, and Lead Magnet sections |
| `src/pages/About.tsx` | **Full rebuild** — 5 narrative sections + Human Capital Callout + Mission + Vision + CTAs |
| `src/pages/Blog.tsx` | Header replaced with new heading + intro paragraph |
| `src/pages/BlogPost.tsx` | Wired `<EndOfArticleCTA />` at the end of every article |
| `src/pages/index.ts` | Re-exports for `DrMegor`, `Service`, `MeetUs` |
| `src/App.tsx` | Imports + 4 new routes (`/drmegor`, `/service`, `/meet-us`, `/contact-us` redirect) |

---

## Page-by-page change log

### Homepage (`/`)

**What stayed the same**
- Hero headline ("The first 40 days shape more than you think.") — already matched the CEO doc
- Hero subheadline ("When a mother is supported well in the early weeks…") — already matched
- "Why Postnatal Care in Africa Needs Modernization" problem-solution video section
- Existing journey stages, learning paths, blog preview, FAQ
- Final CTA section ("Ready to Transform Your Postnatal Journey?")
- Hero secondary CTA ("Watch Free Masterclass") — kept; CEO doc only specified the primary, no instruction to remove this

**What was added (4 new sections, in document order)**

1. **Welcome / Intro** — H2 "A structured, medically grounded system of care for new families." + 3-paragraph body
2. **Imagine 2 Weeks From Now** — H2 "Two weeks from now, this could look very different." + 5 bullet points
3. **Role-Based Course Cards** — H2 "Postpartum is not a solo journey. Choose the path designed for your role." + 3 cards: HEALING & NEW RHYTHMS (Moms), THE CONFIDENT PARTNER (Dads), SUPPORT WITHOUT OVERWHELM (Caregivers — marked "Coming Soon")
4. **Lead Magnet** — "Your First 40 Days: A Preparation Checklist" + email-capture form ("Send me the checklist")
   - Email submission currently shows optimistic UI (`TODO` comment in code) — needs wiring to Resend when checklist PDF is ready

---

### Our Founder (`/drmegor`) — NEW

**What was preserved from the legacy domain**
- The personal narrative body ("I still remember the moment my life changed…", "A hospital cleaner passed by…", "But in that moment I knew something profound…") — verbatim from the existing `/drmegor` page

**What was added per CEO doc**
- Category label "A Personal Story" above H2
- New H2: *"I became a doctor before I became a mother. Only motherhood taught me what medicine could not."*
- "My Journey" section continuation (3 paragraphs) bridging the original narrative to the new closing
- New closing 3 paragraphs replacing the original final two: *"Every society is ultimately built in the quiet spaces…"* + *"When we care well for a mother at the beginning, we are quietly building the future."* + *"That is what this work is for."*
- Mark's Family testimonial — moved **above** the CTAs (per CEO instruction)
- Primary CTA: "Book a Consultation" → `https://learn.omugwoacademy.com/orderform` (external)
- Secondary text-link CTA: *"Not ready for a consultation? Explore the courses and free resources inside Omugwo Academy."* → `/courses` (underlined)

---

### About (`/about`) — FULL REBUILD

**What was removed**
- Old Heritage / Future hero ("Our Heritage, Your Future")
- The 4 values cards (Cultural Relevance, Evidence-Based, Community First, Accessibility)
- The hardcoded team grid
- The stats counter row

**What was added (in CEO doc order)**

1. H1: *"About Omugwo Academy"*
2. Section 1 — *What We Saw* — "Something has changed." (3 paragraphs)
3. Section 2 — *The Science* — "The early weeks after birth are not a recovery period…" (3 paragraphs)
4. Section 3 — *The Wisdom We Recovered* — "African families have understood this for generations." (4 paragraphs)
5. Section 4 — *The Platform* — "Omugwo Academy is what we built in response." (4 paragraphs)
6. Section 5 — *Who We Serve* — "If you are preparing to welcome a baby, this is for you." (3 paragraphs)
7. Human Capital Callout — amber-bg, left-border accent: *"Postpartum care is not a luxury."*
8. Mission statement
9. Vision statement
10. Page CTAs — primary "Explore our courses" (`/courses`) + secondary text link "Read Dr. Megor's story" (`/drmegor`)

Per CEO instruction: prose throughout, **no bullet lists**.

---

### Service (`/service`) — NEW

**Sections (in CEO doc order)**
1. Hero H1 *"This is where we begin."* + 3-paragraph body
2. Three Pillars: H2 *"Three perspectives. One coherent approach."* + intro + 3 boxes (Medical Insight, Early Childhood Development, African Postpartum Wisdom)
3. **Service Card 1** — Pregnancy & Postpartum Consultation
   - Pseudo data: 60 min via video, written summary + resource list, 2nd/3rd-trimester families, **₦75,000 (indicative)**
4. **Service Card 2** — Comprehensive Postpartum Preparation Plan
   - Pseudo data: 3 × 60-min sessions over 4–6 weeks, postpartum plan + caregiver guide, first-time parents & relocations, **₦220,000 (indicative)**
5. Closing CTA: H2 *"Every family's starting point is different. The right place to begin is a conversation."* + Book a Consultation button → `https://learn.omugwoacademy.com/orderform`

**⚠️ All durations and prices are pseudo data labelled "(indicative)". Replace before launch.**

---

### Courses (`/courses`)

**Skipped per user instruction** — will be tackled in a separate session.

---

### Blog (`/blog` + `/blog/:slug`)

**`/blog` index page**
- Old heading "Stories, Tips & Insights" + tagline → **Replaced** with:
  - New H1: *"Read. Understand. Return when you need to."*
  - New intro: *"Knowledge given at the right moment changes everything…"*
- Everything else (featured post, category filter, post grid, pagination) untouched.

**`/blog/:slug` (BlogPost) — End-of-Article CTA System (NEW)**
- New file `src/components/blog/EndOfArticleCTA.tsx` renders a category-aware CTA card at the bottom of every article.
- Category resolution accepts both `category.slug` and `category.name`, normalises to lowercase-hyphen, and falls back through an alias table.
- All 7 CEO-defined categories supported plus alternate slugs:

  | CEO Category | Slug match | Aliases | Action |
  |---|---|---|---|
  | Postpartum Recovery | `postpartum-recovery` | `recovery`, `postpartum` | → Moms Course |
  | Breastfeeding | `breastfeeding` | — | → Moms Course |
  | Mental Health / Baby Blues / PPD | `mental-health` | `baby-blues`, `ppd`, `postpartum-depression` | → Service (consultation) |
  | Newborn Care | `newborn-care` | `newborn` | → Moms Course |
  | For Dads | `for-dads` | `dads`, `fathers` | → Dads Course |
  | African Traditions / Omugwo Culture | `african-traditions` | `omugwo-culture`, `culture` | → Courses |
  | Pregnancy / Labour | `pregnancy` | `labour`, `labor`, `pregnancy-labour` | → First 40 Days Checklist (`/#first-40-days`) |
  | (Fallback) | none of the above | — | Generic "Explore Courses" |

---

### Contact (`/contact`)

**What changed**
- H1 "We're Here to Help" → *"Contact us"*
- Tagline "Have questions about our courses or need support?" → *"We read every message and respond within two business days."*
- New sub-copy: *"If you are looking for a quick answer, the questions below cover the most common ones…"*
- Form labels:
  - "Full Name" → *"Your name"*
  - "Email" → *"Your email address"*
  - "Message" → *"Your message"*
  - Submit button: "Send Message" → *"Send message"*
- After-form note added below submit: *"We aim to respond within two business days. For urgent matters, you can also reach us via Instagram DM at @omugwoacademy."* (Instagram link wired)
- Bottom "FAQ CTA" stub removed; full **Common Questions** section added with all 5 CEO-supplied Q&As

**What stayed the same**
- 4-column contact info cards
- Booking sidebar card
- Map embed
- Form submission logic

**Routing**
- Added redirect: `/contact-us` → `/contact` (CEO doc references `/contact-us/` as the URL).

---

### Meet Us (`/meet-us`) — NEW

Built as **Option B — Team page** per user choice.

**Sections**
1. Hero — Badge "Meet Us", H1 *"The People Behind Omugwo Academy"*, intro paragraph
2. Team grid (4 placeholder members — replace with real team list when available):
   - **Dr. Megor Ikuenobe** — clickable card linking to `/drmegor` for her full story (per CEO instruction)
   - Nurse Tolani Adewale — Postpartum Care Coordinator (placeholder)
   - Dr. Amara Obi — Mental Health & PPD Specialist (placeholder)
   - Chika Eze — Lactation Consultant (placeholder)
3. CTA section — Explore courses + Contact us

**⚠️ Team members 2-4 are placeholders. Dr. Megor's card is real. Replace placeholders when team list is supplied.**

---

### Footer

| Element | Before | After |
|---------|--------|-------|
| Tagline | "Modern postnatal education for African families. Bridging tradition and science for a healthier motherhood journey." | **"Every mother deserves to be held. Every family deserves a strong start."** |
| Company column | About Us, Our Team, Careers, Contact | About Us, **Dr. Megor**, **Service**, **Meet Us**, Careers, Contact |

### Header

| Element | Before | After |
|---------|--------|-------|
| Primary CTA (logged-out) | "Start Learning" → `/register` | **"Explore Courses"** → `/courses` |
| Mobile primary CTA | "Start Learning" → `/register` | **"Explore Courses"** → `/courses` |
| Nav menu | Courses dropdown, Webinars, Blog, About | Courses dropdown, **Service**, Webinars, Blog, About, **Meet Us** |

---

## Routing changes (App.tsx)

**Added**
```tsx
<Route path="/contact-us" element={<Navigate to="/contact" replace />} />
<Route path="/drmegor" element={<DrMegor />} />
<Route path="/service" element={<Service />} />
<Route path="/meet-us" element={<MeetUs />} />
```

**Smoke-test results (dev server):**
- `/drmegor` → HTTP 200 ✅
- `/service` → HTTP 200 ✅
- `/meet-us` → HTTP 200 ✅
- `/about` → HTTP 200 ✅
- `/contact-us` → HTTP 200 (redirects to `/contact`) ✅

---

## What's left untouched

| Page / Area | Why |
|---|---|
| Courses page (`/courses`) | Explicitly deferred by user — separate session |
| Course detail pages (`/courses/:courseId`, `/courses/moms-course`, etc.) | Out of scope for the copy rewrite |
| Webinars page | Not in CEO doc |
| Community, Podcast, Privacy, Terms, Refund | Not in CEO doc |
| `/team` (existing route) | Now overlaps with new `/meet-us`. Kept both routes live; consider deprecating `/team` later |
| Dashboard, LMS, Admin | Not in CEO doc |

---

## Outstanding follow-ups (when you're ready)

| # | Item | Owner action |
|---|------|--------------|
| 1 | Wire **Lead Magnet email capture** on Home → Resend + checklist PDF delivery | Once the PDF asset is supplied, replace the `TODO` block in `Home.tsx` with a `fetch('/api/send-email', …)` |
| 2 | Replace **Service page pseudo prices** (₦75,000 / ₦220,000) with real values | Edit `src/pages/Service.tsx` — search for `(indicative)` |
| 3 | Replace **Meet Us team placeholders** (members 2-4) with real bios + photos | Edit the `TEAM` array in `src/pages/MeetUs.tsx` |
| 4 | **Verify Supabase blog category slugs** match the 7 keys in `EndOfArticleCTA.tsx` | If any don't match, either rename in Supabase or add an alias to the `ALIASES` map |
| 5 | **Courses page rewrite** — separate session per user instruction | — |
| 6 | Decide whether to deprecate `/team` route now that `/meet-us` exists | — |
| 7 | Source new photography for Dr. Megor / About sections if desired (CEO doc didn't specify; current pages use stock placeholders) | — |

---

## Verification

- `npm run build` — ✅ succeeds, 0 new errors (4,793 kB minified, no regressions vs. pre-change baseline)
- New routes smoke-tested: all return HTTP 200
- TypeScript compilation clean for all modified files (pre-existing errors in `src/core/*` untouched)

---

# QA Pass — End-to-End Testing (added after initial implementation)

A full QA sweep of every new/changed page was performed using Playwright. Two
critical bugs were found and fixed; a new component was added to satisfy the
breadcrumb requirement.

## Test suite added

**File:** `e2e/new-pages-qa.spec.ts` — 16 tests across 3 blocks:

| Block | Coverage |
|-------|----------|
| **NP — New Pages** | Each of `/`, `/about`, `/drmegor`, `/service`, `/meet-us`, `/contact`, `/blog` loads, renders `<nav>`/`<header>`, renders `<footer>`, contains required CEO-doc copy snippets, has zero critical JS errors |
| **NV — Navigation** | Service & Meet Us appear in the navbar; header CTA is "Explore Courses" not "Start Learning"; footer tagline matches CEO doc; `/contact-us` redirects to `/contact`; About → Dr. Megor link works; Meet Us → Dr. Megor link works |
| **BC — Breadcrumb / Back Navigation** | From `/about` → `/drmegor` → "Back to About" returns to `/about`; from `/meet-us` → `/drmegor` → "Back to Meet Us" returns to `/meet-us`; direct visit to `/service` shows "Back to Home" fallback |

**Final result:** ✅ **16 / 16 passing on Chromium**.

## Bugs Found and Fixed in QA

### Bug A — Header & Footer not rendered on `/drmegor`, `/service`, `/meet-us`
**Severity:** Critical — every new page was rendering without site chrome (no nav, no footer).

**Root cause:** `src/components/layout/Layout.tsx` has a hardcoded `publicRoutes` allowlist that decides whether to render `<Header />` and `<Footer />`. The three new routes weren't in the list, so `showHeader` and `showFooter` evaluated to `false` and the chrome was suppressed.

**Fix:** Added `/drmegor`, `/service`, `/meet-us`, and `/contact-us` to the `publicRoutes` array in `Layout.tsx`. The header and footer now render on every new page.

### Bug B — No breadcrumb / back-navigation affordance anywhere
**Severity:** High — the user explicitly required "the page goes back to the previous page it came from and not to another page". Hardcoded "Back to Blog" / "Back to Course" patterns are wrong because they assume a single referrer; reality is users arrive from many places.

**Fix:** Built a new component `src/components/ui/BackBreadcrumb.tsx` with referrer-aware behaviour:

1. **Referrer tracking** — `ScrollToTop` in `App.tsx` now records the previous pathname into `sessionStorage` (`__omugwo_prev_path`) on every in-app navigation. This is invisible to users and works without modifying every `<Link />` in the app.
2. **History-aware label** — when the user landed via an in-app link, the breadcrumb shows "Back to <Previous Page>" (e.g. "Back to About"). On click, it calls `navigate(-1)` so the browser back-stack is honored.
3. **Fallback for direct entry** — when the user arrives directly (Google result, fresh tab, deep link), there's no in-app referrer; the breadcrumb shows "Back to Home" (or a custom `fallbackLabel`) and navigates to `fallbackHref` (defaults to `/`).

The component was added to `/about`, `/drmegor`, `/service`, `/meet-us` — i.e. every page where back-navigation makes sense. (Home doesn't get one — there's nothing "back" of Home.)

## Verification

| Scenario | Expected | Actual |
|---|---|---|
| `/about` → click "Read Dr. Megor's story" → `/drmegor` → click breadcrumb | breadcrumb label "Back to About"; lands on `/about` | ✅ confirmed |
| `/meet-us` → click Dr. Megor card → `/drmegor` → click breadcrumb | breadcrumb label "Back to Meet Us"; lands on `/meet-us` | ✅ confirmed |
| Direct visit to `/service` | breadcrumb label "Back to Home"; lands on `/` | ✅ confirmed |
| Header visible on every new page | `<header>` count > 0 | ✅ confirmed |
| Footer visible on every new page | `<footer>` count > 0 | ✅ confirmed |
| Zero critical JS errors | 0 errors after filtering ResizeObserver / network noise | ✅ confirmed |
| `/contact-us` redirect | URL becomes `/contact` | ✅ confirmed |
| Footer tagline | "Every mother deserves to be held. Every family deserves a strong start." | ✅ confirmed |
| Header CTA | "Explore Courses" (not "Start Learning") | ✅ confirmed |

## Files added or modified during QA

| File | Change |
|------|--------|
| `src/components/ui/BackBreadcrumb.tsx` | **NEW** — referrer-aware back breadcrumb component |
| `src/components/layout/Layout.tsx` | Added `/drmegor`, `/service`, `/meet-us`, `/contact-us` to `publicRoutes` so chrome renders |
| `src/App.tsx` | `ScrollToTop` now records the previous pathname into `sessionStorage` for the breadcrumb to read |
| `src/pages/About.tsx` | Wired `<BackBreadcrumb fallbackHref="/" />` at top |
| `src/pages/DrMegor.tsx` | Wired `<BackBreadcrumb fallbackHref="/about" fallbackLabel="Back to About" />` |
| `src/pages/Service.tsx` | Wired `<BackBreadcrumb fallbackHref="/" />` |
| `src/pages/MeetUs.tsx` | Wired `<BackBreadcrumb fallbackHref="/" />` |
| `e2e/new-pages-qa.spec.ts` | **NEW** — 16-test QA suite |

## Build status after QA

✅ `npm run build` — 0 new errors. Combined test runs (`webinar-flow.spec.ts` + `full-qa-flow.spec.ts` + `new-pages-qa.spec.ts`): all green on Chromium.

End of report.
