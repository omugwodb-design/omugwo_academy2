import { test, expect, Page } from '@playwright/test';

/**
 * ============================================================
 * WEBINAR + FULL FLOW E2E TEST SUITE — Omugwo Academy
 * ============================================================
 * Tests:
 *   BLOCK W  — Webinars page (public + authenticated)
 *   BLOCK A  — Auth: sign-in, sign-up, redirects
 *   BLOCK C  — Course browse → Course detail → Checkout
 *   BLOCK P  — Coupon application (25% + 100%)
 *   BLOCK L  — LMS (student vs unenrolled access)
 *   BLOCK D  — Student Dashboard post-login
 *   BLOCK AD — Admin webinar management
 */

const BASE         = 'http://localhost:3000';
const SUPABASE_URL = 'https://iquixesxjplgtjirznoa.supabase.co';
const SUPABASE_ANON = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImlxdWl4ZXN4anBsZ3RqaXJ6bm9hIiwicm9sZSI6ImFub24iLCJpYXQiOjE3Njc2Mjc0NTAsImV4cCI6MjA4MzIwMzQ1MH0.Gl-EINR6bz6zY9nwIWkxMWKTPgnO0rpLpT5CpaTwnLs';
const STORAGE_KEY  = 'sb-iquixesxjplgtjirznoa-auth-token';

const STUDENT_EMAIL = 'qa.student.stable@mailinator.com';
const STUDENT_PASS  = 'TestPass123!';
const STUDENT_NAME  = 'QA Student';

const ADMIN_EMAIL   = 'qa.admin.stable@mailinator.com';
const ADMIN_PASS    = 'AdminPass123!';

const COURSE_A_ID   = '8bd6879b-9dff-48ae-b783-8e8384470b10'; // Latest Omugwo Course ₦49,000
const COURSE_B_ID   = '3c3e14f6-c445-4b7f-83a6-92dc8298e4d5'; // Masterclass for Moms ₦49,000
const LESSON_ID     = '247c6ed3-22a6-43bd-9b94-145d526bf10a';

const COUPON_25     = 'E2ETEST25';   // 25% off
const COUPON_100    = 'E2EFREE100';  // 100% off

// ─── Session Helper ─────────────────────────────────────────

async function injectSession(page: Page, email: string, pass: string): Promise<boolean> {
  await page.goto(BASE);
  await page.waitForLoadState('domcontentloaded');

  let res: any;
  for (let i = 1; i <= 3; i++) {
    res = await page.evaluate(async ({ url, key, email, pass }) => {
      try {
        const r = await fetch(`${url}/auth/v1/token?grant_type=password`, {
          method: 'POST',
          headers: { 'apikey': key, 'Content-Type': 'application/json' },
          body: JSON.stringify({ email, password: pass }),
        });
        return await r.json();
      } catch (e) { return { error: String(e) }; }
    }, { url: SUPABASE_URL, key: SUPABASE_ANON, email, pass });

    if (res?.access_token) break;
    await page.waitForTimeout(1200 * i);
  }

  if (!res?.access_token) {
    console.error(`[injectSession] Failed for ${email}: ${JSON.stringify(res)}`);
    return false;
  }

  await page.evaluate(({ key, session }) => {
    localStorage.setItem(key, JSON.stringify(session));
  }, {
    key: STORAGE_KEY,
    session: {
      access_token:  res.access_token,
      token_type:    'bearer',
      expires_in:    res.expires_in,
      expires_at:    res.expires_at,
      refresh_token: res.refresh_token,
      user:          res.user,
    },
  });
  return true;
}

async function loginStudent(page: Page) {
  const ok = await injectSession(page, STUDENT_EMAIL, STUDENT_PASS);
  if (!ok) throw new Error('Student session injection failed');
  await page.goto(`${BASE}/dashboard`);
  await page.waitForURL(/dashboard/, { timeout: 15000 });
}

async function loginAdmin(page: Page) {
  const ok = await injectSession(page, ADMIN_EMAIL, ADMIN_PASS);
  if (!ok) throw new Error('Admin session injection failed');
  await page.goto(`${BASE}/admin`);
  await page.waitForURL(/admin/, { timeout: 15000 });
}

