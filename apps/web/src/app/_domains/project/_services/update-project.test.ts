import { ForbiddenError, NotFoundError } from "@/server/errors/domain-errors";
import {
  afterEach,
  beforeEach,
  describe,
  expect,
  it,
  onTestFinished,
  vi,
} from "vitest";

import {
  buildReviewerLink,
  generateReviewerToken,
} from "../_helpers/reviewer-link";
import { updateProject } from "./update-project";

type FakeDb = NonNullable<Parameters<typeof updateProject>[1]>;

const ORGANIZATION_ID = "organization_1";
const PROJECT_ID = "project_1";

type StoredProject = {
  id: string;
  organizationId: string;
  publicId: string;
  name: string;
  domain: string;
  extraOrigins: string[];
  sharedReview: boolean;
  sharedRepliesSince?: Date | null;
  notifyReviewerOnReply: boolean;
  notifyReviewerOnResolved: boolean;
  createdAt: Date;
  updatedAt: Date;
  widgetConfig: { enabled: boolean } | null;
};

type UpdateArgs = {
  data: Partial<
    Omit<StoredProject, "widgetConfig" | "id" | "organizationId">
  > & {
    widgetConfig?: {
      upsert: { create: { enabled: boolean }; update: { enabled: boolean } };
    };
  };
};

/**
 * One stored Project, `null` for none, where `role` is the calling User's
 * Role in its Organization, `null` for no membership.
 */
function fakeDb({
  role = "owner",
  widgetConfig = { enabled: true },
  exists = true,
  extraOrigins = [],
}: {
  role?: "owner" | "admin" | "member" | null;
  widgetConfig?: { enabled: boolean } | null;
  exists?: boolean;
  extraOrigins?: string[];
} = {}) {
  const stored: StoredProject = {
    id: PROJECT_ID,
    organizationId: ORGANIZATION_ID,
    publicId: "proj_public",
    name: "Marketing site",
    domain: "acme.com",
    extraOrigins,
    sharedReview: true,
    notifyReviewerOnReply: true,
    notifyReviewerOnResolved: false,
    createdAt: new Date("2026-09-14T08:00:00.000Z"),
    updatedAt: new Date("2026-09-14T08:00:00.000Z"),
    widgetConfig,
  };
  const db = {
    project: {
      findUnique: vi.fn(async () => (exists ? { ...stored } : null)),
      update: vi.fn(async ({ data }: UpdateArgs) => {
        const { widgetConfig: widget, ...fields } = data;
        Object.assign(
          stored,
          Object.fromEntries(
            Object.entries(fields as Record<string, unknown>).filter(
              ([, value]) => value !== undefined,
            ),
          ),
          { updatedAt: new Date("2026-12-15T10:00:00.000Z") },
        );
        if (widget) stored.widgetConfig = { ...widget.upsert.update };
        return { ...stored };
      }),
    },
    member: {
      findFirst: vi.fn(
        async ({ where }: { where: { role: { in: string[] } } }) =>
          role !== null && where.role.in.includes(role)
            ? { id: "member_1" }
            : null,
      ),
    },
    reviewer: { update: vi.fn(), updateMany: vi.fn() },
  };
  return db as typeof db & FakeDb;
}

const member = { actor: { kind: "user", userId: "user_1" } } as const;
const apiToken = {
  actor: { kind: "api", apiTokenId: "token_1" } as const,
  projectIds: [PROJECT_ID],
};

beforeEach(() => {
  vi.stubEnv("BETTER_AUTH_SECRET", "test-auth-secret");
});

afterEach(() => {
  vi.unstubAllEnvs();
});

