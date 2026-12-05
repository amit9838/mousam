// Numbers about the Mousam repository, read from the GitHub API and kept for an hour in
// localStorage (GitHub allows 60 anonymous requests per hour for each IP address).
const API_URL = "https://api.github.com/repos/amit9838/mousam";
const CONTRIBUTORS_URL = `${API_URL}/contributors?per_page=1`;
const CACHE_KEY = "mousam-repo-stats";
const CACHE_MS = 60 * 60 * 1000;

let pending = null;

function isStats(value) {
  return (
    value &&
    Number.isInteger(value.stars) &&
    Number.isInteger(value.forks) &&
    Number.isInteger(value.watchers) &&
    Number.isInteger(value.contributors) &&
    typeof value.pushedAt === "string" &&
    typeof value.time === "number"
  );
}

// The numbers saved by an earlier visit, however old, or null
export function cachedRepoStats() {
  try {
    const saved = JSON.parse(localStorage.getItem(CACHE_KEY));
    return isStats(saved) ? saved : null;
  } catch {
    return null;
  }
}

const HEADERS = { Accept: "application/vnd.github+json" };

// GitHub has no contributor count. With one contributor per page, the number of the last
// page (in the Link header) is the count; without a Link header the list is the whole answer.
async function fetchContributorCount() {
  const response = await fetch(CONTRIBUTORS_URL, { headers: HEADERS });
  if (!response.ok) return null;
  const lastPage = response.headers.get("Link")?.match(/[?&]page=(\d+)>; rel="last"/);
  if (lastPage) return Number(lastPage[1]);
  return (await response.json()).length;
}

async function fetchRepoStats() {
  try {
    const [response, contributors] = await Promise.all([
      fetch(API_URL, { headers: HEADERS }),
      fetchContributorCount(),
    ]);
    if (!response.ok) return null;
    const data = await response.json();
    const stats = {
      stars: data.stargazers_count,
      forks: data.forks_count,
      watchers: data.subscribers_count,
      contributors,
      pushedAt: data.pushed_at,
      time: Date.now(),
    };
    if (!isStats(stats)) return null;
    try {
      localStorage.setItem(CACHE_KEY, JSON.stringify(stats));
    } catch {
      // Storage can be unavailable (private browsing); the answer is just not kept
    }
    return stats;
  } catch {
    return null;
  }
}

// The current numbers, or null when they cannot be read. Fresh saved numbers are used
// without a request, and everything on the page that asks shares one request.
export function loadRepoStats() {
  const saved = cachedRepoStats();
  if (saved && Date.now() - saved.time < CACHE_MS) return Promise.resolve(saved);
  pending ??= fetchRepoStats().then((stats) => stats ?? saved);
  return pending;
}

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
