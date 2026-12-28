import { describe, expect, it } from "vitest";
import { MAX_FONT_SCALE, rowMinHeight, titleLinesFor } from "./row-metrics.ts";

describe("titleLinesFor", () => {
  it("gives one line on a wide list and two on a narrow one", () => {
    expect(titleLinesFor(645)).toBe(1); // iPad portrait, full width (about 885 pt less margins)
    expect(titleLinesFor(350)).toBe(2); // phone
    expect(titleLinesFor(308)).toBe(2); // iPad side column
  });
});

describe("rowMinHeight", () => {
  it("reserves the top line, the title lines and the bottom line", () => {
    // Phone, two lines: 1 divider + 2 x 14 padding + 20 top + 6 gap + 2 x 25 title + 6 gap + 17.
    expect(rowMinHeight(false, 1, 2)).toBe(1 + 28 + 20 + 6 + 50 + 6 + 17);
    // Wide list, one line: the same row with a single 25 pt title line.
    expect(rowMinHeight(false, 1, 1)).toBe(1 + 28 + 20 + 6 + 25 + 6 + 17);
    // Desk: the title line is 21 pt there.
    expect(rowMinHeight(true, 1, 2)).toBe(1 + 28 + 20 + 6 + 42 + 6 + 17);
  });

  it("grows with the user's text size, up to the cap the row text sets", () => {
    expect(rowMinHeight(false, 1.5, 1)).toBeGreaterThan(rowMinHeight(false, 1, 1));
    expect(rowMinHeight(false, MAX_FONT_SCALE + 1, 2)).toBe(rowMinHeight(false, MAX_FONT_SCALE, 2));
  });

  it("falls back to the normal size for a missing or invalid scale", () => {
    expect(rowMinHeight(false, Number.NaN, 2)).toBe(rowMinHeight(false, 1, 2));
    expect(rowMinHeight(false, 0, 2)).toBe(rowMinHeight(false, 1, 2));
  });
});
