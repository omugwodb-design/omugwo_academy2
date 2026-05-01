/**
 * QA suite for the CEO copy rewrite pages (April 2026 implementation).
 *
 * Verifies:
 *   - Every new/changed page loads without JS errors
 *   - The navbar/header is rendered on every page
 *   - Footer is rendered on every page
 *   - Key copy elements are present
 *   - Breadcrumb / back navigation behaves correctly
 *   - Internal links resolve
 */

import { test, expect, type Page } from '@playwright/test';

const BASE = process.env.BASE_URL || 'http://localhost:3000';

type PageDef = {
  path: string;
  name: string;
  // text snippets that MUST appear on the page
  expects: RegExp[];
};

const PAGES: PageDef[] = [
  {
    path: '/',
    name: 'Home',
    expects: [
      /first 40 days/i,
      /A structured, medically grounded system of care/i,
      /Two weeks from now/i,
      /Postpartum is not a solo journey/i,
      /First 40 Days/i,
    ],
  },
  {
    path: '/about',
    name: 'About',
    expects: [
      /About Omugwo Academy/i,
      /Something has changed/i,
      /formation period/i,
      /African families have understood/i,
      /Postpartum care is not a luxury/i,
      /Our Mission/i,
      /Our Vision/i,
    ],
  },
  {
    path: '/drmegor',
    name: 'Dr. Megor',
    expects: [
      /A Personal Story/i,
      /I became a doctor before I became a mother/i,
      /My journey/i,
      /Every society is ultimately built/i,
      /Mark/i,
      /Book a Consultation/i,
    ],
  },
  {
    path: '/service',
    name: 'Service',
    expects: [
      /This is where we begin/i,
      /Three perspectives\. One coherent approach/i,
      /Pregnancy & Postpartum Consultation/i,
      /Comprehensive Postpartum Preparation Plan/i,
      /Book a Consultation/i,
    ],
  },
  {
    path: '/meet-us',
    name: 'Meet Us',
    expects: [
      /The People Behind Omugwo Academy/i,
      /Dr\. Megor Ikuenobe/i,
    ],
  },
  {
    path: '/contact',
    name: 'Contact',
    expects: [
      /Contact us/i,
      /respond within two business days/i,
      /Common questions/i,
      /What courses do you offer/i,
      /@omugwoacademy/i,
    ],
  },
  {
    path: '/blog',
    name: 'Blog',
    expects: [
      /Read\. Understand\. Return when you need to/i,
      /Knowledge given at the right moment/i,
    ],
  },
];

const collectErrors = (page: Page) => {
  const errors: string[] = [];
  page.on('pageerror', (e) => errors.push(`pageerror: ${e.message}`));
  page.on('console', (msg) => {
    if (msg.type() === 'error') errors.push(`console: ${msg.text()}`);
  });
  return errors;
};

const filterCriticalErrors = (errors: string[]) =>
  errors.filter((e) =>
    !e.includes('favicon') &&
    !e.includes('ResizeObserver') &&
    !e.includes('non-passive') &&
    !e.includes('violation') &&
    !e.includes('Realtime') &&
    !e.includes('Failed to load resource') &&
    !e.includes('net::ERR_') &&
    !e.includes('[BrandingProvider]')
  );

// ─────────────────────────────────────────────────────────────────────
test.describe('NP — New Pages — load + content + chrome', () => {
  for (const p of PAGES) {
    test(`NP: ${p.name} (${p.path}) loads, has nav + footer, no JS errors`, async ({ page }) => {
      const errors = collectErrors(page);

      await page.goto(`${BASE}${p.path}`);
      await page.waitForLoadState('domcontentloaded');

      // Wait until the page has rendered its <h1> (or up to 8s) so SmartHome
      // and DynamicSitePage have time to resolve Supabase data.
      await page.locator('h1').first().waitFor({ state: 'visible', timeout: 8000 }).catch(() => {});
      await page.waitForTimeout(1500);

      // Header / navbar must be visible
      const navCount = await page.locator('nav, header').count();
      expect(navCount, 'page must render <nav> or <header>').toBeGreaterThan(0);

      // Footer must be present
      const footerCount = await page.locator('footer').count();
      expect(footerCount, 'page must render <footer>').toBeGreaterThan(0);

      // Body should have substantial content
      const body = (await page.locator('body').textContent()) || '';
      expect(body.length, 'page should have content').toBeGreaterThan(500);

      // Required copy snippets
      for (const re of p.expects) {
        expect(body, `${p.name} must contain ${re}`).toMatch(re);
      }

      // No critical JS errors
      const critical = filterCriticalErrors(errors);
      if (critical.length > 0) {
        console.log(`[NP-${p.name}] critical errors:`, critical.slice(0, 3));
      }
      expect(critical, `${p.name} should have zero critical JS errors`).toHaveLength(0);
    });
  }
});