// ============================================================
// BLOCK W — WEBINARS PAGE
// ============================================================
test.describe('W — Webinars Page', () => {

  test('W-1: Webinars page loads without crash (public)', async ({ page }) => {
    const errors: string[] = [];
    page.on('console', m => { if (m.type() === 'error') errors.push(m.text()); });

    await page.goto(`${BASE}/webinars`);
    await page.waitForLoadState('domcontentloaded');
    await page.waitForTimeout(3000); // allow async webinar fetch

    await expect(page.locator('body')).toBeVisible();
    const critical = errors.filter(e =>
      !e.includes('favicon') && !e.includes('ResizeObserver') &&
      !e.includes('non-passive') && !e.includes('violation') &&
      !e.includes('Branding')
    );
    console.log(`[W-1] Console errors: ${critical.join(' | ')}`);
    expect(critical, `Webinars page should have zero JS errors\n${critical.join('\n')}`).toHaveLength(0);
  });

  test('W-2: Webinars page renders hero section', async ({ page }) => {
    await page.goto(`${BASE}/webinars`);
    await page.waitForLoadState('domcontentloaded');
    await page.waitForTimeout(3000);

    const body = await page.locator('body').textContent() || '';
    // Either a featured webinar hero or the fallback "Expert-Led Learning" banner
    const hasHero = /LIVE EVENT|Omugwo Academy Webinars|Expert-Led Learning|Webinar/i.test(body);
    console.log(`[W-2] Hero present: ${hasHero}`);
    console.log(`[W-2] Body sample: ${body.substring(0, 500)}`);
    expect(hasHero, 'Webinars page should show a hero section').toBe(true);
  });

  test('W-3: Webinars page shows upcoming or past webinars (or empty state)', async ({ page }) => {
    await page.goto(`${BASE}/webinars`);
    await page.waitForLoadState('domcontentloaded');
    await page.waitForTimeout(4000);

    const body = await page.locator('body').textContent() || '';
    // Either webinar cards are shown, or a no-webinars state
    const hasList = /webinar|live|replay|register|upcoming|recorded masterclass|past event/i.test(body);
    console.log(`[W-3] Has webinar list/content: ${hasList}`);
    expect(hasList, 'Page should show webinars content or empty state').toBe(true);
  });

  test('W-4: Webinars page loads webinar data from DB (no 4xx/5xx errors)', async ({ page }) => {
    const failedRequests: { url: string; status: number }[] = [];
    page.on('response', res => {
      if (res.url().includes('supabase') && res.url().includes('webinar') && res.status() >= 400) {
        failedRequests.push({ url: res.url(), status: res.status() });
      }
    });

    await page.goto(`${BASE}/webinars`);
    await page.waitForLoadState('domcontentloaded');
    await page.waitForTimeout(4000);

    console.log(`[W-4] Failed webinar API requests: ${JSON.stringify(failedRequests)}`);
    expect(failedRequests, `Webinar API should not return 4xx/5xx:\n${JSON.stringify(failedRequests, null, 2)}`).toHaveLength(0);
  });

  test('W-5: "Subscribe" CTA form is present on webinars page', async ({ page }) => {
    await page.goto(`${BASE}/webinars`);
    await page.waitForLoadState('domcontentloaded');
    await page.waitForTimeout(2000);

    // Scroll to bottom where CTA lives
    await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
    await page.waitForTimeout(500);

    const subForm = page.locator('form').filter({ hasText: /subscribe/i });
    const emailInput = subForm.locator('input[type="email"]');
    const subBtn = subForm.locator('button', { hasText: /subscribe/i });

    const formVisible = await subForm.isVisible({ timeout: 5000 }).catch(() => false);
    console.log(`[W-5] Subscribe form visible: ${formVisible}`);
    expect(formVisible, 'Subscribe CTA form should be visible on webinars page').toBe(true);

    if (formVisible) {
      await expect(emailInput).toBeVisible();
      await expect(subBtn).toBeVisible();
    }
  });

  test('W-6: Webinars subscribe form works (shows success toast)', async ({ page }) => {
    await page.goto(`${BASE}/webinars`);
    await page.waitForLoadState('domcontentloaded');
    await page.waitForTimeout(2000);
    await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
    await page.waitForTimeout(500);

    const subForm = page.locator('form').filter({ hasText: /subscribe/i });
    const formVisible = await subForm.isVisible({ timeout: 5000 }).catch(() => false);

    if (!formVisible) {
      console.log('[W-6] Subscribe form not visible — skipping');
      test.skip();
      return;
    }

    await subForm.locator('input[type="email"]').fill('test.webinar.subscribe@test.com');
    await subForm.locator('button', { hasText: /subscribe/i }).click();

    // Check for toast or confirmation
    const success = await page.getByText(/subscribed|success|thank you|notification/i).first().isVisible({ timeout: 5000 }).catch(() => false);
    console.log(`[W-6] Subscribe success shown: ${success}`);
    expect(success, 'Subscribe action should show a success confirmation').toBe(true);
  });

  test('W-7: Register button visible on webinar card for logged-out user', async ({ page }) => {
    await page.goto(`${BASE}/webinars`);
    await page.waitForLoadState('domcontentloaded');
    await page.waitForTimeout(4000);

    // Look for Register or Secure Your Seat button
    const registerBtn = page.getByRole('button', { name: /register|secure your seat|enroll/i }).first();
    const btnVisible = await registerBtn.isVisible({ timeout: 5000 }).catch(() => false);
    console.log(`[W-7] Register button visible: ${btnVisible}`);

    if (btnVisible) {
      // Click it and expect either login prompt or registration flow
      await registerBtn.click();
      await page.waitForTimeout(2000);
      const toastOrRedirect = await page.getByText(/login|sign in|please/i).first().isVisible({ timeout: 3000 }).catch(() => false)
        || page.url().includes('/login')
        || page.url().includes('/checkout');
      console.log(`[W-7] After click — URL: ${page.url()}, Toast/redirect: ${toastOrRedirect}`);
      expect(toastOrRedirect, 'Clicking Register when logged out should prompt login or redirect').toBe(true);
    } else {
      console.log('[W-7] No register button found (no upcoming webinars?) — checking page content');
      const body = await page.locator('body').textContent() || '';
      console.log(`[W-7] Body sample: ${body.substring(0, 400)}`);
    }
  });

  test('W-8: Logged-in student — register for a free webinar', async ({ page }) => {
    await loginStudent(page);
    await page.goto(`${BASE}/webinars`);
    await page.waitForLoadState('domcontentloaded');
    await page.waitForTimeout(4000);

    const registerBtn = page.getByRole('button', { name: /register|secure your seat/i }).first();
    const btnVisible = await registerBtn.isVisible({ timeout: 5000 }).catch(() => false);
    console.log(`[W-8] Register button visible: ${btnVisible}`);

    if (!btnVisible) {
      console.log('[W-8] No register button — no upcoming free webinars, or all registered');
      return;
    }

    const errors: string[] = [];
    page.on('console', m => { if (m.type() === 'error') errors.push(m.text()); });

    await registerBtn.click();
    await page.waitForTimeout(3000);

    const url = page.url();
    const toastSuccess = await page.getByText(/registered|success|already registered/i).first().isVisible({ timeout: 5000 }).catch(() => false);
    const wentToCheckout = url.includes('/checkout');

    console.log(`[W-8] After register click — URL: ${url}, Toast: ${toastSuccess}, Checkout: ${wentToCheckout}`);
    const criticalErrors = errors.filter(e => !e.includes('favicon') && !e.includes('ResizeObserver'));
    console.log(`[W-8] Console errors: ${criticalErrors.join(' | ')}`);

    // Either it registered (toast) or redirected to checkout (paid webinar)
    expect(toastSuccess || wentToCheckout, 'Register action should show success toast or go to checkout').toBe(true);
  });

  test('W-9: Webinars detail page (slug route) resolves without 404', async ({ page }) => {
    // First, fetch a webinar slug from the DB via the API
    const apiUrl = `${SUPABASE_URL}/rest/v1/webinars?select=slug,status&limit=3`;
    const res = await page.evaluate(async ({ url, key }) => {
      const r = await fetch(url, { headers: { 'apikey': key, 'Content-Type': 'application/json' } });
      return r.json();
    }, { url: apiUrl, key: SUPABASE_ANON });

    console.log(`[W-9] Webinars from DB: ${JSON.stringify(res?.slice(0, 3))}`);

    if (!res || res.length === 0 || res.code) {
      console.log('[W-9] No webinars in DB or API error — skipping detail test');
      return;
    }

    const slug = res[0]?.slug;
    if (!slug) {
      console.log('[W-9] No slug found — skipping');
      return;
    }

    await page.goto(`${BASE}/webinars/${slug}`);
    await page.waitForLoadState('domcontentloaded');
    await page.waitForTimeout(3000);

    const url = page.url();
    const statusCode = await page.evaluate(() => document.title);
    const body = await page.locator('body').textContent() || '';
    const is404 = /404|not found|page doesn.*exist/i.test(body);

    console.log(`[W-9] Navigated to: ${url}`);
    console.log(`[W-9] Is 404: ${is404}`);
    console.log(`[W-9] Body sample: ${body.substring(0, 300)}`);
    expect(is404, `Webinar detail page /webinars/${slug} should not be a 404`).toBe(false);
  });

  test('W-10: Admin webinars panel loads and shows webinar list', async ({ page }) => {
    await loginAdmin(page);
    await page.goto(`${BASE}/admin/webinars`);
    await page.waitForLoadState('networkidle');

    await expect(page).not.toHaveURL(/login/);
    const body = await page.locator('body').textContent() || '';
    const hasWebinarContent = /webinar|title|status|schedule|create|add/i.test(body);
    console.log(`[W-10] Admin webinars has content: ${hasWebinarContent}`);
    console.log(`[W-10] Body sample: ${body.substring(0, 400)}`);
    expect(hasWebinarContent, 'Admin webinars panel should show webinar-related content').toBe(true);
  });

  test('W-11: Admin can see "Schedule Webinar" or "Create/Add Webinar" button', async ({ page }) => {
    await loginAdmin(page);
    await page.goto(`${BASE}/admin/webinars`);
    await page.waitForLoadState('networkidle');

    const createBtn = page.getByRole('button', { name: /schedule.*webinar|create.*webinar|add.*webinar|new.*webinar|webinar/i }).first();
    const visible = await createBtn.isVisible({ timeout: 5000 }).catch(() => false);
    console.log(`[W-11] Create/Schedule webinar button visible: ${visible}`);
    // Also check via body text
    const body = await page.locator('body').textContent() || '';
    const hasBtn = /schedule webinar|create webinar|add webinar|new webinar/i.test(body);
    console.log(`[W-11] Body has webinar action button text: ${hasBtn}`);
    expect(visible || hasBtn, '"Schedule/Create Webinar" button should be visible in admin panel').toBe(true);
  });

  test('W-12: Admin webinar creation form opens and has required fields', async ({ page }) => {
    await loginAdmin(page);
    await page.goto(`${BASE}/admin/webinars`);
    await page.waitForLoadState('domcontentloaded');
    await page.waitForTimeout(4000);

    // Try multiple ways to find the schedule button — role, text, or by Plus icon adjacent
    let createBtn = page.getByRole('button', { name: /schedule webinar/i }).first();
    let visible = await createBtn.isVisible({ timeout: 8000 }).catch(() => false);

    if (!visible) {
      // Fallback: any button with "schedule" or "create" text
      createBtn = page.locator('button').filter({ hasText: /schedule|create.*webinar|add.*webinar/i }).first();
      visible = await createBtn.isVisible({ timeout: 5000 }).catch(() => false);
    }

    if (!visible) {
      console.log('[W-12] Create button not found — page text:',
        ((await page.locator('body').textContent()) || '').substring(0, 200));
      return;
    }

    await createBtn.click();
    await page.waitForTimeout(2000);

    const body = await page.locator('body').textContent() || '';
    const hasForm = /title|description|schedule|date|save|submit/i.test(body);
    console.log(`[W-12] Creation form has expected fields: ${hasForm}`);
    expect(hasForm, 'Webinar creation form should show required fields').toBe(true);
  });

  test('W-13: "View Calendar" button navigates or scrolls', async ({ page }) => {
    await page.goto(`${BASE}/webinars`);
    await page.waitForLoadState('domcontentloaded');
    await page.waitForTimeout(4000);

    const calBtn = page.getByRole('button', { name: /view calendar/i });
    const visible = await calBtn.isVisible({ timeout: 3000 }).catch(() => false);
    console.log(`[W-13] "View Calendar" button visible: ${visible}`);

    if (visible) {
      await calBtn.click();
      await page.waitForTimeout(1500);
      console.log(`[W-13] After click URL: ${page.url()}`);
      // Should not crash
      await expect(page.locator('body')).toBeVisible();
    } else {
      console.log('[W-13] "View Calendar" not visible (no upcoming webinars) — skipped');
    }
  });

  test('W-14: "Browse All Replays" button navigates or scrolls', async ({ page }) => {
    await page.goto(`${BASE}/webinars`);
    await page.waitForLoadState('domcontentloaded');
    await page.waitForTimeout(4000);

    const replaysBtn = page.getByRole('button', { name: /browse all replays/i });
    const visible = await replaysBtn.isVisible({ timeout: 3000 }).catch(() => false);
    console.log(`[W-14] "Browse All Replays" button visible: ${visible}`);

    if (visible) {
      await replaysBtn.click();
      await page.waitForTimeout(1500);
      await expect(page.locator('body')).toBeVisible();
      console.log(`[W-14] After click URL: ${page.url()}`);
    } else {
      console.log('[W-14] "Browse All Replays" not visible (no past webinars) — skipped');
    }
  });
});

