import { defineConfig } from "astro/config";

export default defineConfig({
  site: "https://operiq.no",
  i18n: {
    defaultLocale: "nb",
    locales: ["nb", "en"],
    routing: {
      prefixDefaultLocale: false,
    },
  },
  prefetch: {
    defaultStrategy: "hover",
  },
  trailingSlash: "always",
  compressHTML: true,
  build: {
    format: "directory",
  },
});
