import { describe, it } from "vitest";
import * as fc from "fast-check";
import { filterBySearch, filterByCategory, combineFilters } from "./filterMedia";
import { MediaItem, MediaCategory } from "../types/media";

const categories: MediaCategory[] = ["photo", "video", "document"];

const mediaItemArb = fc.record<MediaItem>({
  _id: fc.string({ minLength: 1 }),
  name: fc.string({ minLength: 1, maxLength: 80 }),
  mimeType: fc.constant("image/jpeg"),
  fileId: fc.string({ minLength: 1 }),
  category: fc.oneof(...categories.map(fc.constant)),
  uploadedAt: fc.integer({ min: 0, max: 4102444800000 }).map((ms) => new Date(ms).toISOString()),
  thumbnailUrl: fc.webUrl(),
  previewUrl: fc.webUrl(),
});

const itemListArb = fc.array(mediaItemArb, { minLength: 0, maxLength: 30 });

// Feature: ai-media-gallery, Property 3: Search filter is a subset
// Validates: Requirements 4.1, 4.3, 4.4
describe("filterBySearch", () => {
  it("Property 3 — result is always a subset matching the query", () => {
    fc.assert(
      fc.property(itemListArb, fc.string(), (items, query) => {
        const result = filterBySearch(items, query);
        const q = query.trim().toLowerCase();
        // Every result item must match the query
        const allMatch = result.every((r) => r.name.toLowerCase().includes(q) || q === "");
        // Every matching item must be in the result
        const allIncluded = items
          .filter((i) => i.name.toLowerCase().includes(q) || q === "")
          .every((i) => result.some((r) => r._id === i._id));
        return allMatch && allIncluded;
      }),
      { numRuns: 200 }
    );
  });

  it("empty query returns all items (edge case)", () => {
    fc.assert(
      fc.property(itemListArb, (items) => {
        const result = filterBySearch(items, "");
        return result.length === items.length;
      }),
      { numRuns: 100 }
    );
  });
});

// Feature: ai-media-gallery, Property 4: Category filter is a subset
// Validates: Requirements 4.2, 4.3
describe("filterByCategory", () => {
  it("Property 4 — result contains only items of the selected category", () => {
    fc.assert(
      fc.property(itemListArb, fc.oneof(...categories.map(fc.constant)), (items, cat) => {
        const result = filterByCategory(items, cat);
        const allCorrectCat = result.every((r) => r.category === cat);
        const allIncluded = items
          .filter((i) => i.category === cat)
          .every((i) => result.some((r) => r._id === i._id));
        return allCorrectCat && allIncluded;
      }),
      { numRuns: 200 }
    );
  });

  it("'all' returns every item", () => {
    fc.assert(
      fc.property(itemListArb, (items) => {
        return filterByCategory(items, "all").length === items.length;
      }),
      { numRuns: 100 }
    );
  });
});

// Feature: ai-media-gallery, Property 5: Combined filter intersection
// Validates: Requirements 4.3
describe("combineFilters", () => {
  it("Property 5 — result equals intersection of search and category filters", () => {
    fc.assert(
      fc.property(
        itemListArb,
        fc.string(),
        fc.oneof(fc.constant("all" as const), ...categories.map(fc.constant)),
        (items, query, cat) => {
          const combined = combineFilters(items, query, cat);
          const searchOnly = filterBySearch(items, query);
          const catOnly = filterByCategory(items, cat);
          const intersection = searchOnly.filter((i) => catOnly.some((c) => c._id === i._id));
          return (
            combined.length === intersection.length &&
            combined.every((r) => intersection.some((i) => i._id === r._id))
          );
        }
      ),
      { numRuns: 200 }
    );
  });
});
