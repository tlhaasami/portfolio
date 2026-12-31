import theme from "@/data/theme.json";

/** Ready-made accent colours for the settings panel. All are light enough for dark text. */
export const accents = [
  { name: "Orange", value: "#ff9f5a" },
  { name: "Lime", value: "#c8f03c" },
  { name: "Yellow", value: "#ffd93d" },
  { name: "Pink", value: "#ff9bc8" },
  { name: "Violet", value: "#b9a6ff" },
  { name: "Blue", value: "#7cc7ff" },
  { name: "Aqua", value: "#5fe0d0" },
  { name: "Green", value: "#6fe08a" },
];

const MIN_BRIGHTNESS = 0.3; // Keeps dark text on the accent at 6:1 contrast or better.

function brightness(rgb: number[]) {
  const [r, g, b] = rgb.map((c) => (c / 255 <= 0.04045 ? c / 255 / 12.92 : ((c / 255 + 0.055) / 1.055) ** 2.4));
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

/** Lightens a colour until dark text on it is easy to read. */
export function readable(hex: string) {
  let rgb = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16));
  while (brightness(rgb) < MIN_BRIGHTNESS) rgb = rgb.map((c) => Math.min(255, Math.ceil(c + (255 - c) * 0.05)));
  return `#${rgb.map((c) => c.toString(16).padStart(2, "0")).join("")}`;
}

/** Runs before the first paint, so a visitor's saved colour never flashes in late. */
export const restoreAccent = `try{var a=localStorage.getItem("accent");if(/^#[0-9a-f]{6}$/.test(a))document.documentElement.style.setProperty("--accent",a)}catch(e){}`;

/** Changes the colour for this visitor only. The site's own colour is in theme.json. */
export function showAccent(value: string, siteAccent = theme.accent) {
  document.documentElement.style.setProperty("--accent", value);
  try {
    if (value === siteAccent) localStorage.removeItem("accent");
    else localStorage.setItem("accent", value);
  } catch {
    // Private windows can refuse storage. The colour still changes for this visit.
  }
}
