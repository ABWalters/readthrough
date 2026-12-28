// The height of one inbox row. Every row in a list has the same height, so rows read as an even
// column. The content sits at the top, so a short title leaves its spare space at the bottom.
// The title takes one line on a wide list and two on a narrow one (phone, or the iPad side column).
// The sizes follow the user's text size (PixelRatio.getFontScale), capped at MAX_FONT_SCALE, which
// every row Text also caps.

export const MAX_FONT_SCALE = 2;
// A list at least this wide (in points) gives each title one line. Narrower lists give two.
// The phone list is about 350 pt and the iPad side column 310 to 370 pt; a full-width iPad list
// is 600 pt or more.
export const WIDE_LIST = 500;

export type TitleLines = 1 | 2;

export function titleLinesFor(listWidth: number): TitleLines {
  return listWidth >= WIDE_LIST ? 1 : 2;
}

const PADDING = 14;
const GAP = 6;
// The top line holds the index, the number and the time. The bottom line holds "repo · author".
const TOP_LINE = 20;
const BOTTOM_LINE = 17;
// The divider above each row after the first. The first row adds the same 1 pt as padding.
const DIVIDER = 1;

export function rowMinHeight(desk: boolean, fontScale: number, titleLines: TitleLines): number {
  const valid = Number.isFinite(fontScale) && fontScale > 0;
  const scale = valid ? Math.min(fontScale, MAX_FONT_SCALE) : 1;
  const titleLine = desk ? 21 : 25;
  return (
    DIVIDER +
    2 * PADDING +
    TOP_LINE * scale +
    GAP +
    titleLines * titleLine * scale +
    GAP +
    BOTTOM_LINE * scale
  );
}
