import type { FeedbackItem } from "@fasterfixes/core";
import { describe, expect, it } from "vitest";

import { createReviewerFilter, listReviewers } from "./filter.js";

const KEY = "ff_reviewer_filter";

function feedback(
  id: string,
  reviewer: string,
  extra: Partial<FeedbackItem> = {},
): FeedbackItem {
  return {
    id,
    status: "new",
    comment: id,
    pageUrl: "https://example.com/",
    clickX: null,
    clickY: null,
    selector: null,
    screenshotUrl: null,
    reviewer: { id: reviewer, name: reviewer },
    createdAt: "2026-01-01T00:00:00.000Z",
    own: false,
    ...extra,
  };
}

const mine = feedback("2", "zoe", { own: true });
const items = [
  feedback("1", "sam"),
  mine,
  feedback("3", "alex"),
  feedback("4", "sam", { status: "resolved" }),
  feedback("5", "sam", { status: "closed" }),
];

function memoryStorage(stored?: string) {
  const values = new Map(stored === undefined ? [] : [[KEY, stored]]);
  return {
    values,
    getItem: (key: string) => values.get(key) ?? null,
    setItem: (key: string, value: string) => void values.set(key, value),
    removeItem: (key: string) => void values.delete(key),
  };
}

const ids = (list: readonly FeedbackItem[]) => list.map(({ id }) => id);

describe("listReviewers", () => {
  it("puts this browser's Reviewer first, then sorts by name", () => {
    expect(listReviewers(items).map(({ id }) => id)).toEqual([
      "zoe",
      "alex",
      "sam",
    ]);
  });

  it("counts neither resolved nor closed Feedback", () => {
    expect(listReviewers(items).at(-1)).toMatchObject({
      id: "sam",
      openCount: 1,
    });
  });

  it("keeps everyone's color when someone new writes", () => {
    const colors = (list: readonly FeedbackItem[]) =>
      new Map(listReviewers(list).map(({ id, color }) => [id, color]));
    const before = colors(items);
    const newcomer = feedback("6", "abe", {
      createdAt: "2026-02-01T00:00:00.000Z",
    });
    const after = colors([newcomer, ...items]);
    expect(new Set(after.values()).size).toBe(4);
    for (const [id, color] of before) expect(after.get(id)).toBe(color);
  });

  it("keeps two Reviewers of the same name apart", () => {
    const twins = ["a", "b"].map((id) =>
      feedback(id, id, { reviewer: { id, name: "Sam" } }),
    );
    expect(listReviewers(twins)).toHaveLength(2);
  });

  it("marks nobody as own when the server does not say", () => {
    const [reviewer] = listReviewers([
      feedback("1", "sam", { own: undefined }),
    ]);
    expect(reviewer?.own).toBe(false);
  });
});

describe("createReviewerFilter", () => {
  it("returns the very same list while nobody is chosen", () => {
    const filter = createReviewerFilter(() => memoryStorage());
    expect(filter.apply(items)).toBe(items);
  });

  it("shows the chosen Reviewers only, in the order given", () => {
    const filter = createReviewerFilter(() => memoryStorage());
    filter.select(new Set(["sam", "zoe"]));
    expect(ids(filter.apply(items))).toEqual(["1", "2", "4", "5"]);
  });

  it("remembers the choice, and forgets it once everyone is shown", () => {
    const storage = memoryStorage();
    createReviewerFilter(() => storage).select(new Set(["alex"]));
    const next = createReviewerFilter(() => storage);
    expect(ids(next.apply(items))).toEqual(["3"]);
    next.select(new Set());
    expect(storage.values.size).toBe(0);
  });

  it("shows everyone when the chosen Reviewer has no Feedback left", () => {
    const filter = createReviewerFilter(() => memoryStorage('["gone"]'));
    expect(filter.apply(items)).toBe(items);
    expect(filter.selection.size).toBe(0);
  });

  it.each(["{", "null", '"sam"', "[1,null]"])(
    "shows everyone when %j is stored",
    (stored) => {
      const filter = createReviewerFilter(() => memoryStorage(stored));
      expect(filter.apply(items)).toBe(items);
    },
  );

  it("keeps the choice for the page when storage is blocked", () => {
    const filter = createReviewerFilter(() => {
      throw new Error("blocked");
    });
    filter.select(new Set(["alex"]));
    expect(ids(filter.apply(items))).toEqual(["3"]);
  });
});

describe("choosing everyone one by one", () => {
  it("is everyone, so a newcomer is shown", () => {
    const storage = memoryStorage('["zoe","alex","sam"]');
    const filter = createReviewerFilter(() => storage);
    expect(filter.apply(items)).toBe(items);
    expect(storage.values.size).toBe(0);
  });

  it("keeps the choice while its Reviewer is alone", () => {
    const filter = createReviewerFilter(() => memoryStorage('["zoe"]'));
    filter.apply([mine]);
    expect(filter.selection.size).toBe(0);
    expect(ids(filter.apply(items))).toEqual(["2"]);
  });
});

describe("reveal", () => {
  it("adds to the stored choice before any Feedback has loaded", () => {
    const filter = createReviewerFilter(() => memoryStorage('["sam"]'));
    expect(filter.reveal(mine)).toBe(true);
    filter.apply([mine]);
    filter.apply(items);
    expect([...filter.selection]).toEqual(["zoe", "sam"]);
  });

  it("keeps a stale choice that the new Feedback does not concern", () => {
    const storage = memoryStorage('["gone"]');
    const filter = createReviewerFilter(() => storage);
    filter.apply(items);
    filter.reveal(mine);
    expect(storage.values.size).toBe(1);
  });

  it("adds a hidden Reviewer to the selection", () => {
    const filter = createReviewerFilter(() => memoryStorage('["sam"]'));
    filter.apply(items);
    expect(filter.reveal(mine)).toBe(true);
    filter.apply(items);
    expect([...filter.selection]).toEqual(["zoe", "sam"]);
  });

  it("changes nothing for a Reviewer already shown", () => {
    const filter = createReviewerFilter(() => memoryStorage('["zoe"]'));
    filter.apply(items);
    expect(filter.reveal(mine)).toBe(false);
  });

  it("drops a stale choice that the new Feedback would bring back", () => {
    const filter = createReviewerFilter(() => memoryStorage('["zoe"]'));
    const others = items.filter((item) => item !== mine);
    filter.apply(others);
    expect(filter.reveal(mine)).toBe(false);
    expect(filter.apply([...others, mine])).toHaveLength(items.length);
  });
});
