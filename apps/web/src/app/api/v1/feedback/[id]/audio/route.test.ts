import { beforeEach, describe, expect, it, vi } from "vitest";

import {
  FEEDBACK_ID,
  feedbackRow,
  OTHER_REVIEWER_ID,
  REVIEWER_ID,
  projectRow,
  resetWidgetApiDoubles,
  reviewerRow,
  widgetApiPrisma,
  widgetRequest,
} from "../../_helpers/widget-api-test-doubles";

vi.mock("@workspace/db", async () => {
  const { widgetApiPrisma } =
    await import("../../_helpers/widget-api-test-doubles");
  return { prisma: widgetApiPrisma };
});

const { getStorageObject } = vi.hoisted(() => ({ getStorageObject: vi.fn() }));
vi.mock("@/server/storage/objects", () => ({ getStorageObject }));

const { GET } = await import("./route");

type Row = Record<string, unknown>;

function store({
  project = {},
  feedback = {},
}: { project?: Row; feedback?: Row } = {}) {
  const row = {
    ...feedbackRow({ reviewerId: OTHER_REVIEWER_ID }),
    videoId: null,
    createdAt: new Date("2026-01-02T00:00:00.000Z"),
    joinedAudio: { key: "voice" },
    joinedAudioContentType: "audio/webm",
    ...feedback,
  };
  widgetApiPrisma.project.findFirst.mockResolvedValue(
    projectRow({
      sharedRepliesSince: new Date("2026-01-01T00:00:00.000Z"),
      ...project,
    }),
  );
  widgetApiPrisma.feedback.findFirst.mockResolvedValue(row);
  widgetApiPrisma.feedback.findUnique.mockResolvedValue(row);
}

const read = () =>
  GET(
    widgetRequest(`https://app.test/api/v1/feedback/${FEEDBACK_ID}/audio`, {
      method: "GET",
    }),
    { params: Promise.resolve({ id: FEEDBACK_ID }) },
  );

describe("GET /api/v1/feedback/:id/audio", () => {
  beforeEach(() => {
    resetWidgetApiDoubles();
    getStorageObject.mockReset();
    getStorageObject.mockResolvedValue(Buffer.from("voice"));
  });

  it("answers the voice itself, which no cache keeps", async () => {
    store();

    const response = await read();

    expect(response.status).toBe(200);
    expect(response.headers.get("content-type")).toBe("audio/webm");
    expect(response.headers.get("cache-control")).toBe("private, no-store");
    await expect(response.text()).resolves.toBe("voice");
  });

  it.each([
    ["Shared replies off", { project: { sharedRepliesSince: null } }, 404],
    ["Shared review off", { project: { sharedReview: false } }, 404],
    ["a Feedback about a Video", { feedback: { videoId: "video_1" } }, 403],
    [
      "the Reviewer's own Feedback about a Video",
      { feedback: { reviewerId: REVIEWER_ID, videoId: "video_1" } },
      404,
    ],
    [
      "a voice recorded before Replies were shared",
      { feedback: { createdAt: new Date("2025-12-31T00:00:00.000Z") } },
      404,
    ],
    ["a voice not joined yet", { feedback: { joinedAudio: null } }, 404],
  ])("refuses %s", async (_case, rows, status) => {
    store(rows);

    expect((await read()).status).toBe(status);
    expect(getStorageObject).not.toHaveBeenCalled();
  });

  it("answers the Reviewer's own voice", async () => {
    store({ feedback: { reviewerId: REVIEWER_ID } });

    expect((await read()).status).toBe(200);
  });

  it.each([
    ["another's", OTHER_REVIEWER_ID],
    ["their own", REVIEWER_ID],
  ])("refuses a Reviewer of a Video %s Feedback", async (_case, reviewerId) => {
    store({ feedback: { reviewerId } });
    widgetApiPrisma.reviewer.findFirst.mockResolvedValue(
      reviewerRow({ videoId: "video_1" }),
    );

    expect((await read()).status).toBe(404);
    expect(getStorageObject).not.toHaveBeenCalled();
  });
});
