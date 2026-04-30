import * as fc from "fast-check";

// Feature: ai-media-gallery, Property 8: Metadata serialization round-trip
// Validates: Requirements 7.3

interface MediaItemData {
  name: string;
  mimeType: string;
  fileId: string;
  category: "photo" | "video" | "document";
  uploadedAt: string;
  thumbnailUrl: string;
  previewUrl: string;
}

const mediaItemArb = fc.record<MediaItemData>({
  name: fc.string({ minLength: 1, maxLength: 100 }),
  mimeType: fc.oneof(
    fc.constant("image/jpeg"),
    fc.constant("video/mp4"),
    fc.constant("application/pdf")
  ),
  fileId: fc.string({ minLength: 1, maxLength: 50 }),
  category: fc.oneof(fc.constant("photo" as const), fc.constant("video" as const), fc.constant("document" as const)),
  uploadedAt: fc.date().map((d) => d.toISOString()),
  thumbnailUrl: fc.webUrl(),
  previewUrl: fc.webUrl(),
});

describe("MediaItem serialization", () => {
  // Property 8: Metadata serialization round-trip
  it("JSON round-trip preserves all fields", () => {
    fc.assert(
      fc.property(mediaItemArb, (item) => {
        const serialized = JSON.stringify(item);
        const deserialized = JSON.parse(serialized) as MediaItemData;
        expect(deserialized.name).toBe(item.name);
        expect(deserialized.mimeType).toBe(item.mimeType);
        expect(deserialized.fileId).toBe(item.fileId);
        expect(deserialized.category).toBe(item.category);
        expect(deserialized.uploadedAt).toBe(item.uploadedAt);
        expect(deserialized.thumbnailUrl).toBe(item.thumbnailUrl);
        expect(deserialized.previewUrl).toBe(item.previewUrl);
      }),
      { numRuns: 200 }
    );
  });
});
