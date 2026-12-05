// Numbers about the Mousam repository, read from the GitHub API.
import { GITHUB_API, GITHUB_HEADERS, githubLoader } from "./githubCache.js";

// GitHub has no contributor count. With one contributor per page, the number of the last
// page (in the Link header) is the count; without a Link header the list is the whole answer.
async function fetchContributorCount() {
  const response = await fetch(`${GITHUB_API}/contributors?per_page=1`, { headers: GITHUB_HEADERS });
  if (!response.ok) return null;
  const lastPage = response.headers.get("Link")?.match(/[?&]page=(\d+)>; rel="last"/);
  if (lastPage) return Number(lastPage[1]);
  return (await response.json()).length;
}

async function fetchRepoStats() {
  const [response, contributors] = await Promise.all([
    fetch(GITHUB_API, { headers: GITHUB_HEADERS }),
    fetchContributorCount(),
  ]);
  if (!response.ok) return null;
  const data = await response.json();
  return {
    stars: data.stargazers_count,
    forks: data.forks_count,
    contributors,
    pushedAt: data.pushed_at,
  };
}

function isStats(value) {
  return (
    value &&
    Number.isInteger(value.stars) &&
    Number.isInteger(value.forks) &&
    Number.isInteger(value.contributors) &&
    typeof value.pushedAt === "string" &&
    typeof value.time === "number"
  );
}

// The current numbers, or null when they cannot be read
export const loadRepoStats = githubLoader({
  key: "mousam-repo-stats",
  isValid: isStats,
  fetchFresh: fetchRepoStats,
}).load;

// 950 -> "950", 1234 -> "1.2k"
export function formatCount(count) {
  return count < 1000 ? String(count) : `${(count / 1000).toFixed(1).replace(/\.0$/, "")}k`;
}

// "2026-12-03T10:00:00Z" -> "2 days ago"
export function formatAgo(isoDate, now = Date.now()) {
  const days = Math.floor((now - new Date(isoDate).getTime()) / 86_400_000);
  const rtf = new Intl.RelativeTimeFormat("en", { numeric: "auto" });
  if (days < 1) return "today";
  if (days < 30) return rtf.format(-days, "day");
  if (days < 365) return rtf.format(-Math.floor(days / 30), "month");
  return rtf.format(-Math.floor(days / 365), "year");
}
