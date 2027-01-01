import type { ReviewerFilterInput, ReviewerFilterPanel } from "./contract.js";
import {
  createReviewerFilter,
  type FilterReviewer,
  type ReviewerSelection,
} from "./filter.js";
import { REVIEWER_FILTER_CSS } from "./panel-styles.js";

function createTextButton(
  document: Document,
  className: string,
  text: string,
  onClick: () => void,
) {
  const button = document.createElement("button");
  button.type = "button";
  button.className = className;
  button.textContent = text;
  button.addEventListener("click", onClick);
  return button;
}

/** Draws a `ReviewerFilter` beside the toolbar. */
export function createReviewerFilterPanel({
  document,
  container,
  labels,
  position,
  storage,
  onChange,
}: ReviewerFilterInput): ReviewerFilterPanel {
  const sheet = new CSSStyleSheet();
  sheet.replaceSync(REVIEWER_FILTER_CSS);
  container.adoptedStyleSheets = [...container.adoptedStyleSheets, sheet];

  const filter = createReviewerFilter(storage);

  function choose(next: ReviewerSelection) {
    filter.select(next);
    onChange();
  }
  const chooseEveryone = () => choose(new Set());
  const ownReviewer = () => filter.reviewers.find(({ own }) => own);

  const panel = document.createElement("div");
  panel.className = "list reviewers";
  panel.setAttribute("part", "reviewers");
  panel.setAttribute("role", "region");
  panel.setAttribute("aria-label", labels.reviewerFilterTitle);
  panel.dataset.from = position.includes("right") ? "right" : "left";
  panel.hidden = true;

  const header = document.createElement("div");
  header.className = "list-header";
  const title = document.createElement("span");
  title.className = "list-title";
  title.textContent = labels.reviewerFilterTitle;
  header.append(title);

  const everyone = createTextButton(
    document,
    "reviewer-shortcut",
    labels.reviewerFilterEveryone,
    chooseEveryone,
  );
  const onlyMe = createTextButton(
    document,
    "reviewer-shortcut",
    labels.reviewerFilterOnlyMe,
    () => {
      const own = ownReviewer();
      if (own) choose(new Set([own.id]));
    },
  );
  const shortcuts = document.createElement("div");
  shortcuts.className = "reviewer-shortcuts";
  shortcuts.append(everyone, onlyMe);

  const rows = document.createElement("ul");
  rows.className = "list-rows";
  panel.append(header, shortcuts, rows);

  const summary = document.createElement("div");
  summary.className = "list-summary";
  summary.hidden = true;
  const names = document.createElement("span");
  summary.append(
    names,
    createTextButton(
      document,
      "list-toggle",
      labels.reviewerFilterEveryone,
      chooseEveryone,
    ),
  );

  function createRow({ id, name, own, openCount, color }: FilterReviewer) {
    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.value = id;
    checkbox.checked = filter.selection.has(id);
    checkbox.addEventListener("change", () => {
      const next = new Set(filter.selection);
      if (checkbox.checked) next.add(id);
      else next.delete(id);
      choose(next);
    });
    const text = document.createElement("span");
    text.className = "list-item-text";
    text.textContent = own ? `${name} (${labels.reviewerFilterYou})` : name;
    const count = document.createElement("span");
    count.className = "reviewer-count";
    count.style.backgroundColor = color;
    count.textContent = String(openCount);
    const label = document.createElement("label");
    label.className = "list-item";
    label.append(checkbox, text, count);
    const row = document.createElement("li");
    row.append(label);
    return row;
  }

  function findCheckbox(id: string) {
    return Array.from(rows.querySelectorAll("input")).find(
      ({ value }) => value === id,
    );
  }

  function render() {
    const { reviewers, selection } = filter;
    const own = ownReviewer();
    everyone.setAttribute("aria-pressed", String(selection.size === 0));
    onlyMe.hidden = !own;
    onlyMe.setAttribute(
      "aria-pressed",
      String(
        own !== undefined && selection.size === 1 && selection.has(own.id),
      ),
    );

    // The rows are rebuilt: the focus stays on the Reviewer just ticked.
    const focused = (panel.getRootNode() as ShadowRoot | Document)
      .activeElement;
    const focusedId =
      focused instanceof HTMLInputElement && rows.contains(focused)
        ? focused.value
        : undefined;
    rows.replaceChildren(...reviewers.map(createRow));
    if (focusedId) findCheckbox(focusedId)?.focus();

    summary.hidden = selection.size === 0;
    names.textContent = reviewers
      .filter(({ id }) => selection.has(id))
      .map(({ name }) => name)
      .join(", ");
  }

  return {
    element: panel,
    summary,
    setOpen(open) {
      panel.hidden = !open;
    },
    get isOpen() {
      return !panel.hidden;
    },
    get offered() {
      return filter.reviewers.length > 1;
    },
    get names() {
      return names.textContent;
    },
    get colors() {
      return new Map(filter.reviewers.map(({ id, color }) => [id, color]));
    },
    apply(items) {
      const shown = filter.apply(items);
      render();
      return shown;
    },
    reveal: filter.reveal,
  };
}