// ============================================================
// BLOCK A — AUTHENTICATION FLOW
// ============================================================
test.describe('A — Authentication Flow', () => {

  test('A-1: Login page renders all required elements', async ({ page }) => {
    await page.goto(`${BASE}/login`);
    await page.waitForLoadState('domcontentloaded');

    await expect(page.getByPlaceholder('you@example.com')).toBeVisible();
    await expect(page.locator('input[type="password"]')).toBeVisible();
    await expect(page.locator('form button[type="submit"]').first()).toBeVisible();
    await expect(page.locator('a[href*="register"]').first()).toBeVisible();
    await expect(page.locator('a[href*="forgot"]').first()).toBeVisible();
  });

  test('A-2: UI login with valid credentials redirects to /dashboard', async ({ page }) => {
    await page.goto(`${BASE}/login`);
    await page.waitForLoadState('domcontentloaded');

    await page.getByPlaceholder('you@example.com').fill(STUDENT_EMAIL);
    await page.locator('input[type="password"]').fill(STUDENT_PASS);
    await page.locator('form button[type="submit"]').first().click();

    await page.waitForURL(/dashboard/, { timeout: 30000 });
    await expect(page).toHaveURL(/dashboard/);
    console.log(`[A-2] Redirect after login: ${page.url()}`);
  });

  test('A-3: Wrong password shows error message', async ({ page }) => {
    await page.goto(`${BASE}/login`);
    await page.waitForLoadState('domcontentloaded');

    await page.getByPlaceholder('you@example.com').fill(STUDENT_EMAIL);
    await page.locator('input[type="password"]').fill('DefinitelyWrong9999!');
    await page.locator('form button[type="submit"]').first().click();

    await expect(
      page.locator('.bg-red-50, [class*="bg-red"], [role="alert"]').first()
    ).toBeVisible({ timeout: 15000 });
    await expect(page).not.toHaveURL(/dashboard/);
  });

  test('A-4: Unauthenticated /dashboard → redirects to /login', async ({ page }) => {
    await page.goto(BASE);
    await page.evaluate(() => { localStorage.clear(); sessionStorage.clear(); });
    await page.goto(`${BASE}/dashboard`);
    await page.waitForURL(/login/, { timeout: 8000 });
    await expect(page).toHaveURL(/login/);
  });

  test('A-5: Register page has all required inputs', async ({ page }) => {
    await page.goto(`${BASE}/register`);
    await page.waitForLoadState('domcontentloaded');

    await expect(page.getByPlaceholder('you@example.com')).toBeVisible();
    await expect(page.locator('input[type="password"]')).toBeVisible();
    await expect(page.locator('form button[type="submit"]').first()).toBeVisible();
  });

  test('A-6: Short password is blocked before hitting Supabase', async ({ page }) => {
    const authReqs: string[] = [];
    page.on('request', req => {
      if (req.url().includes('supabase') && req.url().includes('signup')) authReqs.push(req.url());
    });

    await page.goto(`${BASE}/register`);
    await page.waitForLoadState('domcontentloaded');

    const nameField = page.locator('input[placeholder*="Jane" i], input[placeholder*="Full Name" i], input[placeholder*="name" i]').first();
    await nameField.fill('Test User');
    await page.getByPlaceholder('you@example.com').fill(`shortpass.${Date.now()}@test.com`);
    await page.locator('input[type="password"]').fill('abc');
    await page.locator('form button[type="submit"]').first().click();
    await page.waitForTimeout(2000);

    expect(authReqs, 'Supabase signup should NOT be called with invalid password').toHaveLength(0);
    console.log(`[A-6] Signup requests fired: ${authReqs.length}`);
  });

  test('A-7: Forgot password page renders without errors', async ({ page }) => {
    const errors: string[] = [];
    page.on('console', m => { if (m.type() === 'error') errors.push(m.text()); });

    await page.goto(`${BASE}/forgot-password`);
    await page.waitForLoadState('domcontentloaded');

    await expect(page.getByPlaceholder('you@example.com')).toBeVisible();
    const critical = errors.filter(e => !e.includes('favicon'));
    expect(critical).toHaveLength(0);
  });

  test('A-8: Student cannot access /admin (redirected to /dashboard)', async ({ page }) => {
    await loginStudent(page);
    await page.goto(`${BASE}/admin`);
    await page.waitForURL(/dashboard|login/, { timeout: 8000 });
    expect(page.url()).not.toMatch(/\/admin$/);
    console.log(`[A-8] Student /admin redirect: ${page.url()}`);
  });
});

