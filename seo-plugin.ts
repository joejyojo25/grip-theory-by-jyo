import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import type { Plugin, ResolvedConfig } from "vite";

interface PostMeta {
  slug: string;
  date: string;
}

function parseSlug(source: string): string {
  const m = /^slug:\s*(.+)$/m.exec(source);
  return m ? m[1].trim() : "";
}

function parseDate(source: string): string {
  const m = /^date:\s*(.+)$/m.exec(source);
  return m ? m[1].trim() : "";
}

function readPosts(projectRoot: string, lang: "en" | "fr"): PostMeta[] {
  const dir = join(projectRoot, "src", "content", "posts", lang);
  try {
    return readdirSync(dir)
      .filter((f) => f.endsWith(".md"))
      .map((f) => {
        const source = readFileSync(join(dir, f), "utf8");
        return { slug: parseSlug(source), date: parseDate(source) };
      })
      .filter((p) => p.slug);
  } catch {
    return [];
  }
}

export default function seoPlugin(): Plugin {
  let config: ResolvedConfig;
  let base = "/";
  let cleanBase = "";
  let url = (p: string) => `https://joejyojo25.github.io${p}`;

  return {
    name: "grip-theory-seo",
    configResolved(resolved) {
      config = resolved;
      base = resolved.base && resolved.base !== "/" ? resolved.base : "/";
      cleanBase = base === "/" ? "" : base.replace(/\/$/, "");
      url = (p: string) => `https://joejyojo25.github.io${cleanBase}${p}`;
    },
    generateBundle() {
      const en = readPosts(config.root, "en");
      const fr = readPosts(config.root, "fr");

      // 404.html - GitHub Pages SPA rewrite (base-aware):
      // capture the real path, redirect to index with a ?redirect= param.
      const notFound = `<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <title>Grip Theory by Jyo</title>
    <script>
      (function() {
        var basePath = ${JSON.stringify(base)};
        var path = window.location.pathname;
        var relative = path.indexOf(basePath) === 0 ? path.substring(basePath.length) : path;
        var target = basePath + "?redirect=" + encodeURIComponent(relative || "/");
        window.location.replace(target);
      })();
    </script>
  </head>
  <body>
    <p>Redirecting...</p>
  </body>
</html>`;
      this.emitFile({ type: "asset", fileName: "404.html", source: notFound });

      const hreflangPost = (slug: string) => {
        // Labels are fixed per language regardless of which URL this block sits on.
        // The EN and FR entries for the same slug must declare identical reciprocal sets.
        return [
          `      <xhtml:link rel="alternate" hreflang="en" href="${url(`/en/post/${slug}`)}" />`,
          `      <xhtml:link rel="alternate" hreflang="fr" href="${url(`/fr/post/${slug}`)}" />`,
          `      <xhtml:link rel="alternate" hreflang="x-default" href="${url(`/en/post/${slug}`)}" />`,
        ].join("\n");
      };

      const hreflangHome = () => {
        return [
          `      <xhtml:link rel="alternate" hreflang="en" href="${url("/en")}" />`,
          `      <xhtml:link rel="alternate" hreflang="fr" href="${url("/fr")}" />`,
          `      <xhtml:link rel="alternate" hreflang="x-default" href="${url("/en")}" />`,
        ].join("\n");
      };

      const entries: string[] = [
        `  <url>\n${hreflangHome()}\n    <loc>${url("/en")}</loc>\n  </url>`,
        `  <url>\n${hreflangHome()}\n    <loc>${url("/fr")}</loc>\n  </url>`,
      ];

      for (const p of en) {
        if (!fr.some((f) => f.slug === p.slug)) continue;
        entries.push(
          `  <url>\n${hreflangPost(p.slug)}\n    <loc>${url(`/en/post/${p.slug}`)}</loc>\n    <lastmod>${p.date}</lastmod>\n  </url>`,
          `  <url>\n${hreflangPost(p.slug)}\n    <loc>${url(`/fr/post/${p.slug}`)}</loc>\n    <lastmod>${p.date}</lastmod>\n  </url>`,
        );
      }

      const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
        xmlns:xhtml="http://www.w3.org/1999/xhtml">
${entries.join("\n")}
</urlset>
`;
      this.emitFile({ type: "asset", fileName: "sitemap.xml", source: sitemap });

      const robots = `Sitemap: ${url("/sitemap.xml")}
`;
      this.emitFile({ type: "asset", fileName: "robots.txt", source: robots });
    },
    transformIndexHtml(html) {
      const script = `<script>
(function() {
  var search = new URLSearchParams(window.location.search);
  var redirect = search.get('redirect');
  if (redirect) {
    search.delete('redirect');
    window.history.replaceState(null, '', redirect + (search.toString() ? '?' + search.toString() : ''));
  }
})();
</script>`;
      return html.replace("</head>", `${script}</head>`);
    },
  };
}
