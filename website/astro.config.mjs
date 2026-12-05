import { defineConfig } from "astro/config";

// The site is served from https://amit9838.github.io/mousam/ (GitHub Pages).
// GitHub Pages runs Jekyll, which skips folders that start with an underscore, so the
// built files go in "assets" instead of Astro's default "_astro".
export default defineConfig({
  site: "https://amit9838.github.io",
  base: "/mousam",
  build: { assets: "assets" },
});
