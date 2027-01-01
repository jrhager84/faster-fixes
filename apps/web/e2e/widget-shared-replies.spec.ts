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

  test("shows the player of another Reviewer's voice, and Retry when it did not load", async ({
    page,
  }) => {
    await stubWidgetApi(page, {
      config: {
        ...ENABLED_CONFIG,
        conversationOffered: true,
        sharedReplies: true,
      },
      feedback: [
        { ...item(1, "Alex"), narratedRecording: { durationMs: 42_000 } },
      ],
    });
    let status = 500;
    await page.route("**/api/v1/feedback/*/audio", (route) => {
      const headers = {
        "access-control-allow-origin": "*",
        "access-control-allow-headers": "*",
      };
      if (route.request().method() === "OPTIONS") {
        return route.fulfill({ status: 204, headers });
      }
      return route.fulfill({
        status,
        headers,
        contentType: "audio/wav",
        body: silentWav(),
      });
    });
    await page.route("**/api/v1/feedback/*/replies", (route) =>
      route.request().method() === "GET"
        ? route.fulfill({
            headers: { "access-control-allow-origin": "*" },
            json: {
              replies: [],
              voice: true,
              transcript: "The title is too long.",
            },
          })
        : route.fallback(),
    );
    await start(page);
    await page.locator(".pin").first().click();
    const panel = page.locator('[part="conversation"]');
    await expect(panel.getByText("The title is too long.")).toBeVisible();
    await expect(panel.getByText("Transcribed automatically")).toBeVisible();
    await expect(
      panel.getByText("The voice could not be played."),
    ).toBeVisible();
    await expect(panel.locator("audio")).toBeHidden();

    status = 200;
    await panel.locator(".voice").getByRole("button").click();
    await expect(panel.locator("audio")).toBeVisible();
    await expect
      .poll(() =>
        panel.locator("audio").evaluate((a: HTMLAudioElement) => a.duration),
      )
      .toBeCloseTo(1);

    await page.keyboard.press("Escape");
    await expect(panel).toHaveCount(0);
  });
});

/** One second of silence, 8 kHz, 8-bit, mono. */
function silentWav() {
  const samples = Buffer.alloc(8_000, 128);
  const header = Buffer.alloc(44);
  header.write("RIFF", 0);
  header.writeUInt32LE(36 + samples.length, 4);
  header.write("WAVEfmt ", 8);
  header.writeUInt32LE(16, 16);
  header.writeUInt16LE(1, 20);
  header.writeUInt16LE(1, 22);
  header.writeUInt32LE(8_000, 24);
  header.writeUInt32LE(8_000, 28);
  header.writeUInt16LE(1, 32);
  header.writeUInt16LE(8, 34);
  header.write("data", 36);
  header.writeUInt32LE(samples.length, 40);
  return Buffer.concat([header, samples]);
}
