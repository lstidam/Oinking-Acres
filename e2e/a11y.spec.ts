import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '@playwright/test';
import { isMenu, nav } from '../src/data/nav';

// Every page in the nav, plus the 404 page, scanned against WCAG 2.0-2.2 A and AA rules
const pages = [...nav.flatMap((entry) => (isMenu(entry) ? entry.items : [entry])).map((link) => link.href), '/no-such-page/'];

for (const width of [375, 1280]) {
  test.describe(`at ${width}px`, () => {
    test.use({ viewport: { width, height: 900 } });
    for (const path of pages) {
      test(`${path} has no WCAG A/AA violations`, async ({ page }) => {
        await page.goto(path);
        const { violations } = await new AxeBuilder({ page })
          .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'])
          .exclude('nextjs-portal') // Next's dev-only toolbar, absent from the built site
          .analyze();
        expect(violations.map((v) => `${v.id}: ${v.nodes.map((n) => n.target.join(' ')).join(', ')}`)).toEqual([]);
      });
    }
  });
}
