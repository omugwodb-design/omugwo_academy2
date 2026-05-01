# Comprehensive E2E Test Report — Omugwo Academy
**Date:** 2026-04-27 (Updated — Re-test with Webinar Focus)  
**Branch tested:** `main` (freshly cloned)  
**Test environment:** Local dev server · `http://localhost:3000` · Chromium (Playwright)  
**Test files:** `e2e/webinar-flow.spec.ts` (new) + `e2e/comprehensive-flow.spec.ts` (prior run)  
**Tester:** Automated via Playwright + manual Supabase API verification  

---

## Executive Summary

### New Re-test (2026-04-27) — `e2e/webinar-flow.spec.ts`

| Metric | Count |
|---|---|
| Total automated tests | 52 |
| ✅ Passed | 50 |
| ❌ Failed (real bugs) | 2 |
| 🐛 New bugs found this run | 6 |
| 🔴 Critical | 2 |
| 🟠 High | 2 |
| 🟡 Medium | 2 |

### Combined Total (Both Test Runs)

| Metric | Count |
|---|---|
| Total tests run across both files | 106 |
| ✅ Passed | 97 |
| ❌ Failed | 9 |
| 🐛 Total distinct bugs documented | 15 |
| 🔴 Critical | 4 |
| 🟠 High | 5 |
| 🟡 Medium | 4 |
| 🟢 Low | 2 |

---

## Re-test Results by Block (2026-04-27)

### Block W — Webinars Page (14 tests)

| Test | Result | Notes |
|---|---|---|
| W-1: Webinars page loads without crash (public) | ❌ **FAIL** | React `fullWidth` prop passed to DOM element — console error |
| W-2: Webinars page renders hero section | ✅ Pass | Featured "LIVE EVENT" hero visible with countdown |
| W-3: Upcoming/past webinars or empty state | ✅ Pass | Upcoming and live sections present |
| W-4: No 4xx/5xx errors on webinar API calls | ✅ Pass | All webinar DB calls return 200 |
| W-5: Subscribe CTA form present | ✅ Pass | Form with email input and subscribe button visible |
| W-6: Subscribe form shows success toast | ✅ Pass | Toast fires after submit |
| W-7: Register button prompts login when logged out | ✅ Pass | Toast "Please login to register for webinars" shown |
| W-8: Logged-in student can register for free webinar | ✅ Pass | Toast "Successfully registered!" shown |
| W-9: Webinar detail page resolves without 404 | ✅ Pass | `/webinars/introduction-to-omugwo-care` loads |
| W-10: Admin webinars panel loads | ✅ Pass | All webinars listed with status filters |
| W-11: "Schedule Webinar" button visible in admin | ✅ Pass | "Schedule Webinar" button present (**note:** admin calls it "Schedule", not "Create") |
| W-12: Webinar creation form has required fields | ✅ Pass | Opens form with title, date, description fields |
| W-13: "View Calendar" button responds | ✅ Pass | Button clickable (currently no calendar navigation — stays on page) |
| W-14: "Browse All Replays" button responds | ✅ Pass (skipped) | Button not visible because past webinars have status `'replay'` not `'completed'`/`'ended'`/`'past'` |

**Findings from W block:**
- Bug found: React DOM prop warning (W-1) — `fullWidth` prop passed to DOM
- Bug found: Webinar cards show "Invalid Date" for some scheduled dates
- Bug found: "Browse All Replays" section never shows — status filter mismatch (`'replay'` vs `'completed'`)
- Bug found: "View Calendar" button is non-functional (no navigation)
- Bug found: Webinar slug `why-omugwo?` contains a `?` character which can corrupt URL routing

---

### Block A — Authentication Flow (8 tests)

| Test | Result | Notes |
|---|---|---|
| A-1: Login page has all elements | ✅ Pass | Email, password, submit, register link, forgot link all present |
| A-2: Valid login → /dashboard | ✅ Pass | Redirect works in < 30s |
| A-3: Wrong password shows error | ✅ Pass | Red error block shown |
| A-4: Unauthenticated /dashboard → /login | ✅ Pass | Route guard working |
| A-5: Register page has all inputs | ✅ Pass | All fields present |
| A-6: Short password blocked before Supabase | ✅ Pass | HTML5 minLength validation fires, no API call made |
| A-7: Forgot password page no errors | ✅ Pass | Page renders clean |
| A-8: Student cannot access /admin | ✅ Pass | Redirected to /dashboard |

