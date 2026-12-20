import { ogImage, ogSize } from "@/lib/og";

export const alt = "Accessline Consultancy Limited. Lead the change with communications that earn public trust.";
export const size = ogSize;
export const contentType = "image/png";

export default function Image() {
  return ogImage({ eyebrow: "Nairobi PR and brand strategy", title: "Lead the change with communications that earn public trust." });
}
