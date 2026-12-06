# Oinking Acres: accessible redesign

An unofficial, accessibility-focused redesign of [oinkingacres.org](https://oinkingacres.org/), built to WCAG 2.2 AA as part of an accessibility evaluation.

## What changed from the original

- A standard top navigation bar replaces the hamburger menu, with keyboard-operable dropdowns (Enter or Space opens, Escape closes).
- Meaningful alt text on every image.
- Text and button contrast of at least 4.5:1, and a visible focus ring everywhere.
- No scrolling banner or autoplaying video.
- Descriptive link text, one `h1` per page, and correctly nested headings.
- Events sort into upcoming and past by date automatically (`js/events.js`).

## Run it

Open `index.html` in a browser, or serve the folder:

```
python -m http.server 8123
```

Then visit http://localhost:8123.

## Notes

- Photos load from the original site's image server.
- Donation, ticket and store links go to the sanctuary's official accounts.
- Store checkout runs on the official Squarespace store and is outside this site.
- Pages are marked `noindex`, and the footer states this is an unofficial redesign.