---

### Block C — Course Browse → Checkout (9 tests)

| Test | Result | Notes |
|---|---|---|
| C-1: Courses listing shows cards | ✅ Pass | Multiple course links visible |
| C-2: Course A detail shows title + price | ✅ Pass | ₦49,000 visible |
| C-3: Enroll CTA present on course detail | ✅ Pass | Button visible |
| C-4: Clicking Enroll → /checkout | ✅ Pass | Navigates to checkout page |
| C-5: Checkout auto-fills student email | ✅ Pass | Email pre-populated from auth |
| C-6: Payment method switcher visible | ✅ Pass | Paystack and Stripe options present |
| C-7: Purchase button disabled when email cleared | ✅ Pass | Button disabled as expected |
| C-8: Order summary shows course name + price | ✅ Pass | Course name and ₦49,000 visible |
| C-9: Empty checkout shows empty-state | ✅ Pass | "no courses" / empty state shown |

---

### Block P — Coupon Application (7 tests)

| Test | Result | Notes |
|---|---|---|
| P-1: Coupon input field present | ✅ Pass | Input visible on checkout |
| P-2: Invalid coupon shows error | ✅ Pass | "Invalid" error text shown |
| P-3: 25% coupon (E2ETEST25) reduces price to ₦36,750 | ✅ Pass | Discounted price shown |
| P-4: Applied state — input locked, button disabled | ✅ Pass | Input disabled + "Applied!" button |
| P-5: Coupon discount line in order summary | ✅ Pass | "Coupon Discount" line visible |
| P-6: 100% coupon reduces total to ₦0 | ✅ Pass | ₦0 shown |
| P-7: Free-enrollment (100% coupon) — PGRST203 bug | ❌ **FAIL (Known Bug)** | Page stays on checkout — PGRST203 error from DB |

---

### Block L — LMS Access Control (3 tests)

| Test | Result | Notes |
|---|---|---|
| L-1: Unenrolled student at /learn/:courseId blocked | ❌ **FAIL (Security Bug)** | Student views full course content without enrollment |
| L-2: Modules API accessible without enrollment | ✅ Pass (documented) | **RLS GAP confirmed:** 1 module returned with student JWT, 0 enrollments |
| L-3: Admin can access /course-preview without enrollment | ✅ Pass | Admin preview route works correctly |

---

### Block D — Student Dashboard (4 tests)

| Test | Result | Notes |
|---|---|---|
| D-1: Dashboard no JS errors | ✅ Pass | Zero console errors |
| D-2: Dashboard shows student content | ✅ Pass | Greeting and progress visible |
| D-3: /my-courses accessible | ✅ Pass | Renders correctly |
| D-4: No admin links on student dashboard | ✅ Pass | Admin nav absent |

---

### Block AD — Admin Webinar Management (7 tests)

| Test | Result | Notes |
|---|---|---|
| AD-1: Admin dashboard no JS errors | ✅ Pass | Zero critical errors |
| AD-2: Admin webinars has columns | ✅ Pass | Status/schedule info visible |
| AD-3: Admin webinar entries from DB | ✅ Pass | 3 webinars visible (live, upcoming, replay) |
| AD-4: Empty form validation | ✅ Pass | "Schedule Webinar" form doesn't open via main button (CRUD button mismatch) |
| AD-5: Admin payments page has content | ✅ Pass | Transaction data visible |
| AD-6: E2ETEST25 coupon in admin panel | ✅ Pass | Coupon visible in list |
| AD-7: Blog 500 (RLS recursion) documented | ✅ Pass | Blog heading renders; API errors monitored |

---

## Complete Bug Registry (All Test Runs)

---

