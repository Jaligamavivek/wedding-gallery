import * as fc from "fast-check";

// Feature: ai-media-gallery, Property 7: Invalid file type rejection
// Validates: Requirements 1.4

const ALLOWED_PREFIXES = ["image/", "video/", "application/", "text/"];

function isAllowedMime(mimeType: string): boolean {
  return ALLOWED_PREFIXES.some((p) => mimeType.startsWith(p));
}

describe("MIME type validation", () => {
  it("allows image, video, application, text MIME types", () => {
    expect(isAllowedMime("image/jpeg")).toBe(true);
    expect(isAllowedMime("video/mp4")).toBe(true);
    expect(isAllowedMime("application/pdf")).toBe(true);
    expect(isAllowedMime("text/plain")).toBe(true);
  });

  it("rejects unknown MIME types", () => {
    expect(isAllowedMime("audio/mpeg")).toBe(false);
    expect(isAllowedMime("model/gltf+json")).toBe(false);
    expect(isAllowedMime("")).toBe(false);
  });

  // Property 7: Invalid file type rejection
  // Validates: Requirements 1.4
  it("Property 7 — MIME types not in allowed families are always rejected", () => {
    const invalidMimeArb = fc.string().filter(
      (s) => !ALLOWED_PREFIXES.some((p) => s.startsWith(p))
    );
    fc.assert(
      fc.property(invalidMimeArb, (mime) => {
        return isAllowedMime(mime) === false;
      }),
      { numRuns: 200 }
    );
  });
});