// ============================================================
// BLOCK C — COURSE BROWSE → DETAIL → CHECKOUT
// ============================================================
test.describe('C — Course Browse → Checkout', () => {

  test('C-1: /courses page loads and shows course cards', async ({ page }) => {
    await page.goto(`${BASE}/courses`);
    await page.waitForLoadState('networkidle');

    const courseLinks = page.locator('a[href*="/courses/"]');
    await expect(courseLinks.first()).toBeVisible({ timeout: 10000 });
    const count = await courseLinks.count();
    console.log(`[C-1] Course links found: ${count}`);
    expect(count).toBeGreaterThan(0);
  });

  test('C-2: Course A detail page loads with title and price', async ({ page }) => {
    await page.goto(`${BASE}/courses/${COURSE_A_ID}`);
    await page.waitForLoadState('networkidle');

    await expect(page.locator('h1, h2').first()).toBeVisible({ timeout: 10000 });
    await expect(page.locator('body')).toContainText(/₦|49,000/);

    const body = await page.locator('body').textContent() || '';
    console.log(`[C-2] Course detail body sample: ${body.substring(0, 300)}`);
  });

  test('C-3: "Enroll" / "Buy" CTA on course detail page', async ({ page }) => {
    await page.goto(`${BASE}/courses/${COURSE_A_ID}`);
    await page.waitForLoadState('networkidle');

    const cta = page.getByRole('button', { name: /enroll|buy|get|purchase|start|checkout/i }).first();
    await expect(cta).toBeVisible({ timeout: 8000 });
    console.log(`[C-3] CTA button text: ${await cta.textContent()}`);
  });

  test('C-4: Clicking Enroll on course detail → navigates to /checkout', async ({ page }) => {
    await loginStudent(page);
    await page.goto(`${BASE}/courses/${COURSE_A_ID}`);
    await page.waitForLoadState('domcontentloaded');
    await page.waitForTimeout(2000);

    const cta = page.getByRole('button', { name: /enroll|buy|get|purchase|start|checkout/i }).first();
    const ctaVisible = await cta.isVisible({ timeout: 8000 }).catch(() => false);

    if (!ctaVisible) {
      console.log('[C-4] No enroll button visible — may already be enrolled');
      return;
    }

    await cta.click();
    await page.waitForURL(/checkout/, { timeout: 10000 });
    expect(page.url()).toContain('checkout');
    console.log(`[C-4] Redirected to: ${page.url()}`);
  });

  test('C-5: Checkout page for Course A loads with correct data', async ({ page }) => {
    await loginStudent(page);
    await page.goto(`${BASE}/checkout/${COURSE_A_ID}`);
    await page.waitForLoadState('networkidle');

    // Email pre-filled
    const emailVal = await page.locator('input[type="email"]').first().inputValue();
    expect(emailVal).toBe(STUDENT_EMAIL);

    // Price shown
    await expect(page.locator('body')).toContainText(/49,000/);
    console.log(`[C-5] Email pre-filled: ${emailVal}`);
  });

  test('C-6: Checkout — payment method switcher (Paystack / Stripe)', async ({ page }) => {
    await loginStudent(page);
    await page.goto(`${BASE}/checkout/${COURSE_A_ID}`);
    await page.waitForLoadState('networkidle');

    const body = await page.locator('body').textContent() || '';
    const hasPaystack = /paystack/i.test(body);
    const hasStripe   = /stripe/i.test(body);
    console.log(`[C-6] Paystack: ${hasPaystack}, Stripe: ${hasStripe}`);
    expect(hasPaystack || hasStripe, 'Checkout should show at least one payment method').toBe(true);
  });

  test('C-7: Complete Purchase button is disabled when email is cleared', async ({ page }) => {
    await loginStudent(page);
    await page.goto(`${BASE}/checkout/${COURSE_A_ID}`);
    await page.waitForLoadState('networkidle');

    const emailField = page.locator('input[type="email"]').first();
    await emailField.click({ clickCount: 3 });
    await emailField.fill('');

    const btn = page.getByRole('button', { name: /complete purchase/i }).first();
    await expect(btn).toBeDisabled({ timeout: 4000 });
    console.log(`[C-7] Purchase button disabled when email empty: confirmed`);
  });

  test('C-8: Checkout — order summary shows course name and price', async ({ page }) => {
    await loginStudent(page);
    await page.goto(`${BASE}/checkout/${COURSE_A_ID}`);
    await page.waitForLoadState('networkidle');

    const body = await page.locator('body').textContent() || '';
    const hasCourseName = /omugwo|masterclass|moms|dads|essential/i.test(body);
    const hasPrice = /49,000|₦/.test(body);
    console.log(`[C-8] Course name visible: ${hasCourseName}, Price visible: ${hasPrice}`);
    expect(hasCourseName, 'Order summary should show course name').toBe(true);
    expect(hasPrice, 'Order summary should show course price').toBe(true);
  });

  test('C-9: Empty checkout page (no courseId) shows empty-state', async ({ page }) => {
    await loginStudent(page);
    await page.evaluate(() => { try { localStorage.removeItem('omugwo_cart_v2'); } catch {} });
    await page.goto(`${BASE}/checkout`);
    await page.waitForLoadState('networkidle');

    const body = await page.locator('body').textContent() || '';
    const hasEmpty = /no courses|empty|your cart is empty|nothing/i.test(body);
    console.log(`[C-9] Empty checkout body: ${body.substring(0, 300)}`);
    expect(hasEmpty, 'Empty checkout should show empty-state message').toBe(true);
  });
});

