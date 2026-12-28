// The inbox rows on the web export, with the demo data. Every row in a list is the same height. A
// wide list (iPad portrait) gives each title one line, and a narrow list (phone, the iPad side
// column) gives two. A one-line title keeps its bottom line directly under it. The header shows no
// update time. Screenshots go to test-results/shots.
import { test, expect } from "@playwright/test";

const shot = async (page, name) => {
  await page.waitForTimeout(350);
  await page.screenshot({ path: `test-results/shots/${name}.png` });
};

let errors = [];
test.beforeEach(async ({ page }) => {
  errors = [];
  page.on("pageerror", (error) => errors.push(error.message));
  page.on("console", (message) => message.type() === "error" && errors.push(message.text()));
});
test.afterEach(() => expect(errors).toEqual([]));

// Each visible row's geometry, read from the page. Row children, in order: top line (index,
// number, time), title, bottom line (repo · author).
async function rowBoxes(page) {
  return page.getByTestId("pull-row").evaluateAll((rows) =>
    rows.map((row) => {
      const box = row.getBoundingClientRect();
      const [top, title, bottom] = [...row.children].map((el) => el.getBoundingClientRect());
      return { height: box.height, rowTop: box.top, rowBottom: box.bottom, top, title, bottom };
    }),
  );
}

function expectEqualHeights(boxes) {
  expect(boxes.length).toBeGreaterThan(1);
  const [first] = boxes;
  for (const box of boxes) expect(Math.abs(box.height - first.height)).toBeLessThan(0.5);
}

// Titles are 19 pt text on 25 pt lines (16 and 21 on the desk): one line is about 25 pt, two 50.
const ONE_LINE = 30;

test("phone: narrow list, two title lines, rows equal, bottom line under a short title", async ({
  page,
}) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/");
  await expect(page.getByTestId("pull-row")).toHaveCount(20);
  const boxes = await rowBoxes(page);
  expectEqualHeights(boxes);
  for (const box of boxes) expect(box.title.height).toBeLessThanOrEqual(2 * 25 + 1);
  // The demo has short and long titles. A one-line title keeps its bottom line 6 points below.
  const short = boxes.filter((box) => box.title.height < ONE_LINE);
  const long = boxes.filter((box) => box.title.height > ONE_LINE);
  expect(short.length).toBeGreaterThan(0);
  expect(long.length).toBeGreaterThan(0);
  for (const box of short) expect(box.bottom.top - box.title.bottom).toBeCloseTo(6, 0);
  await expect(page.getByText(/updated/)).toHaveCount(0);
  await shot(page, "home-phone");
});

test("filtered rows keep the same height", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/");
  await expect(page.getByTestId("pull-row")).toHaveCount(20);
  await page.getByRole("textbox", { name: "Search pull requests" }).fill("a");
  await expect(page.getByTestId("pull-row").first()).toBeVisible();
  expectEqualHeights(await rowBoxes(page));
});

test("iPad portrait: wide list, one title line, bottom padding matches the top", async ({ page }) => {
  await page.setViewportSize({ width: 744, height: 1133 });
  await page.goto("/");
  await expect(page.getByTestId("pull-row")).toHaveCount(20);
  const boxes = await rowBoxes(page);
  expectEqualHeights(boxes);
  // One line for every title, so no row reserves a second.
  for (const box of boxes) expect(box.title.height).toBeLessThan(ONE_LINE);
  // No empty area under the bottom line: the gap matches the 14 pt top padding.
  for (const box of boxes) {
    expect(box.rowBottom - box.bottom.bottom).toBeCloseTo(14, 0);
    expect(box.top.top - box.rowTop).toBeGreaterThanOrEqual(14);
  }
  await shot(page, "home-ipad-portrait");
});

test("iPad landscape desk: narrow side column, two lines, one row picked, refresh is an icon", async ({
  page,
}) => {
  await page.setViewportSize({ width: 1133, height: 744 });
  await page.goto("/");
  await expect(page.getByTestId("pull-row")).toHaveCount(20);
  const boxes = await rowBoxes(page);
  expectEqualHeights(boxes);
  for (const box of boxes) expect(box.title.height).toBeLessThanOrEqual(2 * 21 + 1);
  await expect(page.locator('[data-testid="pull-row"][aria-current="true"]')).toHaveCount(1);
  await expect(page.getByRole("button", { name: "Refresh", exact: true })).toBeVisible();
  await shot(page, "home-ipad-desk");
});
