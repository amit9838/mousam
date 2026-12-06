import { defineConfig } from "astro/config";

// The site is served from https://mousam.aquilox.com/ (GitHub Pages, custom domain).
// GitHub Pages runs Jekyll, which skips folders that start with an underscore, so the
// built files go in "assets" instead of Astro's default "_astro".
export default defineConfig({
  site: "https://mousam.aquilox.com",
  build: { assets: "assets" },
});