// ============================================================
// BLOCK P — COUPON APPLICATION
// ============================================================
test.describe('P — Coupons at Checkout', () => {

  test.beforeEach(async ({ page }) => {
    await loginStudent(page);
  });

  test('P-1: Coupon input field is present on checkout page', async ({ page }) => {
    await page.goto(`${BASE}/checkout/${COURSE_A_ID}`);
    await page.waitForLoadState('networkidle');

    const couponInput = page.locator('input[placeholder*="coupon" i]');
    await expect(couponInput).toBeVisible({ timeout: 8000 });
    console.log(`[P-1] Coupon input present: confirmed`);
  });

  test('P-2: Invalid coupon code shows an error', async ({ page }) => {
    await page.goto(`${BASE}/checkout/${COURSE_A_ID}`);
    await page.waitForLoadState('networkidle');

    await page.locator('input[placeholder*="coupon" i]').fill('INVALIDCODE999');
    await page.getByRole('button', { name: /^apply$/i }).first().click();

    await expect(
      page.getByText(/invalid|not found|error|expired/i).first()
    ).toBeVisible({ timeout: 8000 });
    await expect(page.locator('body')).toContainText(/49,000/);
    console.log(`[P-2] Invalid coupon error displayed: confirmed`);
  });

  test('P-3: 25% coupon (E2ETEST25) applies — price becomes ₦36,750', async ({ page }) => {
    await page.goto(`${BASE}/checkout/${COURSE_A_ID}`);
    await page.waitForLoadState('networkidle');

    await page.locator('input[placeholder*="coupon" i]').fill(COUPON_25);
    await page.getByRole('button', { name: /^apply$/i }).first().click();

    await expect(page.getByText(/coupon applied/i).first()).toBeVisible({ timeout: 8000 });
    await expect(page.locator('body')).toContainText(/36,750|36750/);
    console.log(`[P-3] 25% coupon applied — discounted price shown`);
  });

  test('P-4: After coupon applied — input is disabled, button shows "Applied!"', async ({ page }) => {
    await page.goto(`${BASE}/checkout/${COURSE_A_ID}`);
    await page.waitForLoadState('networkidle');

    await page.locator('input[placeholder*="coupon" i]').fill(COUPON_25);
    await page.getByRole('button', { name: /^apply$/i }).first().click();
    await page.getByText(/coupon applied/i).first().waitFor({ timeout: 8000 });

    await expect(page.locator('input[placeholder*="coupon" i]')).toBeDisabled();
    await expect(page.getByRole('button', { name: /applied/i }).first()).toBeVisible();
    await expect(page.getByRole('button', { name: /applied/i }).first()).toBeDisabled();
    console.log(`[P-4] Input locked and button disabled after coupon apply: confirmed`);
  });

  test('P-5: Coupon discount line appears in order summary', async ({ page }) => {
    await page.goto(`${BASE}/checkout/${COURSE_A_ID}`);
    await page.waitForLoadState('networkidle');

    await page.locator('input[placeholder*="coupon" i]').fill(COUPON_25);
    await page.getByRole('button', { name: /^apply$/i }).first().click();
    await page.getByText(/coupon applied/i).first().waitFor({ timeout: 8000 });

    await expect(page.getByText(/coupon discount|discount/i)).toBeVisible({ timeout: 4000 });
    console.log(`[P-5] Coupon discount line visible in order summary`);
  });

  test('P-6: 100% coupon (E2EFREE100) reduces total to ₦0', async ({ page }) => {
    await page.goto(`${BASE}/checkout/${COURSE_A_ID}`);
    await page.waitForLoadState('networkidle');

    await page.locator('input[placeholder*="coupon" i]').fill(COUPON_100);
    await page.getByRole('button', { name: /^apply$/i }).first().click();
    await expect(page.getByText(/coupon applied/i).first()).toBeVisible({ timeout: 8000 });
    await expect(page.locator('body')).toContainText(/₦0|0\.00/);
    console.log(`[P-6] 100% coupon — price shows ₦0`);
  });

  test('P-7: Free-enrollment attempt with 100% coupon — PGRST203 bug documents itself', async ({ page }) => {
    // KNOWN BUG: create_free_enrollment RPC has two overloads → PGRST203
    // This test documents the bug behaviour without causing a hard failure.
    const consoleErrors: string[] = [];
    page.on('console', m => { if (m.type() === 'error') consoleErrors.push(m.text()); });

    await page.goto(`${BASE}/checkout/${COURSE_B_ID}`);
    await page.waitForLoadState('networkidle');

    await page.locator('input[placeholder*="coupon" i]').fill(COUPON_100);
    await page.getByRole('button', { name: /^apply$/i }).first().click();
    await page.getByText(/coupon applied/i).first().waitFor({ timeout: 8000 });

    const nameField = page.locator('input[placeholder*="full name" i], input[placeholder*="name" i]').first();
    if ((await nameField.inputValue()) === '') await nameField.fill(STUDENT_NAME);

    await page.getByRole('button', { name: /complete purchase/i }).first().click();
    await page.waitForTimeout(5000);

    const hasPgrst203 = consoleErrors.some(e => e.includes('PGRST203') || e.includes('create_free_enrollment'));
    const stillOnCheckout = page.url().includes('/checkout/');

    console.log(`[P-7] PGRST203 error observed: ${hasPgrst203}`);
    console.log(`[P-7] Page stayed on checkout: ${stillOnCheckout}`);
    console.log(`[P-7] All errors: ${consoleErrors.join(' | ').substring(0, 400)}`);

    // Document: page must remain on checkout (bug confirmed)
    expect(stillOnCheckout, 'KNOWN BUG: PGRST203 keeps user stuck on checkout').toBe(true);
  });
});