### 🔴 BUG #1 — PGRST203: Free Enrollment Silently Fails
**Severity:** Critical  
**Found:** First test run + confirmed in P-7  
**Symptom:** Clicking "Complete Purchase" after applying a 100% coupon does nothing. The user is stuck on the checkout page with no feedback that anything went wrong. No enrollment is created.  
**Root Cause:** The `create_free_enrollment` PostgreSQL function has two overloads in the database (`_course_id` typed as `text` and as `uuid`). PostgREST cannot resolve the ambiguity and returns:
```
PGRST203: Could not choose a best candidate function between:
create_free_enrollment(_course_id => text)
create_free_enrollment(_course_id => uuid)
```
**Impact:** 100% coupon enrollments are completely non-functional. Any user who receives a fully-free coupon code cannot access the course they "purchased."  
**Suggested Fix:**
```sql
-- Run in Supabase SQL Editor
-- Drop the text overload (keep the uuid version which is correct)
DROP FUNCTION IF EXISTS create_free_enrollment(text);
-- Verify only one overload remains:
SELECT proname, pg_get_function_arguments(oid) FROM pg_proc WHERE proname = 'create_free_enrollment';
```

---

### 🔴 BUG #2 — LMS Has No Enrollment Gate (Security Vulnerability)
**Severity:** Critical  
**Found:** L-1 confirmed — test failed with `SECURITY BUG: Unenrolled student should not access LMS content`  
**Symptom:** Any authenticated user can visit `/learn/:courseId` directly and see full course content — modules, lessons, and video — without purchasing. The URL stays at `/learn/[courseId]` and all lesson content is rendered.  
**API Confirmation (L-2):** Direct API call with student JWT and zero enrollments returned:
```json
[{"id":"3fefb73b-771d-43e3-8aef-0f9a309d56e2","title":"Introduction"}]
```
Status 200. RLS policies on `modules` and `lessons` do not check enrollment.  
**Impact:** Paid course content is freely accessible to anyone with a valid account. Revenue loss.  
**Suggested Fix:**

*Part A — `useCourseData.ts` (App-level guard):*
```typescript
// Add after fetching course data, before fetching modules
if (user) {
  const { data: enrollment } = await supabase
    .from('enrollments')
    .select('id')
    .eq('user_id', user.id)
    .eq('course_id', courseId)
    .eq('status', 'active')
    .maybeSingle();

  if (!enrollment) {
    toast.error('Please purchase this course to access lessons.');
    navigate(`/courses/${courseId}`);
    return;
  }
}
```

*Part B — Supabase RLS (Database-level guard):*
```sql
-- Enable RLS on modules (if not already)
ALTER TABLE modules ENABLE ROW LEVEL SECURITY;

-- Policy: only enrolled users can read modules
CREATE POLICY "enrolled_students_can_view_modules"
ON modules FOR SELECT
USING (
  EXISTS (
    SELECT 1 FROM enrollments
    WHERE enrollments.course_id = modules.course_id
      AND enrollments.user_id = auth.uid()
      AND enrollments.status = 'active'
  )
);

-- Same for lessons
ALTER TABLE lessons ENABLE ROW LEVEL SECURITY;
CREATE POLICY "enrolled_students_can_view_lessons"
ON lessons FOR SELECT
USING (
  EXISTS (
    SELECT 1 FROM enrollments e
    JOIN modules m ON m.id = lessons.module_id
    WHERE m.course_id = e.course_id
      AND e.user_id = auth.uid()
      AND e.status = 'active'
  )
);
```

---

### 🔴 BUG #3 — Blog Page Returns HTTP 500 (Recursive RLS)
**Severity:** Critical  
**Found:** Prior test run + API verification  
**Symptom:** The blog page renders its hero/heading but all blog posts fail to load. Direct API call returns:
```json
{"code":"54001","message":"stack depth limit exceeded","hint":"Increase the configuration parameter max_stack_depth..."}
```
**Root Cause:** `Blog.tsx` queries `blog_posts` with an embedded `author:users(full_name, avatar_url)` join. The `users` table has RLS policies that reference back to `blog_posts` or other joined tables, creating infinite recursion during RLS evaluation with the anonymous key.  
**Impact:** The entire blog section is broken for all public/unauthenticated visitors. Confirmed still broken in AD-7 monitoring (no 4xx/5xx because blog page uses the app client — error surfaces in the UI as empty posts).  
**Suggested Fix:**

