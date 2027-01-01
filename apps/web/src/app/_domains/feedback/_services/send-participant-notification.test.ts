import {
  buildStopLink,
  fingerprintReviewerEmail,
} from "@/app/_domains/project";
import type { MailOptions } from "@/lib/mailer/types";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import {
  sendParticipantNotification,
  type SendParticipantNotificationDeps,
} from "./send-participant-notification";

type FakeDb = NonNullable<SendParticipantNotificationDeps["db"]>;

const SINCE = new Date("2026-12-01T00:00:00.000Z");
const AFTER = new Date("2026-12-15T12:00:00.000Z");
const BEFORE = new Date("2026-11-15T12:00:00.000Z");

function person(id: string, overrides: Record<string, unknown> = {}) {
  return {
    id,
    videoId: null,
    createdVia: "member",
    tokenEncrypted: "encrypted",
    isActive: true,
    email: `${id}@example.com`,
    emailConfirmedAt: null,
    stoppedEmailFingerprints: [] as string[],
    ...overrides,
  };
}

function reply(id: string, overrides: Record<string, unknown> = {}) {
  return {
    id,
    visibility: "reviewer",
    body: `Body of ${id}.`,
    createdAt: AFTER,
    authorKind: "user",
    authorName: "Paul Martin",
    authorReviewerId: null as string | null,
    authorUser: { name: "Paul Martin", email: "paul@example.com" },
    authorReviewer: null as { name: string } | null,
    attachments: [],
    ...overrides,
  };
}

const byReviewer = (id: string, overrides: Record<string, unknown> = {}) =>
  reply(`by_${id}`, {
    authorKind: "reviewer",
    authorReviewerId: id,
    authorUser: null,
    authorReviewer: { name: id },
    ...overrides,
  });

/** A conversation under Marie's Feedback, with its pending Replies. */
function fakeWorld({
  replies = [reply("team_1")],
  participants = [person("sam")],
  feedback = {},
  project = {},
  ceiling = Infinity,
  refused = [] as string[],
}: {
  replies?: ReturnType<typeof reply>[];
  participants?: ReturnType<typeof person>[];
  feedback?: Record<string, unknown>;
  project?: Record<string, unknown>;
  /** How many emails may still leave. */
  ceiling?: number;
  /** The addresses the mailer refuses. */
  refused?: string[];
} = {}) {
  let pending = replies.map(({ id }) => id);
  const db = {
    comment: {
      updateManyAndReturn: vi.fn(async () => {
        const claimed = pending.map((id) => ({ id }));
        pending = [];
        return claimed;
      }),
      updateMany: vi.fn(
        async ({ where }: { where: { id: { in: string[] } } }) => {
          pending = where.id.in;
        },
      ),
      findMany: vi.fn(async ({ where }: { where: { id: { in: string[] } } }) =>
        replies.filter(({ id }) => where.id.in.includes(id)),
      ),
    },
    reviewer: { findMany: vi.fn(async () => participants) },
    feedback: {
      findUnique: vi.fn(async () => ({
        createdAt: AFTER,
        origin: "widget",
        videoId: null,
        description: "The button is hidden.",
        pageUrl: "https://acme.com/pricing",
        recordingDurationMs: null,
        transcript: null,
        reviewer: { id: "marie", name: "Marie" },
        ...feedback,
        project: {
          id: "project_1",
          name: "Marketing site",
          domain: "acme.com",
          extraOrigins: [],
          sharedReview: true,
          sharedRepliesSince: SINCE,
          notifyReviewerOnReply: true,
          organizationId: "org_1",
          organization: { name: "Acme" },
          ...project,
        },
      })),
    },
  };
  const sent: MailOptions[] = [];
  const announceCeilingReached = vi.fn(async () => undefined);
  const recordUnit = vi.fn(async () => undefined);
  const close = () =>
    sendParticipantNotification(
      { feedbackId: "feedback_1" },
      {
        db: db as unknown as FakeDb,
        mail: {
          emails: {
            send: async (options) => {
              if (refused.includes(String(options.to))) {
                throw new Error("refused");
              }
              sent.push(options);
              return { success: true, message: "sent" };
            },
          },
        },
        readEmailCeiling: async () => ({ allowed: sent.length < ceiling }),
        recordUnit,
        announceCeilingReached,
      },
    );
  return {
    db,
    sent,
    close,
    announceCeilingReached,
    recordUnit,
    pending: () => pending,
  };
}

