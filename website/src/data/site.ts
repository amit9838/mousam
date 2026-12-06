// What the page says and links to, kept apart from the components that show it.

const REPO_URL = "https://github.com/amit9838/mousam";
export const RELEASES_URL = `${REPO_URL}/releases`;
const SCREENSHOTS_URL = "https://raw.githubusercontent.com/amit9838/mousam/master/docs/screenshots";

export const LINKS = {
  repo: REPO_URL,
  releases: RELEASES_URL,
  issues: `${REPO_URL}/issues`,
  overviewRules: `${REPO_URL}/blob/master/docs/overview-rules.md`,
  readmeBuild: `${REPO_URL}#build`,
  readmePrivacy: `${REPO_URL}#privacy`,
  docs: "https://amit9838.github.io/mousam-docs/",
  contributionGuide: `${REPO_URL}/blob/master/CONTRIBUTION_GUIDE.md`,
  contributors: `${REPO_URL}/graphs/contributors`,
  flathub: "https://flathub.org/apps/io.github.amit9838.mousam",
  flathubSetup: "https://flathub.org/setup",
  snapStore: "https://snapcraft.io/mousam",
  coffee: "https://www.buymeacoffee.com/amit9838",
  sponsors: "https://github.com/sponsors/amit9838",
  openMeteo: "https://open-meteo.com/",
  gpl: "https://www.gnu.org/licenses/gpl-3.0.html",
};

// The install numbers used when Flathub cannot be reached at build time (see flathub.ts)
export const FLATHUB_FALLBACK = { total: 135129 };

// How the page presents itself to search engines, browsers and link previews (see Layout.astro)
export const SITE = {
  name: "Mousam",
  title: "Mousam – Weather at a glance | Free Weather App for Linux",
  description:
    "Free, open-source weather app for Linux, built with GTK 4 and libadwaita. Hourly and 7-day forecasts, air quality and a short overview. On Flathub and Snap.",
  themeColor: "#1f5492",
  imageAlt: "A low-poly landscape with a sun, rain clouds and a river, the artwork of the Mousam weather app",
  twitter: "@AMIT0539",
  keywords:
    "Linux weather app, GNOME weather app, GTK 4 weather, libadwaita, Flatpak, Snap, Flathub, Open-Meteo, air quality, open source",
  featureList: [
    "Current conditions with levels for wind, humidity, pressure and UV index",
    "Hourly, tomorrow and 7-day forecasts with graphs",
    "Air quality with US and EU AQI, pollutants and pollen",
    "Sun and moon card",
    "One-line overview of the next few hours, also as a notification",
    "Saved locations, metric and imperial units, compact window",
  ],
};

export const NAV_LINKS = [
  { label: "Features", href: "#features" },
  { label: "Install", href: "#install" },
  { label: "Contribute", href: "#contribute" },
  { label: "About", href: "#about" },
];

export const FOOTER_LINKS = [
  { label: "Source code", href: LINKS.repo },
  { label: "Developer docs", href: LINKS.docs },
  { label: "Releases", href: LINKS.releases },
  { label: "Report a bug", href: LINKS.issues },
];

export const SCREENSHOTS = [
  {
    title: "The main window",
    text: "Current conditions with a clear level for each, the overview line, and the next hours at a glance.",
    src: `${SCREENSHOTS_URL}/ss1.png`,
  },
  {
    title: "Hourly and weekly forecasts",
    text: "Graphs for temperature, wind and precipitation, plus tomorrow and the next seven days.",
    src: `${SCREENSHOTS_URL}/ss2.png`,
  },
  {
    title: "Air quality",
    text: "US and EU AQI with pollutants and pollen, and levels based on WHO guidelines.",
    src: `${SCREENSHOTS_URL}/air_pollutents.png`,
  },
  {
    title: "Night mode",
    text: "A dark interface that follows your system style, with the sun and moon through the day.",
    src: `${SCREENSHOTS_URL}/ss3.png`,
  },
  {
    title: "Compact mode",
    text: "A small window with just the essentials, for a corner of your screen.",
    src: `${SCREENSHOTS_URL}/compact_mode.png`,
  },
  {
    title: "Preferences",
    text: "Units, clock, icon style, notifications and running in the background.",
    src: `${SCREENSHOTS_URL}/preferences.png`,
  },
];

