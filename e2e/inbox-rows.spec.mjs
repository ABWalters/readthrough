// The inbox rows on the web export, with the demo data: every row is the same height at phone and
// iPad sizes, titles stop at two lines, and a one-line title keeps its bottom line directly under
// it. The header shows no update time. Screenshots go to test-results/shots.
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

// Each visible row's height, and the boxes of its title and of its bottom line, read from the page.
// Row children, in order: top line (index, number, time), title, bottom line (repo · author).
async function rowBoxes(page) {
  return page.getByTestId("pull-row").evaluateAll((rows) =>
    rows.map((row) => {
      const [, title, bottom] = [...row.children].map((el) => el.getBoundingClientRect());
      return { height: row.getBoundingClientRect().height, title, bottom };
    }),
  );
}

function expectEqualHeights(boxes) {
  expect(boxes.length).toBeGreaterThan(1);
  const [first] = boxes;
  for (const box of boxes) expect(Math.abs(box.height - first.height)).toBeLessThan(0.5);
}

test("phone: rows are one height, mixed short and long titles, bottom line under a short title", async ({
  page,
}) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/");
  await expect(page.getByTestId("pull-row")).toHaveCount(20);
  const boxes = await rowBoxes(page);
  expectEqualHeights(boxes);
  // Titles run to two lines at most (19 pt text, 25 pt lines).
  for (const box of boxes) expect(box.title.height).toBeLessThanOrEqual(2 * 25 + 1);
  // The demo has both kinds. A one-line title keeps its bottom line 6 points below it.
  const short = boxes.filter((box) => box.title.height < 30);
  const long = boxes.filter((box) => box.title.height > 30);
  expect(short.length).toBeGreaterThan(0);
  expect(long.length).toBeGreaterThan(0);
  for (const box of short) expect(box.bottom.top - box.title.bottom).toBeCloseTo(6, 0);
  // The header shows no update time for a list that has loaded.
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

test("iPad portrait: one column, rows the same height", async ({ page }) => {
  await page.setViewportSize({ width: 744, height: 1133 });
  await page.goto("/");
  await expect(page.getByTestId("pull-row")).toHaveCount(20);
  expectEqualHeights(await rowBoxes(page));
  await shot(page, "home-ipad-portrait");
});

test("iPad landscape desk: rows are one height, one row is picked, refresh is an icon", async ({
  page,
}) => {
  await page.setViewportSize({ width: 1133, height: 744 });
  await page.goto("/");
  await expect(page.getByTestId("pull-row")).toHaveCount(20);
  expectEqualHeights(await rowBoxes(page));
  await expect(page.locator('[data-testid="pull-row"][aria-current="true"]')).toHaveCount(1);
  await expect(page.getByRole("button", { name: "Refresh", exact: true })).toBeVisible();
  await shot(page, "home-ipad-desk");
});
