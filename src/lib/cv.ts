/** CV upload constraints (shared by the client form and the apply route; no zod import). */
export const CV_TYPES = {
  "application/pdf": "pdf",
  "application/vnd.openxmlformats-officedocument.wordprocessingml.document": "docx",
} as const;
export const CV_MAX_BYTES = 5 * 1024 * 1024;

const PDF_MAGIC = [0x25, 0x50, 0x44, 0x46, 0x2d]; // %PDF-
const ZIP_MAGIC = [0x50, 0x4b, 0x03, 0x04]; // PK\x03\x04

export function matchesMagic(bytes: Uint8Array, kind: "pdf" | "docx") {
  const magic = kind === "pdf" ? PDF_MAGIC : ZIP_MAGIC;
  if (bytes.length < magic.length) return false;
  return magic.every((b, i) => bytes[i] === b);
}

/** Read a File stream with a hard byte cap so a missing or spoofed content-length cannot bypass the limit. */
export async function readCvBytes(file: File, maxBytes = CV_MAX_BYTES) {
  const reader = file.stream().getReader();
  const chunks: Uint8Array[] = [];
  let total = 0;
  while (true) {
    const { done, value } = await reader.read();
    if (done) break;
    total += value.byteLength;
    if (total > maxBytes) {
      await reader.cancel();
      return { ok: false as const, error: "CV must be 5MB or smaller." };
    }
    chunks.push(value);
  }
  const bytes = new Uint8Array(total);
  let offset = 0;
  for (const chunk of chunks) {
    bytes.set(chunk, offset);
    offset += chunk.byteLength;
  }
  return { ok: true as const, bytes };
}