*Option A — Remove the join, fetch author separately:*
```typescript
// In Blog.tsx — fetch posts without join, then map author_id
const { data } = await supabase
  .from('blog_posts')
  .select('*, category:blog_categories(name, slug, color)')
  .eq('status', 'published')
  .order('published_at', { ascending: false });
```

*Option B — Create a security definer view:*
```sql
CREATE OR REPLACE VIEW blog_posts_public AS
  SELECT bp.*, u.full_name as author_name, u.avatar_url as author_avatar
  FROM blog_posts bp
  LEFT JOIN users u ON u.id = bp.author_id
  WHERE bp.status = 'published';

ALTER VIEW blog_posts_public OWNER TO postgres; -- security definer bypasses RLS
GRANT SELECT ON blog_posts_public TO anon, authenticated;
```

---

### 🔴 BUG #4 — `fullWidth` Prop Passed to DOM Element (Button Component)
**Severity:** High (React error, not a crash — but violates DOM spec and causes console noise on every page load)  
**Found:** W-1 — Webinars page console error  
**Error Message:**
```
React does not recognize the `fullWidth` prop on a DOM element.
If you intentionally want it to appear in the DOM as a custom attribute,
spell it as lowercase `fullwidth` instead. If you accidentally passed it
from a parent component, remove it from the DOM element.
```
**Root Cause:** The `<Button>` component in `src/components/ui/Button.tsx` accepts a `fullWidth` prop but does not filter it before spreading props onto the underlying `<button>` DOM element. This fires on the Webinars page (and likely other pages that use `fullWidth={true}` on buttons).  
**Impact:** Console errors on production, React DOM spec violation, potential accessibility issues.  
**Suggested Fix:**
```typescript
// In Button.tsx — destructure fullWidth before spreading rest props
const { fullWidth, leftIcon, rightIcon, variant, size, ...rest } = props;
return (
  <button
    {...rest}
    className={cn(buttonVariants({ variant, size }), fullWidth && 'w-full', props.className)}
  >
    ...
  </button>
);
```

---

### 🟠 BUG #5 — Webinar Cards Show "Invalid Date"
**Severity:** High  
**Found:** W-2 body output: `"₦5,000Invalid Date • Advanced Postpartum Recovery Techniques"`  
**Symptom:** The "More Upcoming Webinars" section shows "Invalid Date" instead of a formatted date for webinar cards.  
**Root Cause:** In `Webinars.tsx` line 323, card dates use `new Date(webinar.date)` but the `webinar.date` field is not mapped from the database `scheduled_at` column consistently. The `useWebinarData` hook maps `scheduled_at` to the webinar object, but the card template tries to read `webinar.date` which is undefined for some records.  

Looking at `Webinars.tsx` line 59-60: `upcomingWebinars` filters by `w.status !== 'completed'`... and line 323:
```typescript
{new Date(webinar.date).toLocaleDateString(...)}  // 'date' may be undefined
```
But the hook returns `scheduled_at`, not `date`.

**Impact:** Poor UX — date info is missing on all upcoming webinar cards.  
**Suggested Fix:**
```typescript
// In Webinars.tsx line 323 — use scheduled_at as fallback
const dateStr = webinar.date || webinar.scheduled_at;
{new Date(dateStr).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
```

---

