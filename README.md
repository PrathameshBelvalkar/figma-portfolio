# Jagruti Thakare — Portfolio

Plain HTML/CSS/JS build of the **v3** Figma design (black & white, typographic). No framework or build step, so every word of content is in the HTML for search engines.

## Structure

```
.
├── index.html              # the whole portfolio (semantic HTML, SEO meta, Open Graph, JSON-LD graph)
├── 404.html
├── robots.txt
├── sitemap.xml             # with image extension
├── llms.txt                # plain-text summary for AI assistants
├── site.webmanifest
├── assets/
│   ├── css/styles.css      # tokens + desktop (≥1024) / tablet (768–1023) / mobile (<768) + animations
│   ├── js/main.js          # menu, marquee, competency columns, scroll reveal, flip counter, cursor effects
│   ├── icons/              # monochrome skill logos (see icons/LICENSE.md)
│   ├── img/                # og-image.png (1200×630), favicon.svg, favicon-32, apple-touch-icon, icon-192/512
│   └── docs/jagruti-thakare-resume.pdf
└── jagruti_thakare_resume.json   # source data extracted from the résumé
```

## Run locally

```bash
python3 -m http.server 8080
# open http://localhost:8080
```

## Before going live

1. **Domain** — find & replace `https://figma-portfolio.pages.dev` with the real domain in `index.html`, `robots.txt` and `sitemap.xml` (canonical, hreflang, Open Graph, Twitter and JSON-LD all use absolute URLs, which social networks require).
2. **Résumé PDF** — replace `assets/docs/jagruti-thakare-resume.pdf` with the final version; the current copy still contains “[est. – verify before use]” notes.
3. **Asset Management** — that Figma link currently opens an empty file; update or remove the card (and its JSON-LD entry).
4. After deploying:
   - Submit `sitemap.xml` in [Google Search Console](https://search.google.com/search-console) and [Bing Webmaster Tools](https://www.bing.com/webmasters).
   - Check the structured data with Google’s [Rich Results Test](https://search.google.com/test/rich-results).
   - Check link previews with the [LinkedIn Post Inspector](https://www.linkedin.com/post-inspector/) and [opengraph.xyz](https://www.opengraph.xyz/).
   - Add the live URL to Jagruti’s LinkedIn profile (backlink + `sameAs` match).

## SEO checklist (done)

- Title (≈60 chars) and meta description (≈150 chars) with role + location keywords.
- Canonical URL, `hreflang` (en-IN + x-default), `robots` with `max-image-preview:large`, geo tags for Pune.
- Open Graph + Twitter `summary_large_image` with a 1200×630 preview image (`assets/img/og-image.png`) and alt text.
- Favicons: SVG, 32px PNG, 180px Apple touch icon, 192/512px manifest icons (+ maskable).
- JSON-LD `@graph`: `WebSite`, `ProfilePage`, `Person` (job, employer, address, occupation & skills, education, Udemy credential, languages, LinkedIn `sameAs`) and an `ItemList` of the 7 portfolio projects.
- `sitemap.xml` with image extension, `robots.txt`, `llms.txt` (plain-text summary for AI assistants), `404.html` (noindex).
- Semantic HTML: one `h1` (name), `h2` per section, `h3` per project / job / skill; `lang="en-IN"`; skip link; all external links `rel="noopener"`.
- All content is in the HTML; JavaScript only adds motion (and is skipped for `prefers-reduced-motion`). Duplicated marquee / competency / counter items are `aria-hidden` so each item is read once.

## Regenerating the preview image

`assets/img/og-image.png` was rendered from an HTML template at 1200×630. If the title or tagline changes, update it so link previews stay accurate.
