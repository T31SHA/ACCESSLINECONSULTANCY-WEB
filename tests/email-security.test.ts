import { describe, expect, it } from "vitest";
import { cleanHeader, esc, renderFields } from "@/lib/server/email";

describe("email output security", () => {
  it("escapes HTML text and field labels", () => {
    expect(esc(`<script>alert("x")</script>`)).toBe("&lt;script&gt;alert(&quot;x&quot;)&lt;/script&gt;");
    expect(renderFields("<img>", { "<b>": "<svg onload=alert(1)>" }).html).not.toContain("<img>");
    expect(renderFields("Title", { field: "<svg onload=alert(1)>" }).html).toContain("&lt;svg onload=alert(1)&gt;");
  });

  it("removes CR/LF and control characters from mail headers", () => {
    expect(cleanHeader("Brief\r\nBcc: attacker@example.com\u0000")).toBe("Brief Bcc: attacker@example.com");
  });
});
