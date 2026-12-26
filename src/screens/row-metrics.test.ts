import { describe, expect, it } from "vitest";
import { MAX_FONT_SCALE, rowMinHeight } from "./row-metrics.ts";

describe("rowMinHeight", () => {
  it("is tall enough for a two-line title and the badges under it", () => {
    // Phone: 1 divider + 2 x 14 padding + 15 index + 2 x 25 title + 21 chips + 2 x 6 gaps.
    expect(rowMinHeight(false, 1)).toBe(1 + 28 + 15 + 50 + 21 + 12);
    // Desk: the title line is 21 pt there.
    expect(rowMinHeight(true, 1)).toBe(1 + 28 + 15 + 42 + 21 + 12);
  });

  it("grows with the user's text size, up to the cap the row text sets", () => {
    expect(rowMinHeight(false, 1.5)).toBeGreaterThan(rowMinHeight(false, 1));
    expect(rowMinHeight(false, MAX_FONT_SCALE + 1)).toBe(rowMinHeight(false, MAX_FONT_SCALE));
  });

  it("falls back to the normal size for a missing or invalid scale", () => {
    expect(rowMinHeight(false, Number.NaN)).toBe(rowMinHeight(false, 1));
    expect(rowMinHeight(false, 0)).toBe(rowMinHeight(false, 1));
  });
});
