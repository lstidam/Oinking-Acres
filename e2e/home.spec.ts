import { expect, test } from '@playwright/test';

test('the floating arrow walks through each home section, then back to the top', async ({ page }) => {
  await page.goto('/');
  const arrow = page.locator('.next-section');
  for (const [name, heading] of [['Welcome', 'Welcome to Oinking Acres'], ['About the farm', 'About the farm'], ['Take action', 'Take action']]) {
    await expect(arrow).toHaveAccessibleName(`Next section: ${name}`);
    await arrow.click();
    await expect(page.getByRole('heading', { level: 2, name: heading })).toBeFocused();
    await expect(page.getByRole('heading', { level: 2, name: heading })).toBeInViewport();
  }
  await expect(arrow).toHaveAccessibleName('Back to top');
  await arrow.click();
  await expect(page.getByRole('heading', { level: 1 })).toBeFocused();
  await expect.poll(() => page.evaluate(() => scrollY)).toBe(0);
});
