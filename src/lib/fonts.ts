import { Bricolage_Grotesque, Plus_Jakarta_Sans } from "next/font/google";

// Self-hosted at build time by next/font. No runtime Google Fonts requests, so CSP stays font-src 'self'.
export const bricolage = Bricolage_Grotesque({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  style: "normal",
  variable: "--font-bricolage",
  display: "swap",
  preload: true,
  adjustFontFallback: false,
  fallback: ["Bricolage Grotesque Fallback", "Liberation Sans", "Arimo", "Arial", "sans-serif"],
});

export const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  style: "normal",
  variable: "--font-jakarta",
  display: "swap",
  preload: true,
  adjustFontFallback: false,
  fallback: ["Plus Jakarta Sans Fallback", "Liberation Sans", "Arimo", "Arial", "sans-serif"],
});
