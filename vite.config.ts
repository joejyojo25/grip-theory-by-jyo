import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { VitePWA } from "vite-plugin-pwa";

const base = process.env.GITHUB_ACTIONS ? "/grip-theory-by-jyo/" : "/";

export default defineConfig({
  base,
  plugins: [
    react(),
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
