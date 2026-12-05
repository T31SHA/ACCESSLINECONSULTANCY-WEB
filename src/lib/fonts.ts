import localFont from "next/font/local";

// Self-hosted, vendored WOFF2 (OFL; latin subset). No font CDN at runtime.
// Instrument Serif: high-contrast display, regular + italic. Outfit: geometric UI sans.
// IBM Plex Mono: figures and data only.
export const instrument = localFont({
  src: "../fonts/instrument-serif-latin-400.woff2",
  weight: "400",
  style: "normal",
  variable: "--font-instrument",
  display: "swap",
  preload: true,
  adjustFontFallback: "Times New Roman",
});
export const instrumentItalic = localFont({
  src: "../fonts/instrument-serif-latin-400-italic.woff2",
  weight: "400",
  style: "italic",
  variable: "--font-instrument-italic",
  display: "swap",
  preload: false,
  adjustFontFallback: "Times New Roman",
});
export const outfit = localFont({
  src: "../fonts/outfit-latin-var.woff2",
  weight: "100 900",
  variable: "--font-outfit",
  display: "swap",
  preload: true,
  adjustFontFallback: "Arial",
});
export const plexMono = localFont({
  src: [
    { path: "../fonts/ibm-plex-mono-latin-400.woff2", weight: "400" },
    { path: "../fonts/ibm-plex-mono-latin-500.woff2", weight: "500" },
  ],
  variable: "--font-plex-mono",
  display: "swap",
  preload: false,
});