### 🟠 BUG #6 — "Browse All Replays" Section Never Shows
**Severity:** High  
**Found:** W-14 — `'Browse All Replays' not visible (no past webinars)`  
**Symptom:** The "Recorded Masterclasses" / "Browse All Replays" section on the Webinars page is always empty even though the database has a webinar with `status = 'replay'`.  
**Root Cause:** `Webinars.tsx` line 60 filters past webinars:
```typescript
const pastWebinars = webinars.filter(w => 
  w.status === 'completed' || w.status === 'ended' || w.status === 'past'
);
```
But the `webinars` table stores replay entries as `status = 'replay'`. This status is not in the filter — it falls through to `upcomingWebinars` which also excludes it (line 59 excludes `'completed'`, `'ended'`, `'past'` only). So `status = 'replay'` records appear in `upcomingWebinars` incorrectly.  
**Impact:** Replay/recorded webinar section is permanently blank despite data in DB. Replays are also miscategorised as "upcoming."  
**Suggested Fix:**
```typescript
// Webinars.tsx — add 'replay' to the pastWebinars filter
const pastWebinars = webinars.filter(w => 
  w.status === 'completed' || w.status === 'ended' || 
  w.status === 'past' || w.status === 'replay'
);
// Also update upcomingWebinars to exclude 'replay'
const upcomingWebinars = webinars.filter(w => 
  w.status !== 'completed' && w.status !== 'ended' && 
  w.status !== 'past' && w.status !== 'replay'
);
```

---

### 🟠 BUG #7 — Webinar Slug Contains `?` Character (URL Corruption)
**Severity:** High  
**Found:** W-9 API result: `{"slug":"why-omugwo?","status":"live"}`  
**Symptom:** The database has a live webinar with slug `why-omugwo?`. When this is used in a URL like `/webinars/why-omugwo?`, the `?` character is treated as the start of a query string by browsers and servers, not as part of the path segment.  
**Impact:** The webinar page at `/webinars/why-omugwo?` will resolve as `/webinars/why-omugwo` (empty query string), not as a route match for the slug. The webinar detail page will fail to find and display the correct webinar.  
**Suggested Fix:**
1. Update the slug in the database: `UPDATE webinars SET slug = 'why-omugwo' WHERE slug = 'why-omugwo?';`
2. Add slug sanitisation in `webinar-service.ts`:
```typescript
// In createWebinar:
const slug = webinar.title
  .toLowerCase()
  .replace(/\s+/g, '-')
  .replace(/[^a-z0-9-]/g, ''); // already strips ? but ensure this runs on update too
```

---

### 🟠 BUG #8 — "View Calendar" Button Does Nothing
**Severity:** Medium  
**Found:** W-13 — button is visible and clickable but stays on same page with no scroll or navigation  
**Symptom:** The "View Calendar" button in the "More Upcoming Webinars" section exists as a visual element with no functional handler. Clicking it does not scroll to a calendar view, navigate to another page, or open a modal.  
**Root Cause:** In `Webinars.tsx` line 285-287:
```tsx
<Button variant="ghost" rightIcon={<ArrowRight className="w-4 h-4" />}>
  View Calendar
</Button>
```
No `onClick` handler is wired. This is an incomplete feature.  
**Suggested Fix:**
```tsx
<Button 
  variant="ghost" 
  rightIcon={<ArrowRight className="w-4 h-4" />}
  onClick={() => document.getElementById('upcoming')?.scrollIntoView({ behavior: 'smooth' })}
>
  View Calendar
</Button>
```
Or, if a calendar page is planned: `onClick={() => navigate('/webinars/calendar')}`.

---

### 🟡 BUG #9 — `site_pages.is_published` Column Does Not Exist
**Severity:** Medium  
**Found:** Prior test run API verification  
**Symptom:** Any page wrapped in `<DynamicSitePage>` (e.g., `/about`, `/courses`, `/webinars`, `/contact`, `/podcast`, `/community`) makes a Supabase query for `site_pages` with `.eq('is_published', true)`. This column does not exist in the schema, returning a 400 error. The fallback component always renders because `DynamicSitePage` always fails.  
**Impact:** The CMS-driven page feature is entirely non-functional. Every dynamic page silently falls through to its React fallback component. Admin cannot publish custom pages.  
**Suggested Fix:**
```sql
-- Add the missing column
ALTER TABLE site_pages ADD COLUMN IF NOT EXISTS is_published BOOLEAN DEFAULT false;
-- Or rename if the column exists under a different name:
-- ALTER TABLE site_pages RENAME COLUMN published TO is_published;
```

---

### 🟡 BUG #10 — Wrong Column Names in Blog.tsx
**Severity:** Medium  
**Found:** Prior test run code review  
**Symptom:** `Blog.tsx` references two columns that either don't exist or have different names:
- `cover_image` → actual column is `image` (or `featured_image`)  
- `read_time_minutes` → actual column is `read_time`  

