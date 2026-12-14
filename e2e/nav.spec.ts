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

test.describe('without JavaScript', () => {
  test.use({ javaScriptEnabled: false });
  test('every submenu link is shown', async ({ page }) => {
    await page.goto('/');
    await expect(page.locator('#menu-visit')).toBeVisible();
  });
});
