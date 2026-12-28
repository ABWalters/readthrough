import { describe, expect, it } from "vitest";
import { MAX_FONT_SCALE, rowMinHeight, TITLE_LINES } from "./row-metrics.ts";

describe("rowMinHeight", () => {
  it("is tall enough for a two-line title, the top line and the bottom line", () => {
    // Phone: 1 divider + 2 x 14 padding + 20 top line + 6 gap + 2 x 25 title + 6 gap + 17 bottom.
    expect(rowMinHeight(false, 1)).toBe(1 + 28 + 20 + 6 + 50 + 6 + 17);
    // Desk: the title line is 21 pt there.
    expect(rowMinHeight(true, 1)).toBe(1 + 28 + 20 + 6 + 42 + 6 + 17);
    expect(TITLE_LINES).toBe(2);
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
