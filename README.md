# Jagruti Thakare — Portfolio

Plain HTML/CSS/JS build of the **v4** Figma design (black & white, typographic). No framework or build step. The home page has every word of content in the HTML and no images; case studies live on one data-driven page.

## Structure

```
.
├── index.html              # home page (semantic HTML, SEO meta, Open Graph, JSON-LD graph)
├── case-study.html         # ONE page for every case study: case-study.html?p=<slug>
├── data/case-studies.json  # all case-study content (text, screenshots, palettes)
├── 404.html
├── robots.txt
├── sitemap.xml             # with image extension
├── llms.txt                # plain-text summary for AI assistants
├── site.webmanifest
├── assets/
│   ├── css/styles.css      # tokens + desktop (≥1024) / tablet (768–1023) / mobile (<768) + animations
│   ├── js/main.js          # menu, marquee, competency columns, scroll reveal, flip counter, cursor effects
│   ├── js/case-study.js    # renders a project from data/case-studies.json into case-study.html
│   ├── icons/              # monochrome skill logos (see icons/LICENSE.md)
│   ├── img/                # og-image.png (1200×630), favicon.svg, favicon-32, apple-touch-icon, icon-192/512
│   │   └── work/<slug>/    # case-study screenshots captured from the Figma files
│   └── docs/jagruti-thakare-resume.pdf
└── jagruti_thakare_resume.json   # source data extracted from the résumé
```

## Run locally

```bash
python3 -m http.server 8080
# open http://localhost:8080
```

Use a local server: the case-study page loads its JSON with `fetch`, which doesn't work from `file://`.

## Case studies

| Slug | Title | URL |
|---|---|---|
| `parinay` | Parinay (candidate app + admin web) | `case-study.html?p=parinay` |
| `ebusso` | Ebusso Promotions | `case-study.html?p=ebusso` |
| `everest-cash-and-carry` | Everest Cash & Carry | `case-study.html?p=everest-cash-and-carry` |
| `nbc-supplier-portal` | NBC Supplier Portal | `case-study.html?p=nbc-supplier-portal` |

The order in `data/case-studies.json` sets the prev/next links (they wrap around). An unknown slug shows a "doesn't exist" message; no slug shows the first project.

### Editing or adding a case study

Each entry in `projects` has this shape (every section is optional text plus content):

```jsonc
{
  "slug": "ebusso",                     // used in ?p=
  "index": "02", "title": "…", "type": "…",
  "summary": "…",                       // one line (matches the home page card)
  "lead": "…",                          // also used as the page's meta description
  "meta":  [{ "label": "Role", "value": "UI/UX Designer" }, …],   // 4 items
  "links": [{ "label": "Open in Figma", "url": "…" }, …],         // first = hero button, rest under Outcome
  "hero":  { "src": "assets/img/work/…", "caption": "…", "alt": "…" },
  "overview":     { "text": "…", "stats": [{ "value": "5", "label": "…" }] /* 4 */, "chips": ["…"] /* 8 */ },
  "problem":      { "text": "…", "cards": [{ "who": "…", "need": "…", "pain": "…" }] /* 3 */ },
  "goals":        { "text": "…", "items": ["…"] /* 4 */ },
  "role":         { "text": "…", "items": [{ "tag": "UX", "title": "…" }] /* 4 */ },
  "process":      { "text": "…", "steps": [{ "title": "…", "detail": "…" }] /* 5 */ },
  "flow":         { "text": "…", "steps": ["…"] },
  "wireframes":   { "title": "Section title", "text": "…", "shots": [ … ] },
  "finalUi":      { "title": "Final UI", "text": "…", "shots": [ … ] },   // first shot is shown large
  "designSystem": { "title": "Design system", "text": "…",
                    "palette": [{ "name": "Coral", "hex": "#EE756C", "use": "…" }], "shots": [ … ] },
  "outcome":      { "text": "…" }
}
```

