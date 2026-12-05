import type { APIRoute } from "astro";
import { latestReleaseNotes } from "../data/release";

/** The sitemap, built with the site so its date follows the newest release. */
export const GET: APIRoute = ({ site }) => {
  const base = import.meta.env.BASE_URL.replace(/\/$/, "");
  const url = `${site!.href.replace(/\/$/, "")}${base}/`;
  const body = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url>
    <loc>${url}</loc>
    <lastmod>${latestReleaseNotes().date}</lastmod>
  </url>
</urlset>
`;
  return new Response(body, { headers: { "Content-Type": "application/xml" } });
};
