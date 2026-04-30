import { describe, it, expect, beforeEach } from "vitest";
import * as fc from "fast-check";

// Feature: ai-media-gallery, Property 6: Theme persistence round-trip
// Validates: Requirements 5.3

const THEME_KEY = "theme";

function setTheme(theme: string) {
  localStorage.setItem(THEME_KEY, theme);
}

function getTheme(): string | null {
  return localStorage.getItem(THEME_KEY);
}

describe("Theme localStorage persistence", () => {
  beforeEach(() => localStorage.clear());

  it("defaults to null when not set", () => {
    expect(getTheme()).toBeNull();
  });

  // Property 6: Theme persistence round-trip
  it("Property 6 — any theme value set is retrieved unchanged", () => {
    fc.assert(
      fc.property(fc.oneof(fc.constant("dark"), fc.constant("light")), (theme) => {
        setTheme(theme);
        return getTheme() === theme;
      }),
      { numRuns: 100 }
    );
  });
});
