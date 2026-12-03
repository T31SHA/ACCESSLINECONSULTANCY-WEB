import localFont from "next/font/local";

// Self-hosted, vendored WOFF2 (OFL; latin subset, variable axes).
// Fraunces: editorial display serif (wght axis only, ~36 KB; italic face loaded separately for accents).
// Manrope: body + UI sans. IBM Plex Mono: figures and data only (stats, metrics).
export const fraunces = localFont({
  src: "../fonts/fraunces-latin-var.woff2", weight: "100 900", style: "normal",
  variable: "--font-fraunces", display: "swap", preload: true,
  // Metric-matched fallback keeps the swap from re-wrapping headlines (CLS).
  adjustFontFallback: "Times New Roman",
});
// Italic accents only (<em> in headings, numerals). Separate face, not preloaded, so it never competes with LCP.
export const frauncesItalic = localFont({
  src: "../fonts/fraunces-latin-var-italic.woff2", weight: "100 900", style: "italic",
  variable: "--font-fraunces-italic", display: "swap", preload: false,
  adjustFontFallback: "Times New Roman",
});
export const manrope = localFont({
  src: "../fonts/manrope-latin-var.woff2", weight: "200 800", variable: "--font-manrope", display: "swap", preload: true,
  adjustFontFallback: "Arial",
});
export const plexMono = localFont({
  src: [{ path: "../fonts/ibm-plex-mono-latin-400.woff2", weight: "400" }, { path: "../fonts/ibm-plex-mono-latin-500.woff2", weight: "500" }],
  variable: "--font-plex-mono", display: "swap", preload: false,
});
