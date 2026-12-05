import { readFileSync } from "node:fs";
import { resolve } from "node:path";

export interface ReleaseNotes {
  version: string;
  date: string; // YYYY-MM-DD
  title: string;
  changes: string[];
}

const APPDATA_PATH = "../data/io.github.amit9838.mousam.appdata.xml.in";

function decode(text: string): string {
  return text
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&apos;/g, "'")
    .replace(/&amp;/g, "&")
    .trim();
}

/**
 * The newest release in the app's appdata file, the same notes the About dialog shows.
 * Read when the site is built (from the website folder), so the page and the app agree.
 * The newest release is the first `<release>`.
 */
export function latestReleaseNotes(): ReleaseNotes {
  const xml = readFileSync(resolve(process.cwd(), APPDATA_PATH), "utf-8");
  const release = xml.match(/<release version="([^"]+)" date="([^"]+)"[^>]*>([\s\S]*?)<\/release>/);
  if (!release) throw new Error(`No <release> found in ${APPDATA_PATH}`);

  const [, version, date, body] = release;
  const title = body.match(/<p>([\s\S]*?)<\/p>/)?.[1] ?? "";
  const changes = [...body.matchAll(/<li>([\s\S]*?)<\/li>/g)].map((item) => decode(item[1]));
  return { version, date, title: decode(title), changes };
}