// ─────────────────────────────────────────────────────────────────────
test.describe('NV — Navigation — nav links work and resolve', () => {
  test('NV-1: Navbar contains the new nav items (Service, Meet Us)', async ({ page }) => {
    await page.goto(`${BASE}/`);
    await page.waitForLoadState('domcontentloaded');
    await page.waitForTimeout(1500);
    const body = (await page.locator('body').textContent()) || '';
    expect(body).toMatch(/Service/);
    expect(body).toMatch(/Meet Us/i);
  });

  test('NV-2: Header CTA reads "Explore Courses" not "Start Learning"', async ({ page }) => {
    await page.goto(`${BASE}/`);
    await page.waitForLoadState('domcontentloaded');
    await page.waitForTimeout(1500);
    const ctaCount = await page.getByRole('link', { name: /Explore Courses/i }).count();
    expect(ctaCount).toBeGreaterThan(0);
    const startLearning = await page.getByText(/Start Learning/).count();
    expect(startLearning, '"Start Learning" should not appear in header').toBe(0);
  });

  test('NV-3: Footer tagline matches CEO doc', async ({ page }) => {
    await page.goto(`${BASE}/`);
    await page.waitForLoadState('domcontentloaded');
    await page.waitForTimeout(1500);
    const footer = (await page.locator('footer').textContent()) || '';
    expect(footer).toMatch(/Every mother deserves to be held/);
  });

  test('NV-4: /contact-us redirects to /contact', async ({ page }) => {
    await page.goto(`${BASE}/contact-us`);
    await page.waitForLoadState('domcontentloaded');
    await page.waitForTimeout(1000);
    expect(page.url()).toMatch(/\/contact($|\?|#)/);
  });

  test('NV-5: About → Read Dr. Megor link goes to /drmegor', async ({ page }) => {
    await page.goto(`${BASE}/about`);
    await page.waitForLoadState('domcontentloaded');
    await page.waitForTimeout(2000);
    const drMegorLink = page.getByRole('link', { name: /Read Dr\. Megor/i }).first();
    await drMegorLink.click();
    await page.waitForLoadState('domcontentloaded');
    await page.waitForTimeout(1500);
    expect(page.url()).toContain('/drmegor');
  });

  test('NV-6: Meet Us → Dr. Megor card links to /drmegor', async ({ page }) => {
    await page.goto(`${BASE}/meet-us`);
    await page.waitForLoadState('domcontentloaded');
    await page.waitForTimeout(2000);
    const link = page.locator('a[href="/drmegor"]').first();
    await link.click();
    await page.waitForLoadState('domcontentloaded');
    await page.waitForTimeout(1500);
    expect(page.url()).toContain('/drmegor');
  });
});

// ─────────────────────────────────────────────────────────────────────
test.describe('BC — Breadcrumb / Back Navigation', () => {
  test('BC-1: From /about → /drmegor (via Link) → back returns to /about', async ({ page }) => {
    // We start on /about and navigate to /drmegor by CLICKING a Link.
    // page.goto triggers a full reload (resets React state) which would defeat
    // the breadcrumb's session-storage tracking. Real users navigate via
    // <Link /> clicks — the test should mirror that.
    await page.goto(`${BASE}/about`);
    await page.waitForLoadState('domcontentloaded');
    await page.locator('h1').first().waitFor({ state: 'visible', timeout: 8000 });

    // Click the "Read Dr. Megor's story" link inside /about
    await page.getByRole('link', { name: /Read Dr\. Megor/i }).first().click();
    await page.waitForLoadState('domcontentloaded');
    await page.waitForTimeout(2000);
    expect(page.url()).toContain('/drmegor');

    // The breadcrumb should now know we came from /about
    const back = page.getByRole('button', { name: /back/i });
    const hasBack = await back.first().isVisible({ timeout: 3000 }).catch(() => false);
    console.log(`[BC-1] back affordance visible: ${hasBack}`);
    expect(hasBack, 'BackBreadcrumb should be visible on /drmegor').toBe(true);

    // Label should reflect /about
    const label = (await back.first().textContent()) || '';
    console.log(`[BC-1] breadcrumb label: ${label}`);
    expect(label, 'breadcrumb should mention "about"').toMatch(/about/i);

    await back.first().click();
    await page.waitForTimeout(1500);
    expect(page.url(), 'should be back on /about').toContain('/about');
  });

  test('BC-2: From /meet-us → /drmegor (via card) → back returns to /meet-us', async ({ page }) => {
    await page.goto(`${BASE}/meet-us`);
    await page.waitForLoadState('domcontentloaded');
    await page.locator('h1').first().waitFor({ state: 'visible', timeout: 8000 });

    await page.locator('a[href="/drmegor"]').first().click();
    await page.waitForLoadState('domcontentloaded');
    await page.waitForTimeout(2000);
    expect(page.url()).toContain('/drmegor');

    const back = page.getByRole('button', { name: /back/i }).first();
    const label = (await back.textContent()) || '';
    console.log(`[BC-2] breadcrumb label: ${label}`);
    expect(label, 'breadcrumb should mention "meet"').toMatch(/meet/i);

    await back.click();
    await page.waitForTimeout(1500);
    expect(page.url(), 'should be back on /meet-us').toContain('/meet-us');
  });

  test('BC-3: Direct visit /service shows fallback breadcrumb that goes Home', async ({ page }) => {
    // Direct entry — no in-app referrer. Breadcrumb should fall back to Home.
    await page.goto(`${BASE}/service`);
    await page.waitForLoadState('domcontentloaded');
    await page.locator('h1').first().waitFor({ state: 'visible', timeout: 8000 });

    const back = page.getByRole('button', { name: /back/i }).first();
    const visible = await back.isVisible({ timeout: 3000 }).catch(() => false);
    expect(visible, 'BackBreadcrumb visible on direct visit').toBe(true);

    const label = (await back.textContent()) || '';
    console.log(`[BC-3] direct-entry fallback label: ${label}`);
    expect(label, 'fallback should be Home').toMatch(/home/i);

    await back.click();
    await page.waitForTimeout(1500);
    expect(page.url().replace(BASE, '').replace(/\/$/, ''), 'should be on /').toBe('');
  });

});
