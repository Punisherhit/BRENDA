import { describe, expect, it } from "vitest";

import { aboutImage, portraitImage, siteContent } from "@/config/forever-brenda-content";

describe("Forever Brenda celebration details", () => {
  it("keeps the graduation date exactly as provided", () => {
    expect(siteContent.date).toBe("4 December 2026");
  });

  it("uses the requested Emergency Medical Technician qualification", () => {
    expect(siteContent.qualification).toBe("Diploma in Emergency Medical Technician");
  });

  it("shows the seven distinct photos in the gallery in upload order", () => {
    expect(siteContent.gallery).toHaveLength(7);
    expect(siteContent.gallery.every((photo) => photo.stage === "Her journey")).toBe(true);
    expect(new Set(siteContent.gallery.map((photo) => photo.image)).size).toBe(7);
  });

  it("uses the uploaded photo assets throughout the celebration", () => {
    const configuredImages = [
      portraitImage,
      aboutImage,
      ...siteContent.memories.map((memory) => memory.image),
      ...siteContent.gallery.map((photo) => photo.image),
    ];
    expect(siteContent.poems).toHaveLength(3);
    expect(new Set(configuredImages).size).toBe(7);
    expect(configuredImages.every((image) => image.startsWith("/__l5e/assets-v1/"))).toBe(true);
  });
});