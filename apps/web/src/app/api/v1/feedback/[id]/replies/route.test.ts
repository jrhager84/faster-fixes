/**
 * Contract tests for `GET` and `POST /api/v1/feedback/:id/replies`, the
 * conversation of a Reviewer's own Feedback in the Widget. They assert on
 * responses and on what was stored, never on how the handler reaches them.
 */

import { beforeEach, describe, expect, it, vi } from "vitest";
import {
  attachmentRow,
  attachmentTable,
  browserHeldReviewerRow,
  blockRateLimit,
  commentRow,
  commentTable,
  FEEDBACK_ID,
  feedbackRow,
  inngestSendDouble,
  ORGANIZATION_ID,
  ORGANIZATION_NAME,
  OTHER_REVIEWER_ID,
  PROJECT_ID,
  projectRow,
  resetWidgetApiDoubles,
  REVIEWER_ID,
  REVIEWER_NAME,
  reviewerRow,
  signedAttachmentUrl,
  widgetApiPrisma,
  widgetRequest,
} from "../../_helpers/widget-api-test-doubles";

vi.mock("@workspace/db", async () => {
  const { widgetApiPrisma } =
    await import("../../_helpers/widget-api-test-doubles");
  return { prisma: widgetApiPrisma };
});

vi.mock("@/server/inngest", async () => {
  const { inngestSendDouble } =
    await import("../../_helpers/widget-api-test-doubles");
  return { inngest: { send: inngestSendDouble } };
});

vi.mock("@/server/storage/objects", async (importOriginal) => {
  const { storageObjectsDouble } =
    await import("../../_helpers/widget-api-test-doubles");
  return {
    ...(await importOriginal<object>()),
    getStorageObjectUrl: storageObjectsDouble.getStorageObjectUrl,
  };
});

const { GET, POST } = await import("./route");

const ROUTE_URL = `https://app.test/api/v1/feedback/${FEEDBACK_ID}/replies`;

const routeParams = { params: Promise.resolve({ id: FEEDBACK_ID }) };

type Row = Record<string, unknown>;

// The Feedback as the ownership check and the Reply service read it.
let stored: Row;

function storeFeedback(overrides: Row = {}) {
  stored = {
    ...feedbackRow(),
    status: "new",
    awaitingReplySince: null,
    reviewer: { id: REVIEWER_ID, name: REVIEWER_NAME },
    videoId: null,
    project: {
      organizationId: ORGANIZATION_ID,
      sharedReview: true,
      sharedRepliesSince: null,
    },
    ...overrides,
  };
  if (overrides.reviewerId) {
    stored.reviewer = { id: overrides.reviewerId, name: "Sam" };
  }
}

function readRequest(init: Parameters<typeof widgetRequest>[1] = {}) {
  return widgetRequest(ROUTE_URL, { method: "GET", ...init });
}

function postRequest(
  body: unknown,
  init: Parameters<typeof widgetRequest>[1] = {},
) {
  return widgetRequest(ROUTE_URL, {
    method: "POST",
    body: typeof body === "string" ? body : JSON.stringify(body),
    headers: { "content-type": "application/json" },
    ...init,
  });
}

async function readReplies() {
  const response = await GET(readRequest(), routeParams);
  return { status: response.status, json: (await response.json()) as Row };
}

beforeEach(() => {
  resetWidgetApiDoubles();
  storeFeedback();
  widgetApiPrisma.feedback.findFirst.mockImplementation(() =>
    Promise.resolve(stored),
  );
  widgetApiPrisma.feedback.findUnique.mockImplementation(() =>
    Promise.resolve(stored),
  );
  widgetApiPrisma.feedback.updateMany.mockImplementation(
    ({ where, data }: { where: Row; data: Row }) => {
      const matches = Object.entries(where).every(
        ([key, value]) => key === "id" || stored[key] === value,
      );
      if (matches) Object.assign(stored, data);
      return Promise.resolve({ count: matches ? 1 : 0 });
    },
  );
});

