/** Styles of the Reviewer filter, added to the Widget's shadow root with it. */
export const REVIEWER_FILTER_CSS = `
  .toolbar[data-controls="5"][data-state="expanded"] {
    height: 184px;
  }

  /* The Reviewer filter hides someone's Feedback. */
  .toolbar[data-filtered]::after {
    content: "";
    position: absolute;
    top: 0;
    right: 0;
    width: 10px;
    height: 10px;
    border-radius: 50%;
    background-color: #fbbf24;
    pointer-events: none;
  }

  .pins[data-by-reviewer] .pin-label {
    border-color: #fff;
    background-color: var(--ff-reviewer-color);
    color: #fff;
  }

  .pins[data-by-reviewer] .pin-number {
    color: inherit;
  }

  .list-summary {
    display: flex;
    flex: none;
    align-items: center;
    justify-content: space-between;
    padding: 6px 14px;
    border-bottom: 1px solid #3f3f46;
    font-size: 11px;
  }

  .list-summary span {
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }

  .reviewers {
    width: 260px;
  }

  .reviewers input {
    flex: none;
    width: 16px;
    height: 16px;
    margin: 0;
    accent-color: var(--ff-accent);
  }

  .reviewer-count {
    min-width: 22px;
    padding: 2px 6px;
    border: 1px solid #fff;
    border-radius: 999px;
    color: #fff;
    font-size: 11px;
    font-weight: 600;
    text-align: center;
  }

  .reviewer-shortcuts {
    display: flex;
    flex: none;
    gap: 6px;
    padding: 10px 14px;
    border-bottom: 1px solid #3f3f46;
  }

  .reviewer-shortcut {
    all: initial;
    padding: 4px 10px;
    border: 1px solid #52525b;
    border-radius: 999px;
    color: var(--ff-foreground);
    font: 12px/1.4 var(--ff-font-family);
    cursor: pointer;
  }

  .reviewer-shortcut[aria-pressed="true"] {
    background-color: var(--ff-foreground);
    color: var(--ff-background);
  }

  .reviewer-shortcut:focus-visible,
  .reviewers input:focus-visible {
    outline: 2px solid var(--ff-accent);
    outline-offset: 2px;
  }
`;
