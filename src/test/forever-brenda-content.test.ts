import { describe, expect, it } from "vitest";

import { aboutImage, portraitImage, siteContent } from "@/config/forever-brenda-content";

describe("Forever Brenda celebration details", () => {
  it("keeps the graduation date exactly as provided", () => {
    expect(siteContent.date).toBe("4 December 2026");
  });

  it("uses the requested Emergency Medical Technician qualification", () => {
    expect(siteContent.qualification).toBe("Diploma in Emergency Medical Technician");
  });

  it("spans the photo journey from first year through graduation", () => {
    expect(siteContent.gallery).toHaveLength(15);
    expect(siteContent.gallery[0]?.stage).toBe("First year");
    expect(siteContent.gallery.at(-1)?.stage).toBe("Graduation day");
  });

  it("includes three poems and 15 unique temporary image assets", () => {
    const configuredImages = [
      portraitImage,
      aboutImage,
      ...siteContent.memories.map((memory) => memory.image),
      ...siteContent.gallery.map((photo) => photo.image),
    ];
    expect(siteContent.poems).toHaveLength(3);
    expect(new Set(configuredImages.filter(Boolean)).size).toBe(15);
  });
});