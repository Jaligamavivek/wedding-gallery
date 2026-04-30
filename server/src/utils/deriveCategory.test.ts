import * as fc from "fast-check";
import { deriveCategory } from "./deriveCategory";

// Feature: ai-media-gallery, Property 2: Category derivation is consistent
describe("deriveCategory", () => {
  it("maps image/* to photo", () => {
    expect(deriveCategory("image/jpeg")).toBe("photo");
    expect(deriveCategory("image/png")).toBe("photo");
    expect(deriveCategory("image/webp")).toBe("photo");
  });

  it("maps video/* to video", () => {
    expect(deriveCategory("video/mp4")).toBe("video");
    expect(deriveCategory("video/webm")).toBe("video");
  });

  it("maps everything else to document", () => {
    expect(deriveCategory("application/pdf")).toBe("document");
    expect(deriveCategory("text/plain")).toBe("document");
  });

  // Property 2: Category derivation is consistent
  // Validates: Requirements 4.2, 7.3
  it("Property 2 — category never contradicts MIME family", () => {
    fc.assert(
      fc.property(
        fc.oneof(
          fc.string().map((s) => `image/${s}`),
          fc.string().map((s) => `video/${s}`),
          fc.string().map((s) => `application/${s}`),
          fc.string().map((s) => `text/${s}`),
          fc.string()
        ),
        (mime) => {
          const cat = deriveCategory(mime);
          if (mime.startsWith("image/")) return cat === "photo";
          if (mime.startsWith("video/")) return cat === "video";
          return cat === "document";
        }
      ),
      { numRuns: 200 }
    );
  });
});
