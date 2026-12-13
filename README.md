# Oinking Acres: accessible redesign

An unofficial, accessibility-focused redesign of [oinkingacres.org](https://oinkingacres.org/), built to WCAG 2.2 AA as part of an accessibility evaluation.

## What changed from the original

- A standard top navigation bar replaces the hamburger menu, with keyboard-operable dropdowns (Enter or Space opens, Escape closes).
- Meaningful alt text on every image.
- Text and button contrast of at least 4.5:1, and a visible focus ring everywhere.
- No scrolling banner or autoplaying video.
- Descriptive link text, one `h1` per page, and correctly nested headings.
- Events sort into upcoming and past by date automatically (`src/components/EventDates.tsx`).

## Run it

Built with Next.js and TypeScript, exported as a static site. Needs Node.js 20.9 or newer.

```
npm install
npm run dev
```

Then visit http://localhost:3000.

To build the static site, run `npm run build`. The finished pages are written to `out/`, which any static host can serve. Preview it with `npm start` (serves `out/` at http://localhost:8123; needs Python).

## Publishing

Every push to `main` publishes the site to GitHub Pages (`.github/workflows/deploy.yml`), and it rebuilds once a day so ended events move to "Past events" in the page itself. Every push also runs lint, typecheck, build and the tests (`.github/workflows/ci.yml`).

One-time setup: in the repository's **Settings → Pages**, set **Source** to **GitHub Actions**.

## Editing

- Pages: `src/app/<page>/page.tsx`. Each page's banner photo also becomes its share preview (`src/lib/pageMetadata.ts`)
- Navigation: `src/data/nav.ts`
- Events (Special Events and Visit pages): `src/data/events.tsx`, including the short list of earlier events
- Merch items: `src/data/merch.ts`
- Contact details, social links, and the "closed for the season" switch (`closedForSeason`): `src/data/site.ts`
- Photos: `node scripts/add-photo.mjs <image> <name>` (add `--banner` for a page banner) writes resized copies to `public/images/photos/` and prints the entry to paste in
- Brand pigs: `<Pig kind="pink" />` or `<Pig kind="spotted" />` (`src/components/Pig.tsx`)
- Styles: Tailwind CSS v4. Theme colors and shared patterns (`wrap`, `section`, `button`, `action-link`, `banner`, `split`, `cards`…) are in `src/app/globals.css`
- Tests: `npm run test:e2e` (Playwright; first run `npx playwright install chromium`). Includes an axe accessibility scan of every page against WCAG 2.2 A/AA

## Notes

- Photos, fonts and documents are self-hosted; the site loads nothing from other servers.
- Donation, ticket and store links go to the sanctuary's official accounts.
- Store checkout runs on the official store and is outside this site.
- Pages are marked `noindex`, and the footer states this is an unofficial redesign.
