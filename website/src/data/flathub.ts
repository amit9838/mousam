import { FLATHUB_FALLBACK } from "./site";

const STATS_URL = "https://flathub.org/api/v2/stats/io.github.amit9838.mousam";

export interface FlathubInstalls {
  total: number;
  lastMonth: number;
}

/**
 * Install counts from Flathub, read when the site is built: Flathub's API cannot be read
 * from a browser on another site (no CORS header), so the numbers are as old as the last
 * deploy. If Flathub cannot be reached the numbers saved in site.ts are used, so the build
 * never fails because of it.
 */
export async function flathubInstalls(): Promise<FlathubInstalls> {
  try {
    const response = await fetch(STATS_URL, { signal: AbortSignal.timeout(10_000) });
    if (!response.ok) return FLATHUB_FALLBACK;
    const data = await response.json();
    if (!Number.isInteger(data.installs_total) || !Number.isInteger(data.installs_last_month)) {
      return FLATHUB_FALLBACK;
    }
    return { total: data.installs_total, lastMonth: data.installs_last_month };
  } catch (error) {
    console.warn(`Flathub stats not available, using saved numbers: ${error}`);
    return FLATHUB_FALLBACK;
  }
}
