// The height of one inbox row. Every row is at least this tall, so a row with a one-line title and
// a row with a two-line title are the same height. The content sits at the top, so a short title
// leaves its spare space at the bottom. The sizes follow the user's text size
// (PixelRatio.getFontScale), capped at MAX_FONT_SCALE, which every row Text also caps.

export const MAX_FONT_SCALE = 2;
export const TITLE_LINES = 2;

const PADDING = 14;
const GAP = 6;
// The top line holds the index, the number and the time. The bottom line holds "repo · author".
const TOP_LINE = 20;
const BOTTOM_LINE = 17;
// The divider above each row after the first. The first row adds the same 1 pt as padding.
const DIVIDER = 1;

export function rowMinHeight(desk: boolean, fontScale: number): number {
  const valid = Number.isFinite(fontScale) && fontScale > 0;
  const scale = valid ? Math.min(fontScale, MAX_FONT_SCALE) : 1;
  const titleLine = desk ? 21 : 25;
  return (
    DIVIDER +
    2 * PADDING +
    TOP_LINE * scale +
    GAP +
    TITLE_LINES * titleLine * scale +
    GAP +
    BOTTOM_LINE * scale
  );
}
