import type { FeedbackItem } from "@fasterfixes/core";
import { expect, test } from "@playwright/test";
import type { Page, Route } from "@playwright/test";

import { seedReviewerToken } from "./reviewer-token";
import {
  ENABLED_CONFIG,
  stubWidgetApi,
  WIDGET_API_ORIGIN,
  WIDGET_PROJECT_ID,
} from "./widget-api-stub";
import { createFeedback } from "./widget-feedback";

const PAGE_PATH = "/e2e/script-embed";
const PAGE_URL = `http://localhost:3100${PAGE_PATH}?manual`;
const STORAGE_KEY = "ff_reviewer_filter";
const FILTER_FILE = "reviewer-filter.iife.js";

const OPEN_FILTER = /^Choose whose feedback to show/;

function item(
  position: number,
  name: string,
  extra: Partial<FeedbackItem> = {},
): FeedbackItem {
  return {
    id: `e2e-${position}`,
    status: "new",
    comment: `Note ${position}`,
    pageUrl: PAGE_URL,
    clickX: 10,
    clickY: 10,
    selector: "h1",
    screenshotUrl: null,
    reviewer: { id: `e2e-${name}`, name },
    createdAt: new Date(Date.UTC(2026, 0, position)).toISOString(),
    metadata: null,
    own: false,
    ...extra,
  };
}

const FEEDBACK = [
  item(1, "Alex"),
  item(2, "Sam"),
  item(3, "Alex"),
  item(4, "Sam", {
    selector: null,
    clickX: null,
    clickY: null,
    comment: "",
    narratedRecording: { durationMs: 42_000 },
  }),
];

async function start(
  page: Page,
  options: { reviewerFilter?: boolean } = { reviewerFilter: true },
  search = "",
) {
  await page.goto(`${PAGE_PATH}?manual${search}`);
  await page.waitForFunction(() => window.FasterFixes);
  await page.evaluate(
    ([projectId, apiOrigin, extra]) => {
      window.FasterFixes?.init({ projectId, apiOrigin, ...extra });
    },
    [WIDGET_PROJECT_ID, WIDGET_API_ORIGIN, options] as const,
  );
  await expect(page.locator(".pin").first()).toBeVisible();
}

const expand = (page: Page) =>
  page.getByRole("button", { name: "Start feedback" }).click();
const filterControl = (page: Page) =>
  page.getByRole("button", { name: OPEN_FILTER });
const filterPanel = (page: Page) =>
  page.getByRole("region", { name: "Show feedback from" });
const pinNumbers = (page: Page) => page.locator(".pin:visible .pin-number");

test.describe("Reviewer filter", () => {
  test.beforeEach(async ({ page }) => {
    await seedReviewerToken(page);
  });

  for (const [failure, answer] of [
    ["cannot load", (route: Route) => route.abort("failed")],
    ["never answers", () => {}],
  ] as const) {
    test(`leaves the Widget working when its file ${failure}`, async ({
      page,
    }) => {
      await stubWidgetApi(page, { feedback: FEEDBACK });
      await page.route(`**/${FILTER_FILE}`, answer);
      await start(page);
      await expand(page);
      await expect(filterControl(page)).toHaveCount(0);
      await expect(pinNumbers(page)).toHaveText(["#1", "#2", "#3"]);
    });
  }

  test("is absent, and its file never requested, unless the site turns it on", async ({
    page,
  }) => {
    const requested: string[] = [];
    page.on("request", (request) => requested.push(request.url()));
    await stubWidgetApi(page, { feedback: FEEDBACK });
    await page.addInitScript(
      ([key]) => window.localStorage.setItem(key, '["e2e-Sam"]'),
      [STORAGE_KEY] as const,
    );
    await start(page, {});
    await expand(page);

    await expect(filterControl(page)).toHaveCount(0);
    await expect(pinNumbers(page)).toHaveText(["#1", "#2", "#3"]);
    await page.getByRole("button", { name: "Show feedback list" }).click();
    await expect(page.locator(".list-item-page").first()).toHaveText(
      `${PAGE_PATH}?manual`,
    );
    expect(requested.filter((url) => url.includes(FILTER_FILE))).toEqual([]);
  });

  test("is not offered with a single Reviewer", async ({ page }) => {
    await stubWidgetApi(page, { feedback: [item(1, "Alex")] });
    await start(page);
    await expand(page);
    await expect(filterControl(page)).toBeHidden();
  });

  test("filters pins and list, keeps the numbers, and is remembered", async ({
    page,
  }) => {
    await stubWidgetApi(page, { feedback: FEEDBACK });
    await start(page);
    await expand(page);
    await filterControl(page).click();
    await filterPanel(page).getByLabel(/^Sam/).check();
    await expect(pinNumbers(page)).toHaveText(["#2"]);

    // The list takes the panel's place, and holds the narrated Recording too.
    await page.getByRole("button", { name: "Show feedback list" }).click();
    await expect(filterPanel(page)).toBeHidden();
    await expect(page.locator(".list-item:visible")).toHaveCount(2);
    await expect(page.locator(".list-item:visible").last()).toContainText(
      "Recording",
    );

    await start(page);
    await expect(pinNumbers(page)).toHaveText(["#2"]);

    await expand(page);
    await page.getByRole("button", { name: "Show feedback list" }).click();
    await page.getByRole("button", { name: "Everyone" }).click();
    await expect(pinNumbers(page)).toHaveText(["#1", "#2", "#3"]);
    // The button hid itself: the keyboard stays in the list.
    await expect(
      page.getByRole("button", { name: "Show resolved" }),
    ).toBeFocused();
  });

  test("colors the tags by Reviewer only while it is in use", async ({
    page,
  }) => {
    await stubWidgetApi(page, { feedback: FEEDBACK });
    await start(page);
    await expand(page);
    const tag = (number: string) =>
      page
        .locator(".pin-label", { hasText: number })
        .evaluate((label) => getComputedStyle(label).backgroundColor);
    const plain = await tag("#1");
    expect(await tag("#2")).toBe(plain);

    await filterControl(page).click();
    expect(await tag("#1")).toBe(await tag("#3"));
    expect(await tag("#2")).not.toBe(await tag("#1"));

    await page.getByRole("button", { name: "Close reviewer filter" }).click();
    expect(await tag("#1")).toBe(plain);
  });

  test("never hides the Feedback just sent", async ({ page }) => {
    await stubWidgetApi(page, { config: ENABLED_CONFIG, feedback: FEEDBACK });
    await start(page);
    await expand(page);
    await filterControl(page).click();
    await filterPanel(page).getByLabel(/^Sam/).check();
    await page.getByRole("button", { name: "Exit feedback mode" }).click();

    await createFeedback(page, "Written while filtered");
    await expect(
      page.getByRole("button", { name: "Feedback: Written while filtered" }),
    ).toBeVisible();
    await expect(pinNumbers(page)).toHaveCount(2);
  });

  test("shows the Feedback a link names, whoever wrote it", async ({
    page,
  }) => {
    await stubWidgetApi(page, { feedback: FEEDBACK });
    await page.addInitScript(
      ([key]) => window.localStorage.setItem(key, '["e2e-Sam"]'),
      [STORAGE_KEY] as const,
    );
    await start(page, { reviewerFilter: true }, "&ff_feedback=e2e-1");
    await expect(page.locator("[data-ff-pin-popover]")).toContainText("Note 1");
  });
});
