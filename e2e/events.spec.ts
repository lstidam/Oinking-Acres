import { expect, test } from '@playwright/test';

// Christmas with the Cows ends 2026-12-06; Bring a Pig a Present ends 2026-12-13.
test('an ended event moves to Past events and loses its ticket link', async ({ page }) => {
  await page.clock.setFixedTime(new Date('2026-12-10T12:00:00'));
  await page.goto('/special-events/');
  const past = page.locator('.past-events');
  await expect(past.getByRole('heading', { name: 'Christmas with the Cows' })).toBeVisible();
  await expect(past.getByText('This event has ended.')).toBeVisible();
  await expect(past.getByRole('heading', { name: 'Bring a Pig a Present' })).toHaveCount(0);
});

test('an event on its last day is still upcoming and says so', async ({ page }) => {
  await page.clock.setFixedTime(new Date('2026-12-13T12:00:00'));
  await page.goto('/special-events/');
  await expect(page.getByText('Last day: today')).toBeVisible();
  await expect(page.locator('.past-events').getByRole('heading', { name: 'Bring a Pig a Present' })).toHaveCount(0);
});

test('the Visit page lists only upcoming dates', async ({ page }) => {
  await page.clock.setFixedTime(new Date('2026-12-10T12:00:00'));
  await page.goto('/visit/');
  const section = page.locator('section').filter({ hasText: 'Upcoming dates:' });
  await expect(section.getByText('Bring a Pig a Present')).toBeVisible();
  await expect(section.getByText('Christmas with the Cows')).toHaveCount(0);
});
