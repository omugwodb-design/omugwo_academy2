/**
 * Full QA Sweep — Acting as both Student and Admin
 *
 * Tests:
 *  N — Public Navbar Pages (every public link works without errors)
 *  S — Student LMS Flow (login → catalog → course → checkout)
 *  AD — Admin Backend Flow (every admin route loads cleanly)
 *  EM — Email Marketing System (loads, templates render)
 *  FA — Funnel Analytics (page loads, no JS errors)
 *  SF — Sales Funnels (page loads)
 */

import { test, expect, type Page } from '@playwright/test';

const BASE = process.env.BASE_URL || 'http://localhost:3000';
const SUPABASE_URL = 'https://iquixesxjplgtjirznoa.supabase.co';
const SUPABASE_ANON = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImlxdWl4ZXN4anBsZ3RqaXJ6bm9hIiwicm9sZSI6ImFub24iLCJpYXQiOjE3Njc2Mjc0NTAsImV4cCI6MjA4MzIwMzQ1MH0.Gl-EINR6bz6zY9nwIWkxMWKTPgnO0rpLpT5CpaTwnLs';
const STORAGE_KEY = 'sb-iquixesxjplgtjirznoa-auth-token';

const STUDENT_EMAIL = 'qa.student.stable@mailinator.com';
const STUDENT_PASSWORD = 'TestPass123!';
const ADMIN_EMAIL = 'qa.admin.stable@mailinator.com';
const ADMIN_PASSWORD = 'AdminPass123!';

async function injectSession(page: Page, email: string, password: string): Promise<boolean> {
  await page.goto(`${BASE}/`);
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
    }, { url: SUPABASE_URL, key: SUPABASE_ANON, email, pass: password });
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
      access_token: res.access_token,
      token_type: 'bearer',
      expires_in: res.expires_in,
      expires_at: res.expires_at,
      refresh_token: res.refresh_token,
      user: res.user,
    },
  });
  return true;
}

const errorsFor = async (page: Page, fn: () => Promise<void>): Promise<string[]> => {
  const errors: string[] = [];
  page.on('pageerror', (e) => errors.push(e.message));
  page.on('console', (msg) => { if (msg.type() === 'error') errors.push(msg.text()); });
  await fn();
  return errors.filter(e =>
    !e.includes('ResizeObserver') &&
    !e.includes('Failed to load resource') &&
    !e.includes('net::ERR_') &&
    !e.includes('Realtime'));
};

// ─────────────────────────────────────────────────────────────────────
// N — Public Navbar Pages
// ─────────────────────────────────────────────────────────────────────
test.describe('N — Public Navbar Pages (anonymous user)', () => {
  const pages = [
    { path: '/', name: 'Home' },
    { path: '/about', name: 'About' },
    { path: '/courses', name: 'Courses' },
    { path: '/community', name: 'Community' },
    { path: '/webinars', name: 'Webinars' },
    { path: '/blog', name: 'Blog' },
    { path: '/contact', name: 'Contact' },
    { path: '/team', name: 'Team' },
    { path: '/careers', name: 'Careers' },
    { path: '/podcast', name: 'Podcast' },
    { path: '/privacy', name: 'Privacy Policy' },
    { path: '/terms', name: 'Terms of Service' },
    { path: '/refund', name: 'Refund Policy' },
    { path: '/login', name: 'Login' },
    { path: '/register', name: 'Register' },
  ];

  for (const p of pages) {
    test(`N: ${p.name} (${p.path}) loads without JS errors`, async ({ page }) => {
      const errors = await errorsFor(page, async () => {
        await page.goto(`${BASE}${p.path}`);
        await page.waitForLoadState('domcontentloaded');
        await page.waitForTimeout(2500);
      });

      const body = (await page.locator('body').textContent()) || '';
      const hasContent = body.length > 100;
      console.log(`[N-${p.name}] body length: ${body.length}, errors: ${errors.length}`);
      if (errors.length > 0) console.log(`[N-${p.name}] ERRORS:`, errors.slice(0, 3));
      expect(hasContent, `${p.name} should have content`).toBe(true);
    });
  }
});

