# Marlowby

Marlowby is a fictional monthly city-box subscription, built as a BPA Website Design and Development project. The site is plain HTML, CSS and JavaScript with no build step and no third-party runtime services.

## Run it

Open `index.html` in a browser. It also works from a local web server, for example `python3 -m http.server`.

## Deploy to GitHub Pages

Push the project root to a repository and enable Pages for that branch. All paths are relative, and `.nojekyll` is included.

`robots.txt` and `sitemap.xml` use `https://simon-wilke.github.io/BPA2026WebsiteTeam/`; change them if the site address changes. Social preview links in the `og:image` tags use a relative path, so update them to absolute URLs if you want link previews to show the image.

## Structure

- `*.html`: pages. `city.html?id=` and `maker.html?id=` render from `js/data.js`.
- `css/`: design tokens, base styles, components, hero collage and page layouts.
- `js/`: content data (`data.js`), shared card builders (`render.js`), and one script per interactive page.
- `assets/`: self-hosted fonts, optimized photos (WebP with JPEG fallback) and the source log in `assets/SOURCES.md`.
- `tools/check-site.mjs`: optional checker for links, anchors, metadata and data integrity. Run `node tools/check-site.mjs`.

## Accessibility
The site targets WCAG 2.2 Level AA; the public statement is `accessibility.html`. Brand rules (logo, color, type, voice, Marlo) are on `brand.html`. Things to keep when editing:
- Every page's `<head>` has a one-line script that reads the "Pause animations" choice (`localStorage` key `marlowby-motion`) before anything draws. Keep it on new pages, along with `js/motion.js` and the footer switch.
- New animations must stop under both `@media (prefers-reduced-motion: reduce)` and `html.motion-off` (the global rules in `css/base.css` already cover CSS animations and transitions).
- Decorative art gets `aria-hidden="true"`; if it shows real information (like the makers on the hero shipping tag), that information must also be in the page text.
- Re-check text contrast (4.5:1, or 3:1 for large text) when changing colors in `css/tokens.css`.

## Demo notes

The checkout is a demo. It takes no payment, sends nothing anywhere and keeps a name and email only in the browser tab's session storage. Promo codes live in `PROMOS` in `js/data.js`; `LLAMADRAMA` (15% off) is the one Marlo gives out on the homepage.