export const SHOWS = [
  {
    icon: "temperature-half",
    title: "Current conditions",
    text: "Temperature, feels like, humidity, wind, pressure, UV index, dew point and visibility, each with a clear level.",
  },
  {
    icon: "chart-line",
    title: "Detailed forecasts",
    text: "Hourly graphs, tomorrow and 7 days ahead, with temperature ranges and the chance of rain and snow.",
  },
  {
    icon: "wind",
    title: "Air quality",
    text: "US and EU AQI with pollutants, pollen and health advice.",
  },
  {
    icon: "moon",
    title: "Sun and moon",
    text: "The sun's path through the day, the moon phase and twilight.",
  },
];

export const FITS = [
  {
    icon: "location-dot",
    title: "Saved locations",
    text: "Switch between cities, see each one's local time and drag them into order.",
  },
  {
    icon: "bell",
    title: "Runs in the background",
    text: "Keep Mousam running after you close it, so overview notifications keep coming.",
  },
  {
    icon: "palette",
    title: "Backgrounds that follow the weather",
    text: "With a choice of the default or Material icon style.",
  },
  {
    icon: "language",
    title: "Your units, your language",
    text: "Metric or imperial, 12 or 24 hour clock, and translated into 21 languages besides English.",
  },
];

export const HELP = [
  {
    icon: "language",
    title: "Translate",
    text: "Add your language or fix a translation.",
    href: `${REPO_URL}#translations`,
  },
  {
    icon: "code",
    title: "Write code",
    text: "Mousam is Python and GTK 4. The guide explains how to get started.",
    href: LINKS.contributionGuide,
  },
  {
    icon: "book",
    title: "Read the developer docs",
    text: "Documentation for people working on Mousam's code.",
    href: LINKS.docs,
  },
  {
    icon: "bug",
    title: "Report a bug or ask for a feature",
    text: "Open an issue on GitHub.",
    href: LINKS.issues,
  },
];

export const AUTHOR = {
  name: "Amit Chaudhary",
  avatar: "https://avatars.githubusercontent.com/u/61614402?v=4",
  bio: "I started Mousam as an exploration of GTK and Python. I care about open source and the collaborative spirit of building tools with beautiful, intuitive interfaces.",
  links: [
    { label: "GitHub", icon: "github", href: "https://github.com/amit9838", text: "Follow" },
    { label: "LinkedIn", icon: "linkedin", href: "https://www.linkedin.com/in/amit-chaudhary-2b8b22199/" },
    { label: "X", icon: "x-twitter", href: "https://twitter.com/AMIT0539" },
  ],
};

// An entry without `href` shows as plain text.
export const REVIEW = {
  // The words before the quote are shown in a softer tone than the quote itself
  lead: "Mousam is",
  quote: "“more than a match for meteorological software made by the likes of Apple, Microsoft and Google.”",
  author: "Joey Sneddon",
  outlet: "OMG! Ubuntu",
  href: "https://www.omgubuntu.co.uk/2024/10/mousam-modern-weather-app-for-linux",
};

export const DISTRO_COUNT = "10+";

export const FEATURED = [
  {
    icon: "youtube",
    brand: true,
    title: "The Mousam Weather App For Linux",
    meta: "Video by DistroTube",
    href: "https://www.youtube.com/watch?v=-IQ75MwPS0M",
  },
  {
    icon: "newspaper",
    brand: false,
    title: "Mousam – weather at a glance",
    meta: "Review by LinuxLinks",
    href: "https://www.linuxlinks.com/mousam-weather-python/",
  },
  {
    icon: "newspaper",
    brand: false,
    title: "Mousam is the Ultimate Weather App for Linux Desktop",
    meta: "Article by OMG! Ubuntu",
    href: "https://www.omgubuntu.co.uk/2024/10/mousam-modern-weather-app-for-linux",
  },
];

export const AI_OVERVIEW =
  "Google's AI Overview says Mousam is one of the best all-around weather apps for Linux. AI answers vary between people and over time.";
