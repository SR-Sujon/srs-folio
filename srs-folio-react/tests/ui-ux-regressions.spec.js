import { test, expect } from '@playwright/test';

const ALL_ROUTES = ['/', '/portfolio', '/experience', '/certifications', '/research'];

test.describe('UI/UX, Dark Mode, Mobile & Regression Tests', () => {
  test('all routes render with zero React DOM / console errors', async ({ page }) => {
    const consoleErrors = [];
    const pageErrors = [];

    page.on('console', (msg) => {
      if (msg.type() === 'error') {
        consoleErrors.push(`[${page.url()}] ${msg.text()}`);
      }
    });
    page.on('pageerror', (err) => {
      pageErrors.push(`[${page.url()}] ${err.message}`);
    });

    for (const route of ALL_ROUTES) {
      await page.goto(route);
      await page.waitForLoadState('networkidle');
    }

    expect(pageErrors, `Uncaught page errors: ${pageErrors.join('\n')}`).toEqual([]);
    expect(consoleErrors, `Console errors: ${consoleErrors.join('\n')}`).toEqual([]);
  });

  test('navbar stays sticky without layout jump and Escape closes mobile menu', async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto('/');
    await page.waitForLoadState('networkidle');

    const header = page.locator('header').first();
    const posBefore = await header.evaluate((el) => getComputedStyle(el).position);
    expect(posBefore).toBe('sticky');

    await page.evaluate(() => window.scrollTo(0, 120));
    await page.waitForTimeout(150);
    const posAfter = await header.evaluate((el) => getComputedStyle(el).position);
    expect(posAfter).toBe('sticky');

    await page.evaluate(() => window.scrollTo(0, 0));
    await page.waitForTimeout(150);

    const toggleBtn = page.getByRole('button', { name: 'Toggle navigation' });
    await expect(toggleBtn).toHaveAttribute('aria-expanded', 'false');
    await toggleBtn.click();
    await expect(toggleBtn).toHaveAttribute('aria-expanded', 'true');

    await page.keyboard.press('Escape');
    await expect(toggleBtn).toHaveAttribute('aria-expanded', 'false');
  });

  test('dark mode toggles, persists across reload without FOUC, and updates Skills bars live', async ({ page }) => {
    await page.goto('/');
    await page.waitForLoadState('networkidle');

    // No duplicate language-switcher IDs
    const dupCount = await page.locator('#language-switcher').count();
    expect(dupCount).toBeLessThanOrEqual(1);

    // Ensure starting in light mode
    const isInitiallyDark = await page.evaluate(() => document.documentElement.classList.contains('dark'));
    const themeToggle = page.getByRole('button', { name: /Switch to (Dark|Light) Mode/i });
    if (isInitiallyDark) {
      await themeToggle.click();
      await expect(page.locator('html')).not.toHaveClass(/\bdark\b/);
    }

    // Check an unfilled segment background in light mode vs dark mode
    const skillsSection = page.locator('#skills');
    await skillsSection.scrollIntoViewIfNeeded();
    await page.waitForTimeout(300);

    const unfilledBar = skillsSection.locator('div.shadow-inner').first();
    const lightBg = await unfilledBar.evaluate((el) => getComputedStyle(el).backgroundColor);

    await themeToggle.click();
    await expect(page.locator('html')).toHaveClass(/\bdark\b/);
    await page.waitForTimeout(100);

    const darkBg = await unfilledBar.evaluate((el) => getComputedStyle(el).backgroundColor);
    expect(darkBg).not.toBe(lightBg);

    // Confirm persistence on reload immediately at DOMContentLoaded
    await page.reload({ waitUntil: 'domcontentloaded' });
    const isDarkImmediately = await page.evaluate(() => document.documentElement.classList.contains('dark'));
    expect(isDarkImmediately).toBe(true);
  });

  test('mobile viewport (360x740): Resume dropdown fits, Skills reveals, and links have text labels', async ({ page }) => {
    await page.setViewportSize({ width: 360, height: 740 });
    await page.goto('/');
    await page.waitForLoadState('networkidle');

    // Resume/CV dropdown must fit horizontally inside 360px viewport
    await page.getByRole('button', { name: /Download Resume or CV options/i }).click();
    const dropdownHeader = page.getByText(/Documents & Credentials/i);
    await expect(dropdownHeader).toBeVisible();
    const dropdownBox = await dropdownHeader.locator('xpath=ancestor::div[contains(@class,"rounded-2xl")][1]').boundingBox();
    expect(dropdownBox).not.toBeNull();
    expect(dropdownBox.x).toBeGreaterThanOrEqual(0);
    expect(dropdownBox.x + dropdownBox.width).toBeLessThanOrEqual(360);
    await page.keyboard.press('Escape');

    // Skills section reveals cleanly on short mobile viewport
    const skillsSection = page.locator('#skills');
    await skillsSection.scrollIntoViewIfNeeded();
    await expect.poll(async () => {
      return skillsSection.locator('h2').evaluate((el) => {
        const parent = el.parentElement;
        return parent ? parseFloat(getComputedStyle(parent).opacity) : 1;
      });
    }, { timeout: 5000 }).toBeGreaterThanOrEqual(0.99);

    // Certificate link labels are visible on mobile
    await page.locator('#certificate').scrollIntoViewIfNeeded();
    const certLinkText = page.locator('#certificate a[target="_blank"] span').first();
    await expect(certLinkText).toBeVisible();

    // Research resource link labels are visible on mobile
    await page.locator('#research').scrollIntoViewIfNeeded();
    const researchLinkText = page.locator('#research a[target="_blank"] span').first();
    await expect(researchLinkText).toBeVisible();
  });

  test('BookCard lightbox locks body scroll and closes on backdrop click', async ({ page }) => {
    await page.goto('/research');
    await page.waitForLoadState('networkidle');

    const enlargeBtn = page.getByRole('button', { name: 'Enlarge Page' }).first();
    await enlargeBtn.scrollIntoViewIfNeeded();
    await enlargeBtn.click();

    const dialog = page.getByRole('dialog', { name: /Book preview reader/i });
    await expect(dialog).toBeVisible();

    const lockedOverflow = await page.evaluate(() => document.body.style.overflow);
    expect(lockedOverflow).toBe('hidden');

    // Click near top-left edge on the backdrop outside the modal card
    await page.mouse.click(5, 5);
    await expect(dialog).toBeHidden();

    const restoredOverflow = await page.evaluate(() => document.body.style.overflow);
    expect(restoredOverflow).not.toBe('hidden');
  });

  test('CommandPalette handles arrow keys safely with 0 results and closes on Escape', async ({ page }) => {
    const errors = [];
    page.on('pageerror', (err) => errors.push(err.message));

    await page.goto('/');
    await page.waitForLoadState('networkidle');
    await expect(page.getByRole('button', { name: 'Open Command Palette' })).toBeVisible();
    await page.locator('body').click({ position: { x: 10, y: 300 } });

    await page.keyboard.press('Control+k');
    const dialog = page.getByRole('dialog', { name: /Command Palette/i });
    await expect(dialog).toBeVisible();

    const input = dialog.locator('input');
    await input.fill('zzzz-no-matching-command-999');
    await expect(dialog.getByText(/No results found/i)).toBeVisible();

    await input.press('ArrowDown');
    await input.press('ArrowUp');
    await input.press('Enter');
    await expect(dialog).toBeVisible();

    await page.keyboard.press('Escape');
    await expect(dialog).toBeHidden();
    expect(errors).toEqual([]);
  });

  test('unknown route renders 404 page with working Back to Home link', async ({ page }) => {
    await page.goto('/this-route-does-not-exist');
    await expect(page.getByRole('heading', { name: /Page Not Found/i })).toBeVisible();

    await page.getByRole('link', { name: /Back to Home/i }).click();
    await expect(page).toHaveURL('/');
  });

  test('direct hash link /#contact scrolls to Contact section instead of top', async ({ page }) => {
    await page.goto('/#contact');
    await expect.poll(() => page.evaluate(() => window.scrollY), { timeout: 5000 }).toBeGreaterThan(200);
    await expect(page.locator('#contact h2')).toBeInViewport({ timeout: 5000 });
  });

  test('Japanese localized search works on Portfolio and Research pages', async ({ page }) => {
    await page.goto('/portfolio');
    await page.waitForLoadState('networkidle');

    // Switch language to Japanese
    await page.getByRole('button', { name: 'Select language' }).first().click();
    await page.getByRole('option', { name: /日本語/ }).click();

    const projectSearch = page.locator('input[type="text"]').first();
    await projectSearch.fill('倉庫');
    await page.waitForTimeout(300);
    await expect(page.getByText('Oscorp Logistics').first()).toBeVisible();

    // Check Research page localized Japanese search
    await page.goto('/research');
    await page.waitForLoadState('networkidle');
    const researchSearch = page.locator('input[type="text"]').first();
    await researchSearch.fill('ベンガル語');
    await page.waitForTimeout(300);
    await expect(page.getByText('BSMDD').first()).toBeVisible();
  });

  test('all routes serve an existing HTTP 200 og:image asset', async ({ page, request }) => {
    for (const route of ALL_ROUTES) {
      await page.goto(route);
      await page.waitForLoadState('networkidle');

      const ogImageUrl = await page.locator('meta[property="og:image"]').first().getAttribute('content');
      expect(ogImageUrl, `Missing og:image on ${route}`).toBeTruthy();

      const localPath = new URL(ogImageUrl).pathname;
      const resp = await request.get(localPath);
      expect(resp.status(), `og:image ${localPath} on ${route} returned ${resp.status()}`).toBe(200);
    }
  });

  test('Contact mailto link does not open a blank tab', async ({ page }) => {
    await page.goto('/');
    await page.waitForLoadState('networkidle');

    const mailtoLink = page.locator('#contact a[href^="mailto:"]').first();
    await expect(mailtoLink).toBeAttached();
    const target = await mailtoLink.getAttribute('target');
    expect(target).toBeNull();
  });
});