describe("GET /api/v1/feedback/:id/replies", () => {
  it("answers the Replies oldest first, each with its author", async () => {
    commentTable.push(
      commentRow({
        id: "comment_1",
        body: "Fixed on staging, can you check?",
        createdAt: new Date("2026-01-03T09:00:00.000Z"),
      }),
      commentRow({
        id: "comment_2",
        body: "Still broken on Safari.",
        createdAt: new Date("2026-01-03T10:00:00.000Z"),
        authorKind: "reviewer",
        authorName: REVIEWER_NAME,
        authorUser: null,
        authorReviewer: { name: REVIEWER_NAME },
      }),
    );

    const { status, json } = await readReplies();

    expect(status).toBe(200);
    expect(json).toEqual({
      replies: [
        {
          id: "comment_1",
          body: "Fixed on staging, can you check?",
          author: { kind: "team", name: "Alex Member" },
          createdAt: "2026-01-03T09:00:00.000Z",
        },
        {
          id: "comment_2",
          body: "Still broken on Safari.",
          author: { kind: "reviewer", name: REVIEWER_NAME },
          createdAt: "2026-01-03T10:00:00.000Z",
        },
      ],
    });
  });

  it("asks the database for the Replies oldest first", async () => {
    await readReplies();

    expect(widgetApiPrisma.comment.findMany).toHaveBeenCalledWith(
      expect.objectContaining({
        orderBy: [{ createdAt: "asc" }, { id: "asc" }],
      }),
    );
  });

  it("answers an empty list on a Feedback nobody answered", async () => {
    const { status, json } = await readReplies();

    expect(status).toBe(200);
    expect(json).toEqual({ replies: [] });
  });

  it("signs a Reply written through an API token with the Organization's name", async () => {
    commentTable.push(
      commentRow({
        authorKind: "api",
        authorName: "CI token",
        authorTokenId: "token_1",
        authorUser: null,
      }),
    );

    const { json } = await readReplies();

    expect(json.replies).toEqual([
      expect.objectContaining({
        author: { kind: "team", name: ORGANIZATION_NAME },
      }),
    ]);
    expect(JSON.stringify(json)).not.toContain("CI token");
  });

  it("names a Member who wrote through an MCP client, never the client", async () => {
    commentTable.push(commentRow({ authorClientName: "Claude Code" }));

    const { json } = await readReplies();

    expect(json.replies).toEqual([
      expect.objectContaining({
        author: { kind: "team", name: "Alex Member" },
      }),
    ]);
    expect(JSON.stringify(json)).not.toContain("Claude Code");
  });

  it("names a Member by their current name, else the kept copy", async () => {
    commentTable.push(
      commentRow({ id: "comment_1", authorUser: { name: "Alex Renamed" } }),
      commentRow({
        id: "comment_2",
        authorName: "Gone Member",
        authorUser: null,
      }),
    );

    const { json } = await readReplies();

    expect(json.replies).toEqual([
      expect.objectContaining({
        author: { kind: "team", name: "Alex Renamed" },
      }),
      expect.objectContaining({
        author: { kind: "team", name: "Gone Member" },
      }),
    ]);
  });

  it("signs the Attachments of a Reply, and leaves the field out when there is none", async () => {
    commentTable.push(
      commentRow({ id: "comment_1", body: "" }),
      commentRow({ id: "comment_2" }),
    );
    attachmentTable.set(
      "attachment_1",
      attachmentRow({ commentId: "comment_1" }),
    );

    const { json } = await readReplies();

    expect(json.replies).toEqual([
      {
        id: "comment_1",
        body: "",
        author: { kind: "team", name: "Alex Member" },
        createdAt: "2026-01-03T09:00:00.000Z",
        attachments: [
          {
            id: "attachment_1",
            filename: "brief.pdf",
            contentType: "application/pdf",
            size: 1200,
            url: signedAttachmentUrl("attachment_1"),
          },
        ],
      },
      expect.not.objectContaining({ attachments: expect.anything() }),
    ]);
  });

  it("never answers an Internal note nor its Attachments", async () => {
    commentTable.push(
      commentRow({
        id: "comment_internal",
        visibility: "internal",
        body: "Client is difficult",
      }),
    );
    attachmentTable.set(
      "attachment_internal",
      attachmentRow({
        id: "attachment_internal",
        commentId: "comment_internal",
      }),
    );

    const { json } = await readReplies();

    expect(json).toEqual({ replies: [] });
  });

  it("answers the Replies of a resolved Feedback", async () => {
    storeFeedback({ status: "resolved" });
    commentTable.push(commentRow());

    const { status, json } = await readReplies();

    expect(status).toBe(200);
    expect(json.replies).toHaveLength(1);
  });
});