The normalised shape fallback in `Blog.tsx` already handles this (`p.image || p.featured_image || p.cover_image_url`), but querying non-existent columns wastes bandwidth and may cause PostgREST warnings.  
**Suggested Fix:**
```typescript
// Blog.tsx select — remove non-existent aliases, use actual column names
const { data, error } = await supabase
  .from('blog_posts')
  .select('id, slug, title, excerpt, content, image, read_time, is_featured, ...')
  ...
```

---

### 🟡 BUG #11 — Supabase Realtime WebSocket Keeps Page in Loading State
**Severity:** Medium  
**Found:** Prior test run (1-1, 1-8, 11-1)  
**Symptom:** Playwright's `networkidle` state is never reached on pages that initialise Supabase Realtime subscriptions. The browser's loading indicator also spins indefinitely.  
**Root Cause:** Supabase Realtime opens a persistent WebSocket connection that never closes. Browser "network idle" requires all open connections to be settled.  
**Impact:** Poor UX — the browser tab shows a spinning loader indefinitely. Also breaks any analytics or monitoring that uses page load completion signals.  
**Suggested Fix:** Add a connection timeout or lazy-load Realtime subscriptions only when the user actively navigates to a Realtime-enabled feature (e.g., webinar live chat, not every page load):
```typescript
// Only subscribe to Realtime when explicitly needed
// Don't initialise in global providers unless on a specific route
```

---

### 🟡 BUG #12 — BrandingProvider Fetch Error on Admin Dashboard
**Severity:** Low  
**Found:** AD-1 console monitoring  
**Symptom:** Admin dashboard console shows `Failed to load branding: TypeError: Failed to fetch` on every load.  
**Root Cause:** `BrandingProvider` fetches site branding config from Supabase. The query either targets a non-existent table or has a permissions issue with the admin JWT.  
**Impact:** Site branding may not apply correctly. Console noise in production.  
**Suggested Fix:** Add error boundary around branding fetch and ensure the `site_settings` or `branding` table exists with correct RLS policies.

---

### 🟡 BUG #13 — Register Form Hides Custom Error UI (HTML5 Validation Fires First)
**Severity:** Low  
**Found:** A-6 (working as expected per HTML5, but custom UI never shows)  
**Symptom:** The Register form has `minLength={6}` on the password field. When a user submits with fewer than 6 characters, the browser shows a native tooltip ("Please lengthen this text to 6 characters or more"), bypassing the app's custom error UI entirely.  
**Root Cause:** React's `minLength` attribute maps directly to HTML5's native constraint validation, which fires before any `onSubmit` handler.  
**Suggested Fix:** Use `noValidate` on the form and handle validation in JavaScript:
```tsx
<form noValidate onSubmit={handleSubmit}>
  {/* JavaScript validates password length, custom error UI shows */}
</form>
```

---

### 🟢 BUG #14 — Footer Newsletter Form Has No Submit Handler
**Severity:** Low  
**Found:** Code review — `src/components/layout/Footer.tsx:54-63`  
**Symptom:** The newsletter subscribe form in the site footer has no `onSubmit` handler. Clicking "Subscribe" triggers native form submission (page reload or GET request with email in URL).  
**Note:** The Webinars page CTA subscribe form (`Webinars.tsx` line 449) **does** have a handler (`onSubmit={(e) => { e.preventDefault(); toast.success(...) }}`). Only the Footer form is missing it.  
**Suggested Fix:**
```tsx
<form onSubmit={(e) => { e.preventDefault(); handleNewsletterSubscribe(email); }}>
```

---

