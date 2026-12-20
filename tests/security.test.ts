import { describe, expect, it } from "vitest";
import { matchesMagic } from "@/lib/cv";

describe("CV magic bytes", () => {
  it("accepts PDF and DOCX signatures and rejects others", () => {
    expect(matchesMagic(Uint8Array.from([0x25, 0x50, 0x44, 0x46, 0x2d, 0x31]), "pdf")).toBe(true);
    expect(matchesMagic(Uint8Array.from([0x50, 0x4b, 0x03, 0x04, 0x00]), "docx")).toBe(true);
    expect(matchesMagic(Uint8Array.from([0x00, 0x01, 0x02]), "pdf")).toBe(false);
    expect(matchesMagic(Uint8Array.from([0x25, 0x50, 0x44]), "pdf")).toBe(false);
  });
});