describe("POST /api/v1/feedback/:id/replies", () => {
  async function post(body: unknown) {
    const response = await POST(postRequest(body), routeParams);
    return { status: response.status, json: (await response.json()) as Row };
  }

  it("posts a text and answers the Reply created", async () => {
    const { status, json } = await post({ body: "Still broken on Safari." });

    expect(status).toBe(201);
    expect(json).toEqual({
      id: "comment_1",
      body: "Still broken on Safari.",
      author: { kind: "reviewer", name: REVIEWER_NAME },
      createdAt: expect.any(String),
    });
    expect(commentTable).toEqual([
      expect.objectContaining({
        feedbackId: FEEDBACK_ID,
        visibility: "reviewer",
        authorKind: "reviewer",
        authorReviewerId: REVIEWER_ID,
      }),
    ]);
  });

  it("shows the posted Reply in the next read", async () => {
    await post({ body: "Still broken on Safari." });

    const { json } = await readReplies();

    expect(json.replies).toEqual([
      expect.objectContaining({ body: "Still broken on Safari." }),
    ]);
  });

  it("posts files alone and answers them signed", async () => {
    attachmentTable.set("attachment_1", attachmentRow());

    const { status, json } = await post({ attachments: ["attachment_1"] });

    expect(status).toBe(201);
    expect(json).toMatchObject({
      body: "",
      attachments: [
        { id: "attachment_1", url: signedAttachmentUrl("attachment_1") },
      ],
    });
    expect(attachmentTable.get("attachment_1")).toMatchObject({
      commentId: "comment_1",
    });
  });

  it("refuses a Reply with neither a text nor a file", async () => {
    const empty = await post({});
    const blank = await post({ body: "   ", attachments: [] });

    expect(empty.status).toBe(422);
    expect(blank.status).toBe(422);
    expect(commentTable).toEqual([]);
  });

  it("refuses a text over 10,000 characters", async () => {
    const atLimit = await post({ body: "a".repeat(10_000) });
    const over = await post({ body: "a".repeat(10_001) });

    expect(atLimit.status).toBe(201);
    expect(over.status).toBe(422);
    expect(commentTable).toHaveLength(1);
  });

  it("refuses a sixth Attachment", async () => {
    const ids = ["a1", "a2", "a3", "a4", "a5", "a6"];
    for (const id of ids) attachmentTable.set(id, attachmentRow({ id }));

    const { status } = await post({ body: "Files", attachments: ids });

    expect(status).toBe(422);
    expect(commentTable).toEqual([]);
  });

  it("refuses an Attachment another Reviewer uploaded", async () => {
    attachmentTable.set(
      "attachment_1",
      attachmentRow({ uploaderReviewerId: OTHER_REVIEWER_ID }),
    );

    const { status, json } = await post({ attachments: ["attachment_1"] });

    expect(status).toBe(400);
    expect(Object.keys(json)).toEqual(["error"]);
    expect(commentTable).toEqual([]);
    expect(attachmentTable.get("attachment_1")).toMatchObject({
      commentId: null,
    });
  });

  it("refuses an unreadable JSON body", async () => {
    const { status, json } = await post("{not json");

    expect(status).toBe(400);
    expect(json).toEqual({ error: "Invalid JSON body" });
  });

  it.each(["new", "resolved", "archived"])(
    "puts a %s Feedback in the Awaiting reply state and keeps its Status",
    async (status) => {
      storeFeedback({ status });

      const response = await POST(postRequest({ body: "Hello" }), routeParams);

      expect(response.status).toBe(201);
      expect(stored.awaitingReplySince).toEqual(expect.any(Date));
      expect(stored.status).toBe(status);
      expect(widgetApiPrisma.feedback.update).not.toHaveBeenCalled();
    },
  );

  it("announces the Reply, which publishes `comment.created` and emails the Members", async () => {
    await post({ body: "Hello" });

    expect(inngestSendDouble).toHaveBeenCalledWith(
      expect.objectContaining({
        data: expect.objectContaining({
          feedbackId: FEEDBACK_ID,
          commentId: "comment_1",
          authorKind: "reviewer",
        }),
      }),
    );
  });
});

