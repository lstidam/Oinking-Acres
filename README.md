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

## Editing

- Pages: `src/app/<page>/page.tsx`
- Navigation: `src/data/nav.ts`
- Events (Special Events and Visit pages): `src/data/events.tsx`
- Footer and contact details: `src/data/site.ts`
- Styles: Tailwind CSS v4. Theme colors and shared patterns (`wrap`, `section`, `button`, `banner`, `split`, `cards`…) are in `src/app/globals.css`
- Tests: `npm run test:e2e` (Playwright; first run `npx playwright install chromium`)

## Notes

- Photos load from the original site's image server.
- Donation, ticket and store links go to the sanctuary's official accounts.
- Store checkout runs on the official Squarespace store and is outside this site.
- Pages are marked `noindex`, and the footer states this is an unofficial redesign.