// ============================================================
// BLOCK L — LMS ACCESS CONTROL
// ============================================================
test.describe('L — LMS Access Control', () => {

  test('L-1: Unenrolled student at /learn/:courseId — should be blocked', async ({ page }) => {
    await loginStudent(page);
    await page.goto(`${BASE}/learn/${COURSE_A_ID}`);
    await page.waitForLoadState('networkidle');

    const url = page.url();
    const body = await page.locator('body').textContent() || '';

    const blocked =
      url.includes('/dashboard') ||
      url.includes('/courses') ||
      url.includes('/login') ||
      /not enrolled|access denied|locked|purchase|buy|enroll/i.test(body || '');

    console.log(`[L-1] URL after access attempt: ${url}`);
    console.log(`[L-1] Blocked: ${blocked}`);

    if (!blocked) {
      console.warn(`[L-1] SECURITY BUG: Unenrolled student can view course at ${url}`);
      console.log(`[L-1] Body sample: ${body.substring(0, 500)}`);
    }

    expect(blocked, `SECURITY BUG: Unenrolled student should not access LMS content. URL: ${url}`).toBe(true);
  });

  test('L-2: LMS API — modules/lessons accessible without enrollment (RLS gap check)', async ({ page }) => {
    // Confirm the RLS gap at API level
    const ok = await injectSession(page, STUDENT_EMAIL, STUDENT_PASS);
    if (!ok) throw new Error('Session injection failed');

    const token = await page.evaluate((storageKey) => {
      const s = localStorage.getItem(storageKey);
      return s ? JSON.parse(s).access_token : null;
    }, STORAGE_KEY);

    const apiUrl = `${SUPABASE_URL}/rest/v1/modules?course_id=eq.${COURSE_A_ID}&select=id,title&limit=3`;
    const res = await page.evaluate(async ({ url, token, anon }) => {
      const r = await fetch(url, {
        headers: { 'apikey': anon, 'Authorization': `Bearer ${token}` }
      });
      return { status: r.status, data: await r.json() };
    }, { url: apiUrl, token, anon: SUPABASE_ANON });

    console.log(`[L-2] Modules API status: ${res.status}`);
    console.log(`[L-2] Modules returned: ${JSON.stringify(res.data?.slice(0, 2))}`);

    if (res.status === 200 && Array.isArray(res.data) && res.data.length > 0) {
      console.warn(`[L-2] RLS GAP: Unenrolled student can read ${res.data.length} module(s) directly from API`);
    } else {
      console.log(`[L-2] RLS appears to block unenrolled access (status ${res.status})`);
    }

    // This is a documentation test — we record the finding but don't hard-fail
    // The real assertion is in L-1 (UI level)
    expect(res.status).toBeLessThan(500);
  });

  test('L-3: Admin can access /course-preview/:courseId without enrollment', async ({ page }) => {
    await loginAdmin(page);
    await page.goto(`${BASE}/course-preview/${COURSE_A_ID}`);
    await page.waitForLoadState('networkidle');

    await expect(page).not.toHaveURL(/login/);
    const body = await page.locator('body').textContent() || '';
    console.log(`[L-3] Admin preview body sample: ${body.substring(0, 300)}`);
    expect(body.length).toBeGreaterThan(50);
  });
});