describe.each([
  ["GET", (init?: Parameters<typeof widgetRequest>[1]) => readRequest(init)],
  [
    "POST",
    (init?: Parameters<typeof widgetRequest>[1]) =>
      postRequest({ body: "Hello" }, init),
  ],
] as const)("%s /api/v1/feedback/:id/replies access", (method, request) => {
  const handler = method === "GET" ? GET : POST;

  async function call(init?: Parameters<typeof widgetRequest>[1]) {
    const response = await handler(request(init), routeParams);
    return { status: response.status, json: (await response.json()) as Row };
  }

  it("refuses an unknown Project key", async () => {
    widgetApiPrisma.project.findFirst.mockResolvedValue(null);

    await expect(call({ apiKey: "proj_unknown" })).resolves.toEqual({
      status: 401,
      json: { error: "Unauthorized" },
    });
  });

  it("refuses a foreign origin", async () => {
    await expect(call({ origin: "https://evil.test" })).resolves.toEqual({
      status: 403,
      json: { error: "Origin not allowed" },
    });
  });

  it("refuses a missing Reviewer token", async () => {
    await expect(call({ reviewerToken: null })).resolves.toEqual({
      status: 403,
      json: { error: "Invalid reviewer token" },
    });
  });

  it("refuses a deactivated Reviewer", async () => {
    // The token lookup only matches an active Reviewer.
    widgetApiPrisma.reviewer.findFirst.mockResolvedValue(null);

    await expect(call()).resolves.toEqual({
      status: 403,
      json: { error: "Invalid reviewer token" },
    });
  });

  it("refuses past the counter", async () => {
    blockRateLimit();

    await expect(call()).resolves.toEqual({
      status: 429,
      json: { error: "Rate limit exceeded. Try again later." },
    });
  });

  it("counts on the Project's counter for its operation", async () => {
    await call();

    expect(widgetApiPrisma.$queryRaw).toHaveBeenCalledOnce();
    const query = widgetApiPrisma.$queryRaw.mock.calls[0]!;
    const counter = method === "GET" ? "read" : "submit";
    expect(query.slice(1)).toContain(`v1:${counter}:${PROJECT_ID}`);
  });

  it("refuses another Reviewer's Feedback with Shared review on", async () => {
    storeFeedback({ reviewerId: OTHER_REVIEWER_ID });

    await expect(call()).resolves.toEqual({
      status: 403,
      json: { error: "Feedback belongs to another reviewer" },
    });
    expect(commentTable).toEqual([]);
  });

  it("answers another Reviewer's Feedback as an unknown id with Shared review off", async () => {
    widgetApiPrisma.project.findFirst.mockResolvedValue(
      projectRow({ sharedReview: false }),
    );
    storeFeedback({ reviewerId: OTHER_REVIEWER_ID });

    await expect(call()).resolves.toEqual({
      status: 404,
      json: { error: "Feedback not found" },
    });
  });

  it.each([
    [true, 403],
    [false, 404],
  ])(
    "treats an imported Feedback as nobody's own, under the Reviewer's name too (Shared review %s)",
    async (sharedReview, status) => {
      widgetApiPrisma.project.findFirst.mockResolvedValue(
        projectRow({ sharedReview }),
      );
      storeFeedback({ origin: "import" });

      const response = await call();

      expect(response.status).toBe(status);
      expect(commentTable).toEqual([]);
    },
  );

  it("answers an unknown id", async () => {
    widgetApiPrisma.feedback.findFirst.mockResolvedValue(null);

    await expect(call()).resolves.toEqual({
      status: 404,
      json: { error: "Feedback not found" },
    });
  });
});

