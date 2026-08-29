import { defineConfig, type Plugin } from "vite";
import react from "@vitejs/plugin-react";
import { VitePWA } from "vite-plugin-pwa";
import seoPlugin from "./seo-plugin";

const base = process.env.GITHUB_ACTIONS ? "/grip-theory-by-jyo/" : "/";

const GA_TAG = "G-0000000000";

function ga4Plugin(): Plugin {
  const id = process.env.VITE_GA_ID ?? GA_TAG;
  if (!id || id === GA_TAG || id === "") {
    return { name: "ga4-inject" };
  }
  const inline = `window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());gtag('config','${id}');`;
  const script = `<script async src="https://www.googletagmanager.com/gtag/js?id=${id}"></script><script>${inline}</script>`;
  return {
    name: "ga4-inject",
    apply: "build",
    transformIndexHtml: {
      order: "post",
      handler(html) {
        return html.replace("</head>", `${script}</head>`);
      },
    },
  };
}

export default defineConfig({
  base,
  plugins: [
    react(),
    ga4Plugin(),
    seoPlugin(),
    VitePWA({
      registerType: "autoUpdate",
      includeAssets: ["favicon.svg"],
      manifest: {
        name: "Grip Theory by Jyo",
        short_name: "Grip Theory",
        description:
          "Bilingual English/French rock-climbing journal by Jyo - stories, field notes and practical guides from France.",
        theme_color: "#171c17",
        background_color: "#171c17",
        display: "standalone",
        start_url: base,
        lang: "en",
        icons: [
          {
            src: "favicon.svg",
            sizes: "any",
            type: "image/svg+xml",
            purpose: "any",
          },
        ],
      },
      workbox: {
        globPatterns: ["**/*.{js,css,html,svg,png,webmanifest}"],
        navigateFallback: `${base}index.html`,
        navigateFallbackDenylist: [/^\/.*\.(png|jpg|jpeg|svg|webmanifest)$/],
      },
    }),
  ],
});