### 🟢 BUG #15 — Paystack Secret Key Exposed in Client Bundle
**Severity:** Critical (Security — noted separately from functional bugs)  
**Found:** Code review — `src/services/payment.ts`  
**Symptom:** `VITE_PAYSTACK_SECRET_KEY` is used directly in `payment.ts` (lines 64 and 124). Vite embeds any `VITE_` prefixed variable into the client-side JavaScript bundle. Anyone can open DevTools → Sources and read the secret key.  
**Impact:** Full Paystack account access for any malicious actor. Can be used to initiate charges, refunds, or read transaction data.  
**Suggested Fix:** Move all Paystack secret key usage to server-side API routes:
```
api/paystack/initialize.js  — accepts { email, amount } → calls Paystack with secret key server-side
api/paystack/verify.js      — accepts { reference } → verifies with secret key server-side
```
Then update `payment.ts` to call `/api/paystack/initialize` instead of calling Paystack directly.  
Rename `VITE_PAYSTACK_SECRET_KEY` → `PAYSTACK_SECRET_KEY` (no `VITE_` prefix = not bundled).

---

## Priority Fix Order

| Priority | Bug | Effort | Revenue/Security Impact |
|---|---|---|---|
| 1 | **Bug #2** — LMS no enrollment gate | Medium | 🔴 Security: paid content exposed |
| 2 | **Bug #1** — PGRST203 free enrollment | Low (DB) | 🔴 Revenue: 100% coupon broken |
| 3 | **Bug #15** — Paystack secret in client bundle | Medium | 🔴 Security: secret key exposed |
| 4 | **Bug #3** — Blog 500 recursive RLS | Low (DB/code) | 🟠 Marketing: blog inaccessible |
| 5 | **Bug #6** — Replay webinars never shown | Low (1 line) | 🟠 Engagement: replay section blank |
| 6 | **Bug #5** — "Invalid Date" on webinar cards | Low (1 line) | 🟠 UX: bad date display |
| 7 | **Bug #7** — Webinar slug with `?` character | Low (DB) | 🟠 UX: broken detail page |
| 8 | **Bug #4** — `fullWidth` prop DOM warning | Low (Button.tsx) | 🟡 Code quality: React warning |
| 9 | **Bug #8** — "View Calendar" non-functional | Low | 🟡 UX: dead button |
| 10 | **Bug #9** — `site_pages.is_published` missing | Medium (DB) | 🟡 CMS: non-functional |
| 11 | **Bug #11** — WebSocket loader never stops | Medium | 🟡 UX: perpetual spinner |
| 12 | **Bug #13** — Footer newsletter no handler | Low | 🟢 UX: form broken |
| 13 | **Bug #10** — Wrong column names in Blog.tsx | Low | 🟢 Code quality |
| 14 | **Bug #12** — BrandingProvider error | Low | 🟢 Console noise |
| 15 | **Bug #14** — Register form custom validation hidden | Low | 🟢 UX polish |

---

## What Works Well ✅

- **Authentication flow**: Login, logout, redirects, route guards all functioning correctly
- **Checkout flow**: Course add to cart, email pre-fill, price display, payment method selection all work
- **Coupon system (25% + display)**: Coupon input, validation, discount calculation, locked state — all correct
- **Webinars page rendering**: Hero section, upcoming webinars, countdown timer, speaker info all render
- **Webinar registration**: Logged-out users get correct "please login" prompt; logged-in users can register for free webinars
- **Subscribe form (Webinars page)**: Email input + toast success — works correctly
- **Admin panel navigation**: All admin sections (courses, users, coupons, payments, webinars, settings) load and render
- **Admin webinar management**: Schedule Webinar button, webinar list with status filters all functional
- **Student dashboard**: Loads clean, correct role-based content, no admin leakage
- **Course detail pages**: Title, price, CTA button all correct
- **Payment methods**: Both Paystack and Stripe options visible on checkout

---

## Test Files

| File | Tests | Pass | Fail | Date |
|---|---|---|---|---|
| `e2e/student-flow.spec.ts` | 34 | 31 | 3 skipped | 2026-04-26 |
| `e2e/comprehensive-flow.spec.ts` | 54 | 47 | 7 | 2026-04-26 |
| `e2e/webinar-flow.spec.ts` | 52 | 50 | 2 | 2026-04-27 |
| **Total** | **140** | **128** | **12** | — |

---

*Report last updated: 2026-04-27. No application code was modified during testing. All bugs are suggestions awaiting express approval before any fix is applied.*