describe("another Reviewer's Feedback with Shared replies on", () => {
  function share({ sharedReview = true, ...feedback }: Row = {}) {
    const project = projectRow({
      sharedReview,
      sharedRepliesSince: new Date("2026-01-01T00:00:00.000Z"),
    });
    widgetApiPrisma.project.findFirst.mockResolvedValue(project);
    storeFeedback({
      reviewerId: OTHER_REVIEWER_ID,
      createdAt: new Date("2026-01-02T00:00:00.000Z"),
      joinedAudioId: "audio_1",
      project,
      ...feedback,
    });
  }

  async function post() {
    const response = await POST(postRequest({ body: "Agreed." }), routeParams);
    return { status: response.status, json: (await response.json()) as Row };
  }

  it("answers its Replies, telling the reader's own from the others'", async () => {
    share();
    commentTable.push(
      commentRow({ id: "comment_1" }),
      ...[OTHER_REVIEWER_ID, REVIEWER_ID].map((id) =>
        commentRow({
          id: `comment_${id}`,
          authorKind: "reviewer",
          authorReviewerId: id,
          authorUser: null,
          authorReviewer: { name: id },
        }),
      ),
    );

    const { status, json } = await readReplies();

    expect(status).toBe(200);
    expect(json.replies).toEqual([
      expect.not.objectContaining({ own: expect.anything() }),
      expect.objectContaining({ own: false }),
      expect.not.objectContaining({ own: expect.anything() }),
    ]);
  });

  it.each([
    ["another's Feedback", {}, ["own_before", "since"]],
    [
      "their own Feedback",
      { reviewerId: REVIEWER_ID },
      ["before", "own_before", "since"],
    ],
  ])(
    "reads in %s what they may of the Replies from before the sharing",
    async (_case, feedback, ids) => {
      share(feedback);
      const before = new Date("2025-12-31T00:00:00.000Z");
      commentTable.push(
        commentRow({ id: "before", createdAt: before }),
        commentRow({
          id: "own_before",
          createdAt: before,
          authorKind: "reviewer",
          authorReviewerId: REVIEWER_ID,
        }),
        commentRow({
          id: "since",
          createdAt: new Date("2026-01-01T00:00:00.000Z"),
        }),
      );

      const { json } = await readReplies();

      expect((json.replies as { id: string }[]).map(({ id }) => id)).toEqual(
        ids,
      );
    },
  );

  it("refuses a visitor of an Open origin, whom nobody invited", async () => {
    share();
    widgetApiPrisma.project.findFirst.mockResolvedValue(
      projectRow({
        sharedRepliesSince: new Date(0),
        openOrigins: [projectRow().domain],
      }),
    );
    widgetApiPrisma.reviewer.findFirst.mockResolvedValue(
      browserHeldReviewerRow(),
    );

    expect((await readReplies()).status).toBeGreaterThanOrEqual(401);
    expect((await post()).status).toBeGreaterThanOrEqual(401);
    expect(commentTable).toEqual([]);
  });

  it.each([
    ["with its voice", {}, true],
    ["with no voice stored", { joinedAudioId: null }, undefined],
    [
      "recorded before Replies were shared",
      { createdAt: new Date("2025-12-31T00:00:00.000Z") },
      undefined,
    ],
  ])("tells of a Feedback %s", async (_case, feedback, voice) => {
    share(feedback);

    expect((await readReplies()).json.voice).toBe(voice);
  });

  it("never answers an Internal note", async () => {
    share();
    commentTable.push(commentRow({ visibility: "internal" }));

    expect((await readReplies()).json.replies).toEqual([]);
  });

  it("posts a Reply under the name of the Reviewer who writes", async () => {
    share();

    const { status } = await post();

    expect(status).toBe(201);
    expect(commentTable).toEqual([
      expect.objectContaining({
        authorReviewerId: REVIEWER_ID,
        authorName: REVIEWER_NAME,
      }),
    ]);
  });

  it.each([
    ["ready", "The title is too long. Cut it."],
    ["pending", undefined],
  ])("answers what was said once the transcript is %s", async (state, text) => {
    share();
    widgetApiPrisma.feedbackTranscript.findUnique.mockResolvedValue({
      state,
      language: "en",
      sentences: [
        { text: "The title is too long.", startedAt: 0, endedAt: 1 },
        { text: "Cut it.", startedAt: 1, endedAt: 2 },
      ],
    });

    expect((await readReplies()).json.transcript).toBe(text);
  });

  it("never reads the transcript with Shared replies off", async () => {
    storeFeedback();

    await expect(readReplies()).resolves.toEqual({
      status: 200,
      json: { replies: [] },
    });
    expect(
      widgetApiPrisma.feedbackTranscript.findUnique,
    ).not.toHaveBeenCalled();
  });

  it("refuses a Reviewer of a Video", async () => {
    share();
    widgetApiPrisma.reviewer.findFirst.mockResolvedValue(
      reviewerRow({ videoId: "video_1" }),
    );

    await expect(readReplies()).resolves.toMatchObject({ status: 403 });
    await expect(post()).resolves.toMatchObject({ status: 403 });
  });

  it("keeps the conversation of a Video to its own Reviewer", async () => {
    share({ videoId: "video_1" });

    await expect(readReplies()).resolves.toMatchObject({ status: 403 });
    await expect(post()).resolves.toMatchObject({ status: 403 });
    expect(commentTable).toEqual([]);
  });

  it("hides it entirely once Shared review is off", async () => {
    share({ sharedReview: false });

    await expect(readReplies()).resolves.toMatchObject({ status: 404 });
    await expect(post()).resolves.toMatchObject({ status: 404 });
    expect(commentTable).toEqual([]);
  });
});