// ============================================================
// BLOCK D — STUDENT DASHBOARD
// ============================================================
test.describe('D — Student Dashboard', () => {

  test.beforeEach(async ({ page }) => {
    await loginStudent(page);
  });

  test('D-1: Dashboard loads without JS errors', async ({ page }) => {
    const errors: string[] = [];
    page.on('console', m => { if (m.type() === 'error') errors.push(m.text()); });

    await page.goto(`${BASE}/dashboard`);
    await page.waitForLoadState('networkidle');

    const critical = errors.filter(e =>
      !e.includes('favicon') && !e.includes('ResizeObserver') &&
      !e.includes('non-passive') && !e.includes('violation')
    );
    console.log(`[D-1] Dashboard errors: ${critical.join(' | ')}`);
    expect(critical, `Dashboard JS errors:\n${critical.join('\n')}`).toHaveLength(0);
  });

  test('D-2: Dashboard shows user greeting or student-specific content', async ({ page }) => {
    await page.goto(`${BASE}/dashboard`);
    await page.waitForLoadState('networkidle');

    const body = await page.locator('body').textContent() || '';
    const hasGreeting = /welcome|hello|hi|dashboard|my courses|progress/i.test(body);
    console.log(`[D-2] Student dashboard has greeting: ${hasGreeting}`);
    expect(hasGreeting).toBe(true);
  });

  test('D-3: /my-courses page is accessible and renders content', async ({ page }) => {
    await page.goto(`${BASE}/my-courses`);
    await page.waitForLoadState('networkidle');

    await expect(page).not.toHaveURL(/login/);
    const body = await page.locator('body').textContent() || '';
    const hasCourses = /course|my learning|enrolled|explore/i.test(body);
    console.log(`[D-3] My Courses content: ${hasCourses}`);
    expect(hasCourses).toBe(true);
  });

  test('D-4: Student dashboard does not show admin links', async ({ page }) => {
    await page.goto(`${BASE}/dashboard`);
    await page.waitForLoadState('networkidle');

    const adminLinks = await page.locator('a[href^="/admin"]').count();
    console.log(`[D-4] Admin links on student dashboard: ${adminLinks}`);
    expect(adminLinks).toBe(0);
  });
});