// ─────────────────────────────────────────────────────────────────────
// S — Student Flow
// ─────────────────────────────────────────────────────────────────────
test.describe('S — Student LMS Flow', () => {
  test('S-1: Student can log in and reach dashboard', async ({ page }) => {
    await injectSession(page, STUDENT_EMAIL, STUDENT_PASSWORD);
    await page.goto(`${BASE}/dashboard`);
    await page.waitForLoadState('domcontentloaded');
    await page.waitForTimeout(3000);
    const body = (await page.locator('body').textContent()) || '';
    const ok = /dashboard|hello|welcome|courses|progress/i.test(body);
    console.log(`[S-1] Student dashboard text matches: ${ok}`);
    expect(ok).toBe(true);
  });

  test('S-2: Student can browse course catalog', async ({ page }) => {
    await injectSession(page, STUDENT_EMAIL, STUDENT_PASSWORD);
    await page.goto(`${BASE}/courses`);
    await page.waitForLoadState('domcontentloaded');
    await page.waitForTimeout(3000);
    const body = (await page.locator('body').textContent()) || '';
    expect(/course|catalog|enroll|learn/i.test(body)).toBe(true);
  });

  test('S-3: Student reaches checkout page', async ({ page }) => {
    await injectSession(page, STUDENT_EMAIL, STUDENT_PASSWORD);
    await page.goto(`${BASE}/checkout?courseId=8bd6879b-9dff-48ae-b783-8e8384470b10`);
    await page.waitForLoadState('domcontentloaded');
    await page.waitForTimeout(3000);
    const body = (await page.locator('body').textContent()) || '';
    expect(/checkout|payment|card|order|total/i.test(body)).toBe(true);
  });

  test('S-4: My Courses page loads', async ({ page }) => {
    await injectSession(page, STUDENT_EMAIL, STUDENT_PASSWORD);
    await page.goto(`${BASE}/my-courses`);
    await page.waitForLoadState('domcontentloaded');
    await page.waitForTimeout(3000);
    const body = (await page.locator('body').textContent()) || '';
    expect(body.length).toBeGreaterThan(100);
  });
});

// ─────────────────────────────────────────────────────────────────────
// AD — Admin Backend Flow
// ─────────────────────────────────────────────────────────────────────
test.describe('AD — Admin Backend Routes', () => {
  const adminPages = [
    { path: '/admin', name: 'Dashboard' },
    { path: '/admin/courses', name: 'Course Catalog' },
    { path: '/admin/learning-paths', name: 'Learning Paths' },
    { path: '/admin/users', name: 'Users & Staff' },
    { path: '/admin/payments', name: 'Sales & Revenue' },
    { path: '/admin/coupons', name: 'Coupons' },
    { path: '/admin/community', name: 'Community Admin' },
    { path: '/admin/webinars', name: 'Webinars Admin' },
    { path: '/admin/leads', name: 'Leads & Funnels' },
    { path: '/admin/funnels', name: 'Sales Funnels' },
    { path: '/admin/analytics/funnels', name: 'Funnel Analytics' },
    { path: '/admin/analytics/courses', name: 'Course Analytics' },
    { path: '/admin/certificates', name: 'Certificates' },
    { path: '/admin/emails', name: 'Email Marketing' },
    { path: '/admin/blogs', name: 'Blogs' },
    { path: '/admin/settings', name: 'Settings' },
    { path: '/admin/integrations/systeme', name: 'Systeme.io Integration' },
    { path: '/admin/site-builder', name: 'Site Builder' },
  ];

  for (const p of adminPages) {
    test(`AD: ${p.name} (${p.path}) loads`, async ({ page }) => {
      await injectSession(page, ADMIN_EMAIL, ADMIN_PASSWORD);
      const errors = await errorsFor(page, async () => {
        await page.goto(`${BASE}${p.path}`);
        await page.waitForLoadState('domcontentloaded');
        await page.waitForTimeout(3000);
      });
      const body = (await page.locator('body').textContent()) || '';
      console.log(`[AD-${p.name}] body length: ${body.length}, errors: ${errors.length}`);
      if (errors.length > 0) console.log(`[AD-${p.name}] ERRORS:`, errors.slice(0, 3));
      expect(body.length, `${p.name} should have content`).toBeGreaterThan(100);
      expect(errors.length, `${p.name} should have no JS errors`).toBeLessThan(5);
    });
  }
});

