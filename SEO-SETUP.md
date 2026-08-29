# SEO Setup - Grip Theory by Jyo

This site is search-engine ready out of the box: every production build emits clean
language-prefixed URLs, a canonical + reciprocal hreflang set, a sitemap, a robots.txt,
and a `404.html` deep-link shim. This doc explains what is generated and how to activate
Google Search Console, Bing Webmaster Tools and confirm GA4 once you decide to go live.

## How the current routing works

- Server-side URLs are clean, language-prefixed paths (BrowserRouter, no hash):
  - Home: `/en` and `/fr`
  - Article: `/en/post/<slug>` and `/fr/post/<slug>`
- At runtime the app derives the language from the URL. An in-page language toggle
  navigates between `/en` and `/fr` variants of the current page.
- A `LangAdapter` in `App.tsx` syncs the language state from the URL on load and on each
  navigation; the stored preference only affects the initial redirect path.
- Legacy hash links (`#/post/<slug>`) are rewritten to the clean path on load via a small
  shim in `main.tsx` before React mounts.

## SEO files generated at build time

A Vite plugin (`seo-plugin.ts`) runs in `generateBundle` and emits four things into
`dist` on every build. It is base-aware, so the produced URLs match the GitHub Pages
subpath.

- `sitemap.xml` - one entry per page (EN home, FR home, and every published post in both
  languages). Each post entry declares reciprocal `hreflang` (`en`, `fr`, `x-default`)
  so Google knows the EN and FR versions map to each other.
- `robots.txt` - points to the generated sitemap.
- `404.html` - GitHub Pages serves this for any deep link it cannot map to a file. It
  captures the real requested path and redirects to the app with a `?redirect=` param.
- `transformIndexHtml` - injects a small script into `index.html` that reads the
  `?redirect=` param, clears it from the URL, and lets the app render the deep link
  without a hash.

The static `public/sitemap.xml` and `public/robots.txt` were removed - the generated
files in `dist` are the source of truth.

On top of the per-page meta emitted by `useDocumentTitle` (`canonical`, reciprocal
`hreflang`, `og:locale`, `og:locale:alternate`), each article also emits JSON-LD
(`Article` + `FAQPage`) at runtime.

## Activation checklist

Do these once, in order, when you are ready to go live. Everything here is free and
works on GitHub Pages with no purchased domain.

### 1. Confirm the deployed sitemap

Push the current branch, then open:

- `https://joejyojo25.github.io/grip-theory-by-jyo/sitemap.xml` (should list EN + FR pages)
- `https://joejyojo25.github.io/grip-theory-by-jyo/robots.txt`
- `https://joejyojo25.github.io/grip-theory-by-jyo/404.html`

Then spot-check a couple of clean deep links render the article:
`/grip-theory-by-jyo/en/post/<slug>` and `/grip-theory-by-jyo/fr/post/<slug>`.

### 2. Claim the property in Google Search Console

1. Go to https://search.google.com/search-console and add a property as a "URL prefix":
   `https://joejyojo25.github.io/grip-theory-by-jyo/`
2. Choose the HTML tag verification method. Google gives a token like
   `google-site-verification` meta tag.
3. Uncomment the `google-site-verification` meta in `index.html` and paste the token.
4. Commit, push, wait for the deploy, then click Verify in GSC.
5. Submit the sitemap: paste `https://joejyojo25.github.io/grip-theory-by-jyo/sitemap.xml`
   in the Sitemaps section.

### 3. Verify Google Analytics (GA4)

- GA4 is injected at build time only when `VITE_GA_ID` is set to a real measurement id.
  The default placeholder (`G-0000000000`) injects nothing.
- In GitHub Actions set the repository secret `VITE_GA_ID` to your Measurement ID
  (Analytics > Admin > Data streams > your web stream). The deploy workflow reads it,
  so the injected tag appears only in the deployed build, not in commits.
- Confirm a test page load appears under Reports > Realtime.

See also the `ga4Plugin` in `vite.config.ts` for the exact behavior.

### 4. Bing Webmaster Tools (optional)

1. Go to https://www.bing.com/webmasters and add the site.
2. Use the meta tag method; Bing reuses the Google token to import the property.
3. Uncomment the `msvalidate.01` meta in `index.html` and paste the token, push, verify.
4. Import the sitemap for Bing the same way.

## Keeping SEO healthy

- Every new post must exist in BOTH `src/content/posts/en/` and `src/content/posts/fr/`
  with the same frontmatter `slug`. The sitemap only lists posts that are translated, so
  a missing FR version will drop the EN post from the sitemap too.
- Frontmatter `date` is used for `<lastmod>` in the sitemap; bump it when you update a
  post substantively.
- Titles and descriptions are emitted per page by `useDocumentTitle`; keep them unique
  and accurate, and mirror the translation properly so `hreflang` stays honest.
