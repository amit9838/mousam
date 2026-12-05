/** @type {import('tailwindcss').Config} */
export default {
  content: ["./src/**/*.{astro,html,js,ts}"],
  theme: {
    extend: {
      fontFamily: {
        sans: ['"Adwaita Sans"', "Cantarell", "Inter", "system-ui", "sans-serif"],
        mono: ['"Adwaita Mono"', "ui-monospace", "SFMono-Regular", "Menlo", "monospace"],
      },
      colors: {
        page: "#1e2027", // page background
        band: "#191b21", // the darker background of alternate sections
        deep: "#18191f", // the footer
        card: "#292c35", // cards
        muted: "#a3a6ae", // body text
        link: "#78aeed", // links and icons
        accent: "#1c71d8", // the main button
      },
    },
  },
  plugins: [],
};
