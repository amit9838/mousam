// The latest published release of Mousam, read from the GitHub API, so the website
// never needs editing when a new version comes out.
import { GITHUB_API, GITHUB_HEADERS, githubLoader } from "./githubCache.js";

// "v2.0.2" -> "2.0.2". Anything that does not look like a version is ignored.
function versionFromTag(tag) {
  const version = String(tag ?? "").replace(/^v/i, "");
  return /^\d+(\.\d+)*$/.test(version) ? version : null;
}

async function fetchLatestRelease() {
  const response = await fetch(`${GITHUB_API}/releases/latest`, { headers: GITHUB_HEADERS });
  if (!response.ok) return null;
  const data = await response.json();
  const version = versionFromTag(data.tag_name);
  if (!version || typeof data.html_url !== "string") return null;
  return { version, url: data.html_url };
}

// { version, url, time }
const latestRelease = githubLoader({
  key: "mousam-latest-release",
  isValid: (value) => value && versionFromTag(value.version) && value.url,
  fetchFresh: fetchLatestRelease,
});

export const cachedRelease = latestRelease.cached;
export const loadLatestRelease = latestRelease.load;