describe("sendParticipantNotification", () => {
  beforeEach(() => {
    vi.stubEnv("BETTER_AUTH_SECRET", "test-auth-secret");
    vi.stubEnv("INSTANCE_NAME", "");
  });
  afterEach(() => vi.unstubAllEnvs());

  it("emails another Reviewer of the conversation, with a link to the page", async () => {
    const world = fakeWorld();

    await expect(world.close()).resolves.toEqual({
      sent: true,
      delivered: 1,
      failed: 0,
    });

    const [email] = world.sent;
    expect(email?.to).toBe("sam@example.com");
    expect(email?.subject).toBe(
      "Acme replied to Marie's feedback on Marketing site",
    );
    expect(email?.body).toContain(
      "https://acme.com/pricing?ff_feedback=feedback_1",
    );
    // The Feedback page would make the reader its own Reviewer.
    expect(email?.body).not.toContain("/feedback/feedback_1/");
    expect(email?.headers?.["List-Unsubscribe"]).toBe(
      `<${buildStopLink("sam").url}>`,
    );
  });

  it("looks for everyone who replied but the Feedback's own Reviewer", async () => {
    const world = fakeWorld();

    await world.close();

    expect(world.db.reviewer.findMany).toHaveBeenCalledWith(
      expect.objectContaining({
        where: {
          projectId: "project_1",
          id: { not: "marie" },
          comments: {
            some: { feedbackId: "feedback_1", visibility: "reviewer" },
          },
        },
      }),
    );
  });

  it("sends nobody their own Reply", async () => {
    const world = fakeWorld({
      replies: [byReviewer("sam"), byReviewer("alex")],
      participants: [person("sam"), person("alex"), person("lee")],
    });

    await world.close();

    expect(world.sent.map(({ to, subject }) => [to, subject])).toEqual([
      ["sam@example.com", "alex replied to Marie's feedback on Marketing site"],
      ["alex@example.com", "sam replied to Marie's feedback on Marketing site"],
      [
        "lee@example.com",
        "sam and alex replied to Marie's feedback on Marketing site",
      ],
    ]);
  });

  it.each([
    [
      "a visitor nobody invited",
      { createdVia: "open_origin", tokenEncrypted: null },
    ],
    ["a Reviewer of a Video", { videoId: "video_1" }],
    ["a deactivated Reviewer", { isActive: false }],
    ["a Reviewer with no address", { email: null }],
  ])("skips %s", async (_case, overrides) => {
    const world = fakeWorld({ participants: [person("sam", overrides)] });

    await expect(world.close()).resolves.toEqual({
      sent: false,
      delivered: 0,
      failed: 0,
    });
  });

  it("sends a Member who reviews too nothing of what they wrote in the dashboard", async () => {
    const world = fakeWorld({
      participants: [person("paul"), person("sam")],
    });

    await world.close();

    expect(world.sent.map(({ to }) => to)).toEqual(["sam@example.com"]);
  });

  it("skips a Reviewer who stopped the emails", async () => {
    const world = fakeWorld({
      participants: [
        person("sam", {
          stoppedEmailFingerprints: [
            fingerprintReviewerEmail("sam@example.com"),
          ],
        }),
      ],
    });

    await world.close();

    expect(world.sent).toEqual([]);
  });

  it.each([
    ["Shared replies off", { project: { sharedRepliesSince: null } }],
    ["Shared review off", { project: { sharedReview: false } }],
    ["Reply emails off", { project: { notifyReviewerOnReply: false } }],
    [
      "a page off the site",
      { feedback: { pageUrl: "https://evil.test/acme.com" } },
    ],
    [
      "a page on the reader's computer",
      { feedback: { pageUrl: "http://localhost:3000/admin" } },
    ],
    [
      "a Reply from before they are shared",
      { replies: [reply("old", { createdAt: BEFORE })] },
    ],
  ])("sends nothing with %s", async (_case, world) => {
    const { close, sent } = fakeWorld(world);

    await expect(close()).resolves.toMatchObject({ sent: false });
    expect(sent).toEqual([]);
  });

  it.each([
    ["since", AFTER, true],
    ["before", BEFORE, false],
  ])(
    "reminds of a voice note recorded %s they are shared with its words: %s",
    async (_case, createdAt, quoted) => {
      const world = fakeWorld({
        feedback: {
          createdAt,
          description: "",
          recordingDurationMs: 16_000,
          transcript: { state: "ready", firstSentence: "The title is long." },
        },
      });

      await world.close();

      expect(world.sent).toHaveLength(1);
      expect(world.sent[0]?.body?.includes("The title is long.")).toBe(quoted);
    },
  );

  it("stops at the Email ceiling and announces it", async () => {
    const world = fakeWorld({
      participants: [person("sam"), person("alex")],
      ceiling: 1,
    });

    await expect(world.close()).resolves.toEqual({
      sent: true,
      delivered: 1,
      failed: 0,
    });
    expect(world.announceCeilingReached).toHaveBeenCalledOnce();
  });

  it("emails the others when one address is refused", async () => {
    const world = fakeWorld({
      participants: [person("sam"), person("alex")],
      refused: ["sam@example.com"],
    });

    await expect(world.close()).resolves.toEqual({
      sent: true,
      delivered: 1,
      failed: 1,
    });
    expect(world.pending()).toEqual([]);
  });

  it("keeps nothing for a retry once the Email ceiling is reached", async () => {
    const world = fakeWorld({
      participants: [person("sam"), person("alex")],
      refused: ["sam@example.com"],
      ceiling: 0,
    });

    await world.close();

    expect(world.pending()).toEqual([]);
  });

  it("gives the Replies back for a retry when no email left", async () => {
    const world = fakeWorld({ refused: ["sam@example.com"] });

    await expect(world.close()).rejects.toThrow("refused");
    expect(world.pending()).toEqual(["team_1"]);
  });

  it("gives the Replies back when the database fails before an email left", async () => {
    const world = fakeWorld();
    world.db.feedback.findUnique.mockRejectedValueOnce(new Error("down"));

    await expect(world.close()).rejects.toThrow("down");
    await world.close();

    expect(world.sent).toHaveLength(1);
  });

  it("sends nothing again when counting an email fails", async () => {
    const world = fakeWorld({ participants: [person("sam"), person("lea")] });
    world.recordUnit.mockRejectedValueOnce(new Error("down"));

    await world.close();
    await world.close();

    expect(world.sent).toHaveLength(2);
  });

  it("sends nothing twice", async () => {
    const world = fakeWorld();

    await world.close();

    await expect(world.close()).resolves.toEqual({
      sent: false,
      reason: "nothing_pending",
    });
    expect(world.sent).toHaveLength(1);
  });
});
