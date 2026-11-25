import { describe, expect, it } from "vitest";

import { siteContent } from "@/config/forever-brenda-content";

describe("Forever Brenda celebration details", () => {
  it("keeps the graduation date exactly as provided", () => {
    expect(siteContent.date).toBe("4 December 2026");
  });
});