import { ImageResponse } from "next/og";
import { LOGO_PATH } from "@/components/layout/logo";

export const ogSize = { width: 1200, height: 630 };

export function ogImage({ eyebrow, title }: { eyebrow: string; title: string }) {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", background: "#141210", color: "#F6F2EC", padding: 72, fontFamily: "sans-serif" }}>
        <svg width="276" height="70" viewBox="0 0 316 80" fill="#FFFFFF">
          <path d={LOGO_PATH} />
        </svg>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 22, color: "#D97753" }}>{eyebrow}</div>
          <div style={{ fontSize: title.length > 50 ? 56 : 68, fontWeight: 700, lineHeight: 1.05, marginTop: 20, letterSpacing: -2 }}>{title}</div>
        </div>
        <div style={{ height: 6, width: 220, background: "#B84A27" }} />
      </div>
    ),
    ogSize,
  );
}
