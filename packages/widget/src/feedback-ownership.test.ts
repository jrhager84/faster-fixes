import { describe, expect, it } from "vitest";
import { canChangeFeedback, opensPanel } from "./feedback-ownership.js";

describe("canChangeFeedback", () => {
  it("offers Edit and Delete on the Reviewer's own Feedback", () => {
    expect(canChangeFeedback({ own: true })).toBe(true);
  });

  it("offers neither on another Reviewer's Feedback", () => {
    expect(canChangeFeedback({ own: false })).toBe(false);
  });

  it("keeps both on an item from a server older than `own`", () => {
    expect(canChangeFeedback({})).toBe(true);
  });
});

const offered = { panelOffered: true, sharedReplies: false };
const shared = { panelOffered: true, sharedReplies: true };

describe("opensPanel", () => {
  it("opens the Reviewer's own Feedback in the panel when it is offered", () => {
    expect(opensPanel({ own: true }, offered)).toBe(true);
  });

  it("opens the popover when the panel is not offered", () => {
    expect(opensPanel({ own: true }, { ...offered, panelOffered: false })).toBe(
      false,
    );
  });

  it("opens the popover on another Reviewer's Feedback", () => {
    expect(opensPanel({ own: false }, offered)).toBe(false);
  });

  it("opens the popover on an item from a server older than `own`", () => {
    expect(opensPanel({}, shared)).toBe(false);
  });

  it("opens anyone's Feedback in the panel where Replies are shared", () => {
    expect(opensPanel({ own: false }, shared)).toBe(true);
    expect(opensPanel({ own: false }, { ...shared, panelOffered: false })).toBe(
      false,
    );
  });
});
