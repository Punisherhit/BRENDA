import { describe, expect, it } from "vitest";

import { aboutImage, portraitImage, siteContent } from "@/config/forever-brenda-content";

describe("Forever Brenda celebration details", () => {
  it("keeps the graduation date exactly as provided", () => {
    expect(siteContent.date).toBe("4 December 2026");
  });

  it("uses the requested Emergency Medical Technician qualification", () => {
    expect(siteContent.qualification).toBe("Diploma in Emergency Medical Technician");
  });

  it("shows all twenty distinct photos in upload order", () => {
    expect(siteContent.gallery).toHaveLength(20);
    expect(siteContent.gallery.every((photo) => photo.stage === "Her journey")).toBe(true);
    expect(new Set(siteContent.gallery.map((photo) => photo.image)).size).toBe(20);
    const uploadOrder = [
      "brenda-portrait-sky.webp",
      "brenda-yellow-top.webp",
      "brenda-outdoor-selfie.webp",
      "brenda-blue-studio.webp",
      "brenda-red-studio.webp",
      "brenda-red-top.webp",
      "brenda-campus.webp",
      "brenda-graduation-grove.png",
      "brenda-graduation-portrait.png",
      "brenda-graduation-tassel.png",
      "brenda-wa0020.jpg",
      "brenda-wa0021.jpg",
      "brenda-wa0022.jpg",
      "brenda-wa0026.jpg",
      "her-journey-wa0006.jpg",
      "her-journey-wa0007.jpg",
      "her-journey-wa0009.jpg",
      "her-journey-wa0011.jpg",
      "her-journey-wa0012.jpg",
      "her-journey-wa0013.jpg",
    ];
    expect(
      siteContent.gallery.every((photo, index) => photo.image.endsWith(uploadOrder[index] ?? "")),
    ).toBe(true);
  });

  it("uses the uploaded photo assets throughout the celebration", () => {
    const configuredImages = [
      portraitImage,
      aboutImage,
      ...siteContent.memories.map((memory) => memory.image),
      ...siteContent.gallery.map((photo) => photo.image),
    ];
    expect(siteContent.poems).toHaveLength(3);
    expect(new Set(configuredImages).size).toBe(32);
    expect(configuredImages.every((image) => image.startsWith("/images/"))).toBe(true);
  });
});
