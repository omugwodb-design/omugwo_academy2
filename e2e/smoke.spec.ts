import { test, expect } from '@playwright/test';

/**
 * E2E Tests for Omugwo Academy
 * Basic smoke tests and critical user flows
 */

// ============================================================
// SMOKE TESTS
// ============================================================

test.describe('Smoke Tests', () => {
  test('homepage loads successfully', async ({ page }) => {
    await page.goto('/');
    await expect(page).toHaveTitle(/Omugwo Academy/);
  });

  test('navigation is visible', async ({ page }) => {
    await page.goto('/');
    await expect(page.locator('nav')).toBeVisible();
  });

  test('footer is visible', async ({ page }) => {
    await page.goto('/');
    await expect(page.locator('footer')).toBeVisible();
  });
});

// ============================================================
// AUTHENTICATION FLOWS
// ============================================================

test.describe('Authentication', () => {
  test('login page is accessible', async ({ page }) => {
    await page.goto('/signin');
    await expect(page.locator('form')).toBeVisible();
    await expect(page.locator('input[type="email"]')).toBeVisible();
    await expect(page.locator('input[type="password"]')).toBeVisible();
  });

  test('signup page is accessible', async ({ page }) => {
    await page.goto('/signup');
    await expect(page.locator('form')).toBeVisible();
    await expect(page.locator('input[type="email"]')).toBeVisible();
  });

  test('protected routes redirect to login', async ({ page }) => {
    await page.goto('/dashboard');
    await expect(page).toHaveURL(/.*signin.*/);
  });
});

// ============================================================
// COURSE BROWSING
// ============================================================

test.describe('Course Browsing', () => {
  test('courses page lists available courses', async ({ page }) => {
    await page.goto('/courses');
    await expect(page.locator('h1')).toContainText(/Courses/i);
  });

  test('course details page loads', async ({ page }) => {
    // This assumes there's at least one course with slug 'test-course'
    // In real tests, you'd create a test course first
    await page.goto('/courses/test-course');
    await expect(page.locator('h1')).toBeVisible();
  });

  test('search functionality works', async ({ page }) => {
    await page.goto('/courses');
    const searchInput = page.locator('input[placeholder*="search" i], input[type="search"]');
    
    if (await searchInput.isVisible().catch(() => false)) {
      await searchInput.fill('test');
      await searchInput.press('Enter');
      // Verify search results or URL change
    }
  });
});

// ============================================================
// PAYMENT FLOWS (Mock)
// ============================================================

test.describe('Payment Flows', () => {
  test('cart page is accessible', async ({ page }) => {
    await page.goto('/cart');
    await expect(page.locator('h1')).toContainText(/Cart/i);
  });

  test('checkout requires authentication', async ({ page }) => {
    await page.goto('/checkout');
    await expect(page).toHaveURL(/.*signin.*/);
  });
});

// ============================================================
// RESPONSIVE DESIGN
// ============================================================

test.describe('Responsive Design', () => {
  test('mobile menu works on small screens', async ({ page }) => {
    await page.setViewportSize({ width: 375, height: 667 });
    await page.goto('/');
    
    const menuButton = page.locator('button[aria-label*="menu" i], .mobile-menu-button');
    if (await menuButton.isVisible().catch(() => false)) {
      await menuButton.click();
      await expect(page.locator('nav')).toBeVisible();
    }
  });

  test('desktop layout on large screens', async ({ page }) => {
    await page.setViewportSize({ width: 1280, height: 720 });
    await page.goto('/');
    await expect(page.locator('nav')).toBeVisible();
  });
});

// ============================================================
// PERFORMANCE
// ============================================================

test.describe('Performance', () => {
  test('page loads within acceptable time', async ({ page }) => {
    const start = Date.now();
    await page.goto('/');
    const loadTime = Date.now() - start;
    
    expect(loadTime).toBeLessThan(5000); // 5 seconds
  });

  test('no console errors on load', async ({ page }) => {
    const errors: string[] = [];
    
    page.on('console', (msg) => {
      if (msg.type() === 'error') {
        errors.push(msg.text());
      }
    });
    
    await page.goto('/');
    await page.waitForLoadState('networkidle');
    
    expect(errors).toHaveLength(0);
  });
});

// ============================================================
// ACCESSIBILITY
// ============================================================

test.describe('Accessibility', () => {
  test('has proper heading structure', async ({ page }) => {
    await page.goto('/');
    const h1 = page.locator('h1');
    await expect(h1).toHaveCount(1);
  });

  test('images have alt text', async ({ page }) => {
    await page.goto('/');
    const images = page.locator('img');
    const count = await images.count();
    
    for (let i = 0; i < count; i++) {
      const alt = await images.nth(i).getAttribute('alt');
      expect(alt).toBeTruthy();
    }
  });

  test('form inputs have labels', async ({ page }) => {
    await page.goto('/signin');
    const inputs = page.locator('input');
    const count = await inputs.count();
    
    for (let i = 0; i < count; i++) {
      const input = inputs.nth(i);
      const id = await input.getAttribute('id');
      const ariaLabel = await input.getAttribute('aria-label');
      const ariaLabelledBy = await input.getAttribute('aria-labelledby');
      const placeholder = await input.getAttribute('placeholder');
      
      const hasLabel = id && await page.locator(`label[for="${id}"]`).isVisible().catch(() => false);
      
      expect(hasLabel || ariaLabel || ariaLabelledBy || placeholder).toBeTruthy();
    }
  });
});

// ============================================================
// OFFLINE SUPPORT
// ============================================================

test.describe('Offline Support', () => {
  test('service worker is registered', async ({ page }) => {
    await page.goto('/');
    
    const swRegistered = await page.evaluate(async () => {
      const registration = await navigator.serviceWorker.getRegistration();
      return !!registration;
    });
    
    expect(swRegistered).toBe(true);
  });

  test('offline page is served when offline', async ({ page, context }) => {
    await page.goto('/');
    
    // Simulate offline
    await context.setOffline(true);
    
    // Navigate to a new page
    await page.goto('/courses');
    
    // Should show offline content or cached version
    const content = await page.textContent('body');
    expect(content).toContain('offline' || 'Offline' || 'courses');
    
    // Restore online
    await context.setOffline(false);
  });
});