A shot is `{ "src": "…", "caption": "…", "alt": "…", "fit": "contain" }`:

- `caption` shows under the image; `alt` describes it for screen readers.
- `"fit": "contain"` is for wide strips of mobile screens: they get a full-width row instead of a half-width tile.
- An empty `src` shows a grey "Screenshot coming soon" slot.
- Clicking an image opens it full size.

When you add a project, also add its card to the home page (`#work` in `index.html`), its `ItemList` entry in the JSON-LD and its URL in `sitemap.xml`.

### Screenshots

The images in `assets/img/work/` were captured from the public Figma links at about 100% zoom (JPEG, quality 86). To update one, export the frame from Figma (PNG or JPEG, 1–2×) and save it over the file with the same name, or point `src` at the new file.

### Cache busting

`index.html` and `case-study.html` load `styles.css?v=5`, `main.js?v=4` and `case-study.js?v=4`. Bump the number when you change a file so browsers don't keep the old copy.

## Before going live

1. **Domain** — find & replace `https://jagruti-thakare.pages.dev` with the real domain in `index.html`, `assets/js/case-study.js` (`SITE`), `robots.txt` and `sitemap.xml` (canonical, hreflang, Open Graph, Twitter and JSON-LD all use absolute URLs, which social networks require).
2. **Résumé PDF** — replace `assets/docs/jagruti-thakare-resume.pdf` with the final version; the current copy still contains “[est. – verify before use]” notes.
3. **Preview image** — `assets/img/og-image.png` still shows the old headline ("Senior Front-End Web Designer"); regenerate it with "Senior UI/UX Designer & Front-End Developer" (see below).
4. **Asset Management** — the Figma link opens an empty file ("07 Blank Page"), so it was replaced by Everest Cash & Carry. Add it back as a case study if a working file turns up.
5. After deploying:
   - Submit `sitemap.xml` in [Google Search Console](https://search.google.com/search-console) and [Bing Webmaster Tools](https://www.bing.com/webmasters).
   - Check the structured data with Google’s [Rich Results Test](https://search.google.com/test/rich-results).
   - Check link previews with the [LinkedIn Post Inspector](https://www.linkedin.com/post-inspector/) and [opengraph.xyz](https://www.opengraph.xyz/).
   - Add the live URL to Jagruti’s LinkedIn profile (backlink + `sameAs` match).

## SEO checklist (done)

- Title (≈60 chars) and meta description (≈150 chars) with role + location keywords.
- Canonical URL, `hreflang` (en-IN + x-default), `robots` with `max-image-preview:large`, geo tags for Pune.
- Open Graph + Twitter `summary_large_image` with a 1200×630 preview image (`assets/img/og-image.png`) and alt text.
- Favicons: SVG, 32px PNG, 180px Apple touch icon, 192/512px manifest icons (+ maskable).
- JSON-LD `@graph`: `WebSite`, `ProfilePage`, `Person` (job, employer, address, occupation & skills, education, Udemy credential, languages, LinkedIn `sameAs`) and an `ItemList` of the 4 case studies and 2 Figma projects.
- Case-study pages set their own `<title>`, description, canonical and Open Graph URL from the JSON. Their content is rendered with JavaScript: Google renders it, but some crawlers and link-preview bots only see the static fallback text.
- `sitemap.xml` (home + 4 case-study URLs) with image extension, `robots.txt`, `llms.txt` (plain-text summary for AI assistants), `404.html` (noindex).
- Semantic HTML: one `h1` (name), `h2` per section, `h3` per project / job / skill; `lang="en-IN"`; skip link; all external links `rel="noopener"`.
- All content is in the HTML; JavaScript only adds motion (and is skipped for `prefers-reduced-motion`). Duplicated marquee / competency / counter items are `aria-hidden` so each item is read once.

## Regenerating the preview image

`assets/img/og-image.png` was rendered from an HTML template at 1200×630. If the title or tagline changes, update it so link previews stay accurate.