describe("updateProject from the dashboard", () => {
  it.each(["owner", "admin"] as const)(
    "lets an %s change the general settings",
    async (role) => {
      const db = fakeDb({ role });

      const project = await updateProject(
        {
          projectId: PROJECT_ID,
          name: "Shop",
          domain: "shop.acme.com",
          widgetEnabled: false,
          ...member,
        },
        db,
      );

      expect(project).toMatchObject({
        name: "Shop",
        domain: "shop.acme.com",
        widgetEnabled: false,
      });
    },
  );

  it.each([
    ["off", { sharedReplies: "off" as const }, null],
    ["on for new Replies", { sharedReplies: "new" as const }, expect.any(Date)],
    ["on for every Reply", { sharedReplies: "all" as const }, new Date(0)],
    ["off with Shared review", { sharedReview: false }, null],
    ["as they are with Shared review on", { sharedReview: true }, undefined],
  ])("leaves Shared replies %s", async (_case, change, since) => {
    const db = fakeDb();
    const update = vi.spyOn(db.project, "update");

    await updateProject({ projectId: PROJECT_ID, ...change, ...member }, db);

    expect(update.mock.calls[0]?.[0].data.sharedRepliesSince).toEqual(since);
  });

  it("keeps the start of Shared replies when it is turned on again", async () => {
    const db = fakeDb();
    const share = async (sharedReplies: "new" | "all") => {
      const update = vi.spyOn(db.project, "update").mockClear();
      await updateProject(
        { projectId: PROJECT_ID, sharedReplies, ...member },
        db,
      );
      return update.mock.calls[0]?.[0].data.sharedRepliesSince;
    };
    vi.useFakeTimers({ now: new Date("2026-12-20T00:00:00.000Z") });
    onTestFinished(() => void vi.useRealTimers());
    const start = await share("new");
    vi.setSystemTime(new Date("2026-12-21T00:00:00.000Z"));

    await expect(share("new")).resolves.toEqual(start);

    await share("all");
    await expect(share("new")).resolves.toEqual(new Date());
  });

  it.each([
    ["stored off", false, {}],
    ["turned off with it", true, { sharedReview: false }],
  ])(
    "refuses Shared replies with Shared review %s",
    async (_case, stored, change) => {
      const db = fakeDb();
      if (!stored) {
        await updateProject(
          { projectId: PROJECT_ID, sharedReview: false, ...member },
          db,
        );
      }
      const update = vi.spyOn(db.project, "update").mockClear();

      await expect(
        updateProject(
          { projectId: PROJECT_ID, sharedReplies: "all", ...change, ...member },
          db,
        ),
      ).rejects.toThrow("Turn Shared review on first.");
      expect(update).not.toHaveBeenCalled();
    },
  );

  it("turns Shared review off and leaves the other settings as they are", async () => {
    const db = fakeDb();

    const project = await updateProject(
      { projectId: PROJECT_ID, sharedReview: false, ...member },
      db,
    );

    expect(project).toMatchObject({
      name: "Marketing site",
      sharedReview: false,
      notifyReviewerOnReply: true,
      notifyReviewerOnResolved: false,
      widgetEnabled: true,
    });
  });

  it.each([
    ["Reply emails", { notifyReviewerOnReply: false }],
    ["resolution emails", { notifyReviewerOnResolved: true }],
  ])("changes %s alone", async (_setting, change) => {
    const db = fakeDb();

    await expect(
      updateProject({ projectId: PROJECT_ID, ...change, ...member }, db),
    ).resolves.toMatchObject(change);
  });

  it.each([["a member", "member"] as const, ["no membership", null] as const])(
    "refuses a User with %s and changes nothing",
    async (_case, role) => {
      const db = fakeDb({ role });

      await expect(
        updateProject(
          { projectId: PROJECT_ID, notifyReviewerOnReply: false, ...member },
          db,
        ),
      ).rejects.toThrow(
        new ForbiddenError(
          "Only owners and admins can change the Project settings.",
        ),
      );
      expect(db.project.update).not.toHaveBeenCalled();
    },
  );

  it.each(["owner", "admin"] as const)(
    "lets an %s replace the Extra origins, stored normalised",
    async (role) => {
      const db = fakeDb({ role });

      const project = await updateProject(
        {
          projectId: PROJECT_ID,
          extraOrigins: ["https://www.Staging-Agency.com/review"],
          ...member,
        },
        db,
      );

      expect(project.extraOrigins).toEqual(["staging-agency.com"]);
    },
  );

  it("reports an unknown Project as not found", async () => {
    const db = fakeDb({ exists: false });

    await expect(
      updateProject({ projectId: PROJECT_ID, name: "Shop", ...member }, db),
    ).rejects.toThrow(new NotFoundError("Project not found."));
  });
});

describe("updateProject with an API token", () => {
  it("changes a Project the token covers", async () => {
    const db = fakeDb({ role: null });

    await expect(
      updateProject({ projectId: PROJECT_ID, name: "Shop", ...apiToken }, db),
    ).resolves.toMatchObject({ name: "Shop" });
    expect(db.member.findFirst).not.toHaveBeenCalled();
  });

  it("reports a Project outside the token's coverage as not found", async () => {
    const db = fakeDb({ role: null });

    await expect(
      updateProject(
        {
          projectId: PROJECT_ID,
          name: "Shop",
          actor: apiToken.actor,
          projectIds: ["project_2"],
        },
        db,
      ),
    ).rejects.toThrow(new NotFoundError("Project not found."));
    expect(db.project.update).not.toHaveBeenCalled();
  });
});

describe("updateProject", () => {
  it("changes nothing on an empty patch, its update time included", async () => {
    const db = fakeDb();

    const project = await updateProject(
      { projectId: PROJECT_ID, ...apiToken },
      db,
    );

    expect(db.project.update).not.toHaveBeenCalled();
    expect(project.updatedAt).toEqual(new Date("2026-09-14T08:00:00.000Z"));
  });

  // Prisma moves `@updatedAt` only when a column of the Project itself is
  // written, never for a nested write alone.
  it("moves the update time when the Widget switch is the only change", async () => {
    const db = fakeDb();

    await updateProject(
      { projectId: PROJECT_ID, widgetEnabled: false, ...apiToken },
      db,
    );

    expect(db.project.update).toHaveBeenCalledWith(
      expect.objectContaining({
        data: expect.objectContaining({ updatedAt: expect.any(Date) }),
      }),
    );
  });

  it("turns the Widget off on a Project with no stored Widget setting", async () => {
    const db = fakeDb({ widgetConfig: null });

    await expect(
      updateProject(
        { projectId: PROJECT_ID, widgetEnabled: false, ...apiToken },
        db,
      ),
    ).resolves.toMatchObject({ widgetEnabled: false });
    expect(db.project.update).toHaveBeenCalledWith(
      expect.objectContaining({
        data: expect.objectContaining({
          widgetConfig: {
            upsert: {
              create: { enabled: false },
              update: { enabled: false },
            },
          },
        }),
      }),
    );
  });

  it("keeps every Reviewer token and Feedback link on a domain change, the Reviewer link following the new domain", async () => {
    const db = fakeDb();
    const { raw, encrypted } = generateReviewerToken();

    const project = await updateProject(
      { projectId: PROJECT_ID, domain: "shop.acme.com", ...apiToken },
      db,
    );

    expect(db.reviewer.update).not.toHaveBeenCalled();
    expect(db.reviewer.updateMany).not.toHaveBeenCalled();
    expect(
      buildReviewerLink({ domain: project.domain, tokenEncrypted: encrypted }),
    ).toBe(`https://shop.acme.com?ff_token=${raw}`);
  });
});