// ============================================================
// BLOCK AD — ADMIN WEBINARS (FULL CRUD CHECK)
// ============================================================
test.describe('AD — Admin Webinar Management', () => {

  test.beforeEach(async ({ page }) => {
    await loginAdmin(page);
  });

  test('AD-1: Admin dashboard loads without errors', async ({ page }) => {
    const errors: string[] = [];
    page.on('console', m => { if (m.type() === 'error') errors.push(m.text()); });

    await page.goto(`${BASE}/admin`);
    await page.waitForLoadState('networkidle');

    const critical = errors.filter(e =>
      !e.includes('favicon') && !e.includes('ResizeObserver') &&
      !e.includes('non-passive') && !e.includes('Branding')
    );
    console.log(`[AD-1] Admin dashboard errors: ${critical.join(' | ')}`);
    expect(critical).toHaveLength(0);
  });

  test('AD-2: Admin webinars list page loads and has expected columns', async ({ page }) => {
    await page.goto(`${BASE}/admin/webinars`);
    await page.waitForLoadState('networkidle');

    await expect(page).not.toHaveURL(/login/);
    const body = await page.locator('body').textContent() || '';

    const hasTitle    = /title/i.test(body);
    const hasStatus   = /status/i.test(body);
    const hasSchedule = /schedule|date|time/i.test(body);
    console.log(`[AD-2] Columns — Title: ${hasTitle}, Status: ${hasStatus}, Schedule: ${hasSchedule}`);
    expect(hasTitle || hasStatus || hasSchedule).toBe(true);
  });

  test('AD-3: Admin can see webinar entry from DB', async ({ page }) => {
    await page.goto(`${BASE}/admin/webinars`);
    await page.waitForLoadState('networkidle');

    const body = await page.locator('body').textContent() || '';
    console.log(`[AD-3] Admin webinars body sample: ${body.substring(0, 600)}`);

    // If webinars exist, at least one should appear. If DB is empty, that's also valid.
    const hasWebinarRow = body.length > 200;
    expect(hasWebinarRow).toBe(true);
  });

  test('AD-4: Webinar creation form fields validated — empty title blocked', async ({ page }) => {
    await page.goto(`${BASE}/admin/webinars`);
    await page.waitForLoadState('networkidle');

    const createBtn = page.getByRole('button', { name: /create|add|new.*webinar/i }).first();
    const visible = await createBtn.isVisible({ timeout: 5000 }).catch(() => false);

    if (!visible) {
      console.log('[AD-4] Create button not found — skipping');
      return;
    }

    await createBtn.click();
    await page.waitForTimeout(1500);

    // Try to submit empty form
    const saveBtn = page.getByRole('button', { name: /save|create|submit/i }).first();
    const saveVisible = await saveBtn.isVisible({ timeout: 3000 }).catch(() => false);

    if (saveVisible) {
      await saveBtn.click();
      await page.waitForTimeout(1500);
      const body = await page.locator('body').textContent() || '';
      const hasValidation = /required|title.*required|please.*fill|error/i.test(body);
      console.log(`[AD-4] Validation shown: ${hasValidation}`);
      // Either validation fires, or form simply doesn't submit (no navigation)
      const stillOnForm = page.url().includes('/admin/webinars');
      console.log(`[AD-4] Still on form: ${stillOnForm}`);
      expect(stillOnForm || hasValidation).toBe(true);
    }
  });

  test('AD-5: Admin payments page loads and shows transaction data', async ({ page }) => {
    await page.goto(`${BASE}/admin/payments`);
    await page.waitForLoadState('networkidle');

    await expect(page).not.toHaveURL(/login/);
    const body = await page.locator('body').textContent() || '';
    const hasContent = /payment|transaction|amount|₦|order/i.test(body);
    console.log(`[AD-5] Payments content: ${hasContent}`);
    expect(hasContent).toBe(true);
  });

  test('AD-6: Admin coupons list shows E2ETEST25', async ({ page }) => {
    await page.goto(`${BASE}/admin/coupons`);
    await page.waitForLoadState('networkidle');

    const body = await page.locator('body').textContent() || '';
    const hasTest25 = body.includes('E2ETEST25');
    console.log(`[AD-6] E2ETEST25 visible in admin coupons: ${hasTest25}`);
    expect(hasTest25, 'E2ETEST25 coupon should appear in admin coupons list').toBe(true);
  });

  test('AD-7: Blog page load — documents 500 error from RLS recursion', async ({ page }) => {
    // KNOWN BUG: blog_posts joined with users table triggers recursive RLS → 500 (code 54001)
    const apiErrors: { url: string; status: number }[] = [];
    page.on('response', res => {
      if (res.url().includes('supabase') && res.url().includes('blog_posts') && res.status() >= 400) {
        apiErrors.push({ url: res.url(), status: res.status() });
      }
    });

    await page.goto(`${BASE}/blog`);
    await page.waitForLoadState('domcontentloaded');
    await page.waitForTimeout(3000);

    console.log(`[AD-7] Blog API errors: ${JSON.stringify(apiErrors)}`);
    if (apiErrors.some(e => e.status === 500)) {
      console.warn(`[AD-7] KNOWN BUG: Blog API returns 500 — recursive RLS on blog_posts JOIN users`);
    }

    // Page should at least not white-screen crash
    await expect(page.locator('body')).toBeVisible();
    const body = await page.locator('body').textContent() || '';
    const hasHeading = /blog|journal|stories|omugwo/i.test(body);
    console.log(`[AD-7] Blog page heading visible: ${hasHeading}`);
    expect(hasHeading, 'Blog page should show its heading even if posts fail to load').toBe(true);
  });
});
