// What the Widget knows of the Reviewer filter's file. Types only, so importing
// them never pulls the filter into the script every visitor downloads.
import type { FeedbackItem, Labels, WidgetPosition } from "@fasterfixes/core";

export type ReviewerFilterInput = {
  document: Document;
  /** Receives the filter's own stylesheet. */
  container: ShadowRoot;
  labels: Labels;
  position: WidgetPosition;
  /** Keeps the choice. A getter, because reading the storage itself can throw. */
  storage: () => Pick<Storage, "getItem" | "setItem" | "removeItem">;
  /** Asks the Widget to show its Feedback again. */
  onChange: () => void;
};

export type ReviewerFilterPanel = {
  /** The panel, beside the toolbar in the list's place. */
  element: HTMLElement;
  /** The line under the list's header that names the chosen Reviewers. */
  summary: HTMLElement;
  setOpen: (open: boolean) => void;
  readonly isOpen: boolean;
  /** There is someone to choose between. */
  readonly offered: boolean;
  /** The chosen Reviewers' names, empty while everyone is shown. */
  readonly names: string;
  /** Each Reviewer's color, by id. */
  readonly colors: ReadonlyMap<string, string>;
  /** Redraws for the Project's Feedback and returns what to show. */
  apply: (items: readonly FeedbackItem[]) => readonly FeedbackItem[];
  /**
   * Adds the item's Reviewer to a selection that hides them, and returns
   * whether it did: the caller redraws.
   */
  reveal: (item: FeedbackItem) => boolean;
};

export type ReviewerFilterModule = {
  createReviewerFilterPanel: (
    input: ReviewerFilterInput,
  ) => ReviewerFilterPanel;
};

/**
 * Fetches the Reviewer filter's file once per page session. Never rejects: a
 * blocked or failed file resolves to `null`, and the Widget has no filter.
 */
export type LoadReviewerFilter = () => Promise<ReviewerFilterModule | null>;
