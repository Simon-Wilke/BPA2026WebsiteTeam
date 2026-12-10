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

## Demo notes

The checkout is a demo. It takes no payment, sends nothing anywhere and keeps a name and email only in the browser tab's session storage.
