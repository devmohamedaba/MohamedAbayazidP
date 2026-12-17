import { defineConfig, type Plugin } from "vite";
import react from "@vitejs/plugin-react";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import site from "./site.config.json";

const root = path.dirname(fileURLToPath(import.meta.url));

// Drop `Mohamed-Abayazid-CV.pdf` into /public and the "Download CV" button appears automatically.
const hasCv = fs.existsSync(path.join(root, "public", "Mohamed-Abayazid-CV.pdf"));

// Replaces __SITE_URL__ / __SITE_TITLE__ / __SITE_DESCRIPTION__ in index.html at build time,
// so the domain lives in exactly one place (site.config.json).
function siteTokens(): Plugin {
  return {
    name: "site-tokens",
    transformIndexHtml(html) {
      return html
        .replaceAll("__SITE_URL__", site.url)
        .replaceAll("__SITE_TITLE__", site.title)
        .replaceAll("__SITE_DESCRIPTION__", site.description);
    },
  };
}

export default defineConfig(({ isSsrBuild }) => ({
  plugins: [react(), siteTokens()],
  ssr: { noExternal: ["react-icons"] },
  define: {
    __HAS_CV__: JSON.stringify(hasCv),
  },
  build: {
    target: "es2020",
    cssCodeSplit: true,
    rollupOptions: {
      output: {
        manualChunks: isSsrBuild
          ? undefined
          : {
              react: ["react", "react-dom", "react-router-dom"],
              motion: ["framer-motion"],
            },
      },
    },
  },
}));
