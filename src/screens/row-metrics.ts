// The height of one inbox row. Every row is at least this tall, so a row with a one-line title and
// a row with a two-line title are the same height. The content sits at the top, so a short title
// leaves its spare space at the bottom, under the badges. The sizes follow the user's text size
// (PixelRatio.getFontScale), capped at MAX_FONT_SCALE, which every row Text also caps.

export const MAX_FONT_SCALE = 2;
export const TITLE_LINES = 2;

// Base sizes from the row's text styles: index line 11/15, badge chip 11/15 with 2 pt padding
// above and below and a 1 pt border, and 6 pt gaps between the three parts.
const PADDING = 14;
const GAP = 6;
const META_LINE = 15;
// A chip's padding (2 pt above and below) and border (1 pt each side) do not scale with the text.
const CHIP_CHROME = 2 * 2 + 2;
// The divider above each row after the first. The first row adds the same 1 pt as padding.
const DIVIDER = 1;

export function rowMinHeight(desk: boolean, fontScale: number): number {
  const valid = Number.isFinite(fontScale) && fontScale > 0;
  const scale = valid ? Math.min(fontScale, MAX_FONT_SCALE) : 1;
  const titleLine = desk ? 21 : 25;
  return (
    DIVIDER +
    2 * PADDING +
    META_LINE * scale +
    TITLE_LINES * titleLine * scale +
    META_LINE * scale +
    CHIP_CHROME +
    2 * GAP
  );
}