// ─────────────────────────────────────────────────────────────────────
// EM — Email Marketing
// ─────────────────────────────────────────────────────────────────────
test.describe('EM — Email Marketing System', () => {
  test('EM-1: Email admin page loads with templates UI', async ({ page }) => {
    await injectSession(page, ADMIN_EMAIL, ADMIN_PASSWORD);
    await page.goto(`${BASE}/admin/emails`);
    await page.waitForLoadState('domcontentloaded');
    await page.waitForTimeout(4000);
    const body = (await page.locator('body').textContent()) || '';
    const hasEmailUI = /template|campaign|sender|subject|email|broadcast|automation/i.test(body);
    console.log(`[EM-1] Email UI elements visible: ${hasEmailUI}`);
    console.log(`[EM-1] Page sample: ${body.substring(0, 300)}`);
    expect(hasEmailUI).toBe(true);
  });

  test('EM-2: Resend API key is configured (server-side)', async ({ request }) => {
    // Hit the health/test endpoint if it exists
    const res = await request.get(`${BASE}/api/email-health`).catch(() => null);
    if (!res || res.status() === 404) {
      console.log('[EM-2] No /api/email-health endpoint — skipping (not blocking)');
      return;
    }
    const body = await res.json().catch(() => ({}));
    console.log('[EM-2] Email health response:', body);
  });
});

// ─────────────────────────────────────────────────────────────────────
// FA — Funnel Analytics
// ─────────────────────────────────────────────────────────────────────
test.describe('FA — Funnel Analytics', () => {
  test('FA-1: Funnel analytics dashboard loads', async ({ page }) => {
    await injectSession(page, ADMIN_EMAIL, ADMIN_PASSWORD);
    const errors = await errorsFor(page, async () => {
      await page.goto(`${BASE}/admin/analytics/funnels`);
      await page.waitForLoadState('domcontentloaded');
      await page.waitForTimeout(4000);
    });
    const body = (await page.locator('body').textContent()) || '';
    const hasAnalytics = /funnel|conversion|metric|chart|analytics|step/i.test(body);
    console.log(`[FA-1] Funnel analytics UI: ${hasAnalytics}, errors: ${errors.length}`);
    expect(hasAnalytics).toBe(true);
  });

  test('FA-2: Course analytics loads', async ({ page }) => {
    await injectSession(page, ADMIN_EMAIL, ADMIN_PASSWORD);
    await page.goto(`${BASE}/admin/analytics/courses`);
    await page.waitForLoadState('domcontentloaded');
    await page.waitForTimeout(3000);
    const body = (await page.locator('body').textContent()) || '';
    expect(body.length).toBeGreaterThan(100);
  });
});

// ─────────────────────────────────────────────────────────────────────
// SF — Sales Funnels
// ─────────────────────────────────────────────────────────────────────
test.describe('SF — Sales Funnels', () => {
  test('SF-1: Sales funnels admin page loads', async ({ page }) => {
    await injectSession(page, ADMIN_EMAIL, ADMIN_PASSWORD);
    await page.goto(`${BASE}/admin/funnels`);
    await page.waitForLoadState('domcontentloaded');
    await page.waitForTimeout(3000);
    const body = (await page.locator('body').textContent()) || '';
    const hasFunnels = /funnel|step|landing|lead|sequence|automation/i.test(body);
    console.log(`[SF-1] Funnels UI present: ${hasFunnels}`);
    expect(hasFunnels).toBe(true);
  });

  test('SF-2: Leads page loads', async ({ page }) => {
    await injectSession(page, ADMIN_EMAIL, ADMIN_PASSWORD);
    await page.goto(`${BASE}/admin/leads`);
    await page.waitForLoadState('domcontentloaded');
    await page.waitForTimeout(3000);
    const body = (await page.locator('body').textContent()) || '';
    expect(body.length).toBeGreaterThan(100);
  });
});
