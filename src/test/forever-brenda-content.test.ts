import { describe, expect, it } from "vitest";

import { aboutImage, portraitImage, siteContent } from "@/config/forever-brenda-content";

describe("Forever Brenda celebration details", () => {
  it("keeps the graduation date exactly as provided", () => {
    expect(siteContent.date).toBe("4 December 2026");
  });

  it("includes 15 temporary images until personal photographs are supplied", () => {
    const configuredImages = [
      portraitImage,
      aboutImage,
      ...siteContent.memories.map((memory) => memory.image),
      ...siteContent.gallery.map((photo) => photo.image),
    ];
    expect(configuredImages.filter(Boolean)).toHaveLength(15);
  });
});