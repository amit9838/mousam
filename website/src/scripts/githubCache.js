// Shared by the scripts that read the GitHub API. GitHub allows 60 anonymous requests per
// hour for each IP address, so an answer is kept in localStorage for an hour, and everything
// on the page that asks shares one request.
export const GITHUB_API = "https://api.github.com/repos/amit9838/mousam";
export const GITHUB_HEADERS = { Accept: "application/vnd.github+json" };

const CACHE_MS = 60 * 60 * 1000;

/**
 * A loader for one saved answer. `fetchFresh()` returns an object or null; `isValid(value)`
 * says whether a saved object can still be trusted. Saved objects carry a `time` field.
 * Returns `{ cached, load }`:
 *  - `cached()`: the answer saved by an earlier visit, however old, or null
 *  - `load()`: a promise of the answer. A fresh saved one is used without a request; an old
 *    saved one is the answer when GitHub cannot be reached.
 */
export function githubLoader({ key, isValid, fetchFresh }) {
  let pending = null;

  function cached() {
    try {
      const saved = JSON.parse(localStorage.getItem(key));
      return isValid(saved) ? saved : null;
    } catch {
      return null;
    }
  }

  async function fetchAndSave() {
    try {
      const fresh = await fetchFresh();
      if (!fresh) return null;
      const value = { ...fresh, time: Date.now() };
      if (!isValid(value)) return null;
      try {
        localStorage.setItem(key, JSON.stringify(value));
      } catch {
        // Storage can be unavailable (private browsing); the answer is just not kept
      }
      return value;
    } catch {
      return null;
    }
  }

  function load() {
    const saved = cached();
    if (saved && Date.now() - saved.time < CACHE_MS) return Promise.resolve(saved);
    pending ??= fetchAndSave().then((value) => value ?? saved);
    return pending;
  }

  return { cached, load };
}
