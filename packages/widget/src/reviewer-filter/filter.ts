import type { FeedbackItem } from "@fasterfixes/core";

// Kept by the browser for the site. The server never reads it: whose Feedback
// a Reviewer may read at all is Shared review's answer.
const STORAGE_KEY = "ff_reviewer_filter";

type FilterStorage = Pick<Storage, "getItem" | "setItem" | "removeItem">;
// A getter, because reading `window.localStorage` itself throws when storage is blocked.
type StorageGetter = () => FilterStorage;

// White text reads on each of them (4.5:1 or more), and none is a Status color:
// a pin's dot keeps saying the Status while its tag says the Reviewer.
const REVIEWER_COLORS = [
  "#7c3aed",
  "#0f766e",
  "#be185d",
  "#1d4ed8",
  "#92400e",
  "#4d7c0f",
  "#475569",
] as const;

/** Reviewer ids. Empty means everyone. */
export type ReviewerSelection = ReadonlySet<string>;

export type FilterReviewer = {
  id: string;
  name: string;
  /** The Reviewer of this browser. */
  own: boolean;
  /** Their Feedback neither resolved nor closed. */
  openCount: number;
  /** Given in order of first Feedback, so a newcomer changes nobody's. */
  color: string;
};

export type ReviewerFilter = {
  /** Everyone with Feedback in the items last applied. */
  readonly reviewers: readonly FilterReviewer[];
  /** The chosen Reviewers among them. */
  readonly selection: ReviewerSelection;
  /** Takes the Project's Feedback and returns what the selection shows. */
  apply: (items: readonly FeedbackItem[]) => readonly FeedbackItem[];
  select: (next: ReviewerSelection) => void;
  /** Adds the item's Reviewer to a selection that hides them. Returns whether it did. */
  reveal: (item: FeedbackItem) => boolean;
};

/** This browser's Reviewer first, then by name. */
export function listReviewers(
  items: readonly FeedbackItem[],
): FilterReviewer[] {
  const oldestFirst = [...items].sort((a, b) =>
    a.createdAt.localeCompare(b.createdAt),
  );
  const reviewers = new Map<string, FilterReviewer>();
  for (const { reviewer, own, status } of oldestFirst) {
    const entry = reviewers.get(reviewer.id) ?? {
      id: reviewer.id,
      name: reviewer.name,
      own: false,
      openCount: 0,
      color:
        REVIEWER_COLORS[reviewers.size % REVIEWER_COLORS.length] ??
        REVIEWER_COLORS[0],
    };
    entry.own ||= own === true;
    if (status !== "resolved" && status !== "closed") entry.openCount++;
    reviewers.set(reviewer.id, entry);
  }
  return [...reviewers.values()].sort(
    (a, b) => Number(b.own) - Number(a.own) || a.name.localeCompare(b.name),
  );
}

function readStored(storage: StorageGetter): ReviewerSelection {
  try {
    const ids: unknown = JSON.parse(storage().getItem(STORAGE_KEY) ?? "[]");
    return new Set(
      Array.isArray(ids) ? ids.filter((id) => typeof id === "string") : [],
    );
  } catch {
    return new Set();
  }
}

function writeStored(storage: StorageGetter, selection: ReviewerSelection) {
  try {
    if (selection.size === 0) storage().removeItem(STORAGE_KEY);
    else storage().setItem(STORAGE_KEY, JSON.stringify([...selection]));
  } catch {
    // Storage can be disabled; the choice then lasts until the page reloads.
  }
}

/** Whose Feedback this browser shows. Holds no Feedback and touches no DOM. */
export function createReviewerFilter(storage: StorageGetter): ReviewerFilter {
  // What was chosen, which may name a Reviewer with no Feedback left.
  let chosen = readStored(storage);
  // What applies to the Feedback on screen; until there is some, the same.
  let selection = chosen;
  let reviewers: readonly FilterReviewer[] = [];

  function select(next: ReviewerSelection) {
    chosen = next;
    writeStored(storage, next);
  }

  return {
    get reviewers() {
      return reviewers;
    },
    get selection() {
      return selection;
    },
    apply(items) {
      reviewers = listReviewers(items);
      // Only who is listed counts, so a stale choice never empties the page.
      selection = new Set(
        reviewers.filter(({ id }) => chosen.has(id)).map(({ id }) => id),
      );
      // Everyone, one by one, is everyone: a newcomer must not start out hidden.
      if (selection.size === reviewers.length) {
        selection = new Set();
        // Someone alone proves nothing: the others may not have loaded yet.
        if (reviewers.length > 1) select(selection);
      }
      if (selection.size === 0) return items;
      return items.filter(({ reviewer }) => selection.has(reviewer.id));
    },
    select,
    reveal({ reviewer }) {
      if (selection.size > 0 && !selection.has(reviewer.id)) {
        select(new Set([...selection, reviewer.id]));
        return true;
      }
      // Everyone is on screen: a stale choice must not take effect with this item.
      if (selection.size === 0 && chosen.has(reviewer.id)) select(new Set());
      return false;
    },
  };
}
