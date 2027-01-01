import type { FeedbackItem } from "@fasterfixes/core";
import { expect, test } from "@playwright/test";
import type { Page } from "@playwright/test";

import { seedReviewerToken } from "./reviewer-token";
import {
  ENABLED_CONFIG,
  stubWidgetApi,
  WIDGET_API_ORIGIN,
  WIDGET_PROJECT_ID,
} from "./widget-api-stub";

const PAGE_PATH = "/e2e/script-embed";
const PAGE_URL = `http://localhost:3100${PAGE_PATH}?manual`;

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

async function start(page: Page) {
  await page.goto(`${PAGE_PATH}?manual`);
  await page.waitForFunction(() => window.FasterFixes);
  await page.evaluate(
    ([projectId, apiOrigin]) => {
      window.FasterFixes?.init({ projectId, apiOrigin });
    },
    [WIDGET_PROJECT_ID, WIDGET_API_ORIGIN] as const,
  );
  await expect(page.locator(".pin").first()).toBeVisible();
}

test.describe("Shared replies", () => {
  test.beforeEach(async ({ page }) => {
    await seedReviewerToken(page);
  });

  test("opens another Reviewer's conversation only where Replies are shared", async ({
    page,
  }) => {
    const config = { ...ENABLED_CONFIG, conversationOffered: true };
    const api = await stubWidgetApi(page, {
      config,
      feedback: [item(1, "Alex")],
    });
    const panel = page.locator('[part="conversation"]');
    await start(page);
    await page.locator(".pin").first().click();
    await expect(page.locator("[data-ff-pin-popover]")).toBeVisible();
    await expect(panel).toHaveCount(0);

    api.answerConfig({ ...config, sharedReplies: true });
    await start(page);
    await page.locator(".pin").first().click();
    await expect(panel.getByRole("heading", { name: "Alex" })).toBeVisible();
    await expect(panel.getByRole("button", { name: "Edit" })).toBeHidden();
    await panel.getByRole("textbox").fill("Agreed");
    await panel.getByRole("button", { name: "Send reply" }).click();
    await expect(panel.getByText("Agreed")).toBeVisible();
    expect(api.postedReplies()).toEqual([{ body: "Agreed" }]);
  });
});
