import { expect, test } from '@playwright/test';

test('submenu opens with the keyboard and Escape returns focus', async ({ page }) => {
  await page.goto('/');
  const visit = page.getByRole('button', { name: 'Visit' });
  const submenu = page.locator('#menu-visit');
  await expect(submenu).toBeHidden();

  await visit.focus();
  await page.keyboard.press('Enter');
  await expect(visit).toHaveAttribute('aria-expanded', 'true');
  await expect(submenu).toBeVisible();

  await page.keyboard.press('Escape');
  await expect(submenu).toBeHidden();
  await expect(visit).toBeFocused();
});

test('submenu opens on hover, stays open in the submenu, and Escape dismisses it', async ({ page }) => {
  await page.goto('/');
  const visit = page.getByRole('button', { name: 'Visit' });
  const submenu = page.locator('#menu-visit');

  await visit.hover();
  await expect(visit).toHaveAttribute('aria-expanded', 'true');
  await submenu.getByRole('link', { name: 'Special Events' }).hover();
  await expect(submenu).toBeVisible();

  // A click on a hover-opened menu keeps it open
  await visit.click();
  await expect(submenu).toBeVisible();

  await page.mouse.move(5, 500);
  await expect(submenu).toBeHidden();

  // Escape works even with focus outside the header (WCAG 1.4.13)
  await visit.hover();
  await expect(submenu).toBeVisible();
  await page.locator('main').evaluate((el) => (el.tabIndex = -1, el.focus()));
  await page.keyboard.press('Escape');
  await expect(submenu).toBeHidden();
});

test('clicking a submenu link closes the submenu, even for the current page', async ({ page }) => {
  await page.goto('/visit/');
  const visit = page.getByRole('button', { name: 'Visit' });
  const submenu = page.locator('#menu-visit');

  await visit.click();
  await submenu.getByRole('link', { name: 'Plan Your Visit' }).click();
  await expect(submenu).toBeHidden();

  await visit.click();
  await submenu.getByRole('link', { name: 'Special Events' }).click();
  await expect(submenu).toBeHidden();
  await expect(page).toHaveURL(/\/special-events\/$/);
});

test('current page is marked in the nav', async ({ page }) => {
  await page.goto('/visit/');
  await expect(page.locator('#menu-visit a[aria-current="page"]')).toHaveCount(1);
  await expect(page.getByRole('button', { name: 'Visit' })).toHaveAttribute('aria-current', 'true');
});

test('small screens hide the nav behind the Menu button', async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 800 });
  await page.goto('/');
  const nav = page.getByRole('navigation', { name: 'Main' });
  await expect(nav).toBeHidden();
  await page.getByRole('button', { name: 'Menu' }).click();
  await expect(nav).toBeVisible();
});

test('the small-screen menu covers the page, locks it, and Escape restores it', async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 800 });
  await page.goto('/');
  // Instant, so the page is settled before the menu opens (html is smooth-scrolling otherwise)
  await page.evaluate(() => window.scrollTo({ top: 400, behavior: 'instant' }));
  const scrollBefore = await page.evaluate(() => window.scrollY);
  expect(scrollBefore).toBeGreaterThan(0);
  const menu = page.getByRole('button', { name: 'Menu' });
  // Click by coordinates: a locator click first scrolls the sticky header into view, which resets the page to the top
  const menuBox = await menu.boundingBox();
  await page.mouse.click((menuBox?.x ?? 0) + (menuBox?.width ?? 0) / 2, (menuBox?.y ?? 0) + (menuBox?.height ?? 0) / 2);

  // The panel reaches the bottom of the screen and the page behind can't be reached
  const box = await page.locator('#site-nav').boundingBox();
  expect(Math.round((box?.y ?? 0) + (box?.height ?? 0))).toBe(800);
  await expect(page.locator('main')).toHaveJSProperty('inert', true);

  await page.keyboard.press('Escape');
  await expect(page.locator('#site-nav')).toBeHidden();
  await expect(menu).toBeFocused();
  await expect(page.locator('main')).toHaveJSProperty('inert', false);
  expect(await page.evaluate(() => window.scrollY)).toBe(scrollBefore);
});

test('the logo closes the small-screen menu and returns to the top, even on the home page', async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 800 });
  await page.goto('/');
  await page.evaluate(() => window.scrollTo({ top: 600, behavior: 'instant' }));
  const menu = page.getByRole('button', { name: 'Menu' });
  // Click by coordinates: a locator click first scrolls the sticky header into view, which resets the page to the top
  const menuBox = await menu.boundingBox();
  await page.mouse.click((menuBox?.x ?? 0) + (menuBox?.width ?? 0) / 2, (menuBox?.y ?? 0) + (menuBox?.height ?? 0) / 2);
  await expect(page.locator('#site-nav')).toBeVisible();

  expect(await page.evaluate(() => window.scrollY)).toBeGreaterThan(0);
  // By coordinates too, so the test, not Playwright's scroll-into-view, proves the jump to the top
  const logoBox = await page.getByRole('link', { name: /Oinking Acres/ }).first().boundingBox();
  await page.mouse.click((logoBox?.x ?? 0) + 20, (logoBox?.y ?? 0) + (logoBox?.height ?? 0) / 2);
  await expect(page.locator('#site-nav')).toBeHidden();
  await expect(page.locator('main')).toHaveJSProperty('inert', false);
  await expect.poll(() => page.evaluate(() => window.scrollY)).toBe(0);
});

test.describe('without JavaScript', () => {
  test.use({ javaScriptEnabled: false });
  test('every submenu link is shown', async ({ page }) => {
    await page.goto('/');
    await expect(page.locator('#menu-visit')).toBeVisible();
  });
});
