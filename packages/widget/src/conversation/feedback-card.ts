import type { FeedbackItem, ReplyListResponse } from "@fasterfixes/core";

import { canChangeFeedback } from "../feedback-ownership.js";
import { rowLabel } from "../feedback-list.js";
import { drawAttachmentTiles } from "./attachment-tiles.js";
import type { TilesInput } from "./attachment-tiles.js";
import { canSaveDescription, escapeFromCard } from "./card-rules.js";
import type { CardView } from "./card-rules.js";
import type { ConversationPanelInput } from "./contract.js";
import { createVoicePlayer } from "./voice-player.js";

type CardInput = Pick<
  ConversationPanelInput,
  | "labels"
  | "loadVoice"
  | "saveFeedback"
  | "deleteFeedback"
  | "renderAttachmentChips"
> & {
  /** The Feedback was deleted from the card: the panel closes. */
  onDeleted: () => void;
  openImage: TilesInput["openImage"];
};

function button(document: Document, text: string, variant: string) {
  const element = document.createElement("button");
  element.type = "button";
  element.className = `action action-${variant}`;
  element.textContent = text;
  return element;
}

/**
 * The card of the Feedback at the top of the panel, with the voice of a
 * narrated Recording. Another Reviewer's shows its author's name. The
 * Reviewer's own has Edit and Delete, under the rules of the Pin popover: an
 * edit may remove Attachments on Save, never add one, and the text may be
 * empty for a narrated Recording only. A deletion is confirmed in the card.
 */
export function createFeedbackCard(
  document: Document,
  {
    labels,
    loadVoice,
    saveFeedback,
    deleteFeedback,
    renderAttachmentChips,
    onDeleted,
    openImage,
  }: CardInput,
) {
  const card = document.createElement("section");
  card.className = "conversation-card";
  const title = document.createElement("h2");
  title.className = "conversation-card-title";
  const errorMessage = document.createElement("p");
  errorMessage.className = "error-message";
  errorMessage.setAttribute("role", "alert");

  const viewPane = document.createElement("div");
  const description = document.createElement("p");
  description.className = "comment";
  const viewActions = document.createElement("div");
  viewActions.className = "actions actions-start";
  const editButton = button(document, labels.editButton, "secondary");
  const deleteButton = button(document, labels.deleteButton, "secondary");
  deleteButton.classList.add("action-destructive");
  viewActions.append(editButton, deleteButton);
  const viewAttachments = document.createElement("div");
  const voice = loadVoice && createVoicePlayer(document, labels, loadVoice);
  // What was said, when the server has it, told apart from a written note.
  const transcript = document.createElement("figure");
  transcript.className = "transcript";
  transcript.hidden = true;
  const transcriptText = document.createElement("blockquote");
  const transcriptNote = document.createElement("figcaption");
  transcriptNote.textContent = labels.transcriptNote;
  transcript.append(transcriptText, transcriptNote);
  viewPane.append(
    description,
    ...(voice ? [voice.element] : []),
    transcript,
    viewAttachments,
    viewActions,
  );

  const editPane = document.createElement("div");
  const textarea = document.createElement("textarea");
  textarea.className = "textarea";
  textarea.setAttribute("part", "textarea");
  const editAttachments = document.createElement("ul");
  editAttachments.className = "attachment-chips";
  const editActions = document.createElement("div");
  editActions.className = "actions";
  const editCancelButton = button(document, labels.cancelButton, "secondary");
  const saveButton = button(document, labels.saveButton, "primary");
  editActions.append(editCancelButton, saveButton);
  editPane.append(textarea, editAttachments, editActions);

  const confirmPane = document.createElement("div");
  const confirmText = document.createElement("p");
  confirmText.className = "comment";
  confirmText.textContent = labels.deleteConfirm;
  const confirmActions = document.createElement("div");
  confirmActions.className = "actions actions-start";
  const confirmCancelButton = button(
    document,
    labels.cancelButton,
    "secondary",
  );
  const confirmDeleteButton = button(document, labels.deleteButton, "danger");
  confirmActions.append(confirmCancelButton, confirmDeleteButton);
  confirmPane.append(confirmText, confirmActions);

  card.append(title, errorMessage, viewPane, editPane, confirmPane);

  let item: FeedbackItem | null = null;
  let view: CardView = "view";
  let busy = false;
  let error: string | null = null;
  // Removed in the edit under way, sent with the text on Save.
  let removedIds: string[] = [];

  const narrated = () => Boolean(item?.narratedRecording);

  function render() {
    if (!item) return;
    const ownsIt = canChangeFeedback(item);
    title.textContent = ownsIt ? labels.conversationTitle : item.reviewer.name;
    viewActions.hidden = !ownsIt;
    description.textContent = rowLabel(item, labels);
    const tiles = drawAttachmentTiles(document, item.attachments, {
      labels,
      openImage,
    });
    viewAttachments.replaceChildren(...(tiles ? [tiles] : []));
    renderAttachmentChips(
      document,
      editAttachments,
      (item.attachments ?? []).filter(({ id }) => !removedIds.includes(id)),
      {
        labels,
        onRemove(attachment) {
          if (busy) return;
          removedIds = [...removedIds, attachment.id];
          render();
          textarea.focus();
        },
      },
    );
    viewPane.hidden = view !== "view";
    editPane.hidden = view !== "edit";
    confirmPane.hidden = view !== "confirm-delete";
    errorMessage.hidden = error === null;
    errorMessage.textContent = error ?? "";
    textarea.disabled = busy;
    editCancelButton.disabled = busy;
    saveButton.disabled = !canSaveDescription(textarea.value, narrated(), busy);
    saveButton.setAttribute("aria-busy", String(busy && view === "edit"));
    confirmCancelButton.disabled = busy;
    confirmDeleteButton.disabled = busy;
    confirmDeleteButton.setAttribute(
      "aria-busy",
      String(busy && view === "confirm-delete"),
    );
  }

  /** Shows the voice and the words of a narrated Recording, where there are. */
  function showRecording(recording: Omit<ReplyListResponse, "replies">) {
    voice?.show(recording.voice && item ? item.id : null);
    transcript.hidden = !recording.transcript;
    transcriptText.textContent = recording.transcript ?? "";
  }

  function setView(next: CardView) {
    view = next;
    // Its controls leave with the reading form.
    if (next !== "view") voice?.pause();
    error = null;
    removedIds = [];
    render();
  }

  async function run(
    action: (current: FeedbackItem) => Promise<void>,
    onDone: () => void,
  ) {
    const current = item;
    if (!current || busy) return;
    busy = true;
    error = null;
    render();
    try {
      await action(current);
    } catch (err) {
      if (item !== current) return;
      busy = false;
      error = err instanceof Error ? err.message : labels.errorMessage;
      render();
      return;
    }
    busy = false;
    if (item === current) onDone();
  }

  editButton.addEventListener("click", () => {
    textarea.value = item?.comment ?? "";
    const placeholder = narrated()
      ? labels.narratedNotePlaceholder
      : labels.textareaPlaceholder;
    textarea.placeholder = narrated() ? placeholder : "";
    textarea.setAttribute("aria-label", placeholder);
    setView("edit");
    textarea.focus();
  });
  deleteButton.addEventListener("click", () => {
    setView("confirm-delete");
    confirmCancelButton.focus();
  });
  editCancelButton.addEventListener("click", () => leave());
  confirmCancelButton.addEventListener("click", () => leave());
  textarea.addEventListener("input", render);
  saveButton.addEventListener("click", () => {
    const text = textarea.value.trim();
    if (!canSaveDescription(text, narrated(), busy)) return;
    const removed = removedIds;
    void run(
      (current) => saveFeedback(current, text, removed),
      () => {
        // The card comes back to its reading form with what was saved, ahead of the list read again.
        if (item) {
          item = {
            ...item,
            comment: text,
            attachments: item.attachments?.filter(
              ({ id }) => !removed.includes(id),
            ),
          };
        }
        leave();
      },
    );
  });
  confirmDeleteButton.addEventListener("click", () => {
    void run(deleteFeedback, onDeleted);
  });

  // Back to the reading form, the focus on the control that left it.
  function leave() {
    const from = view;
    setView("view");
    (from === "confirm-delete" ? deleteButton : editButton).focus();
  }

  return {
    element: card,
    /** Shows a Feedback in its reading form. */
    show(next: FeedbackItem) {
      if (next.id !== item?.id) showRecording({});
      item = next;
      busy = false;
      setView("view");
    },
    /** Follows a reloaded list; an edit under way keeps its text and removals. */
    refresh(next: FeedbackItem) {
      if (busy) return;
      item = next;
      render();
    },
    /** Handles Escape; `false` when it is the panel's to close. */
    escape() {
      const outcome = escapeFromCard(view, busy);
      if (outcome === "leave") leave();
      return outcome !== "close";
    },
    /** A save or a deletion is under way: the panel stays until it settles. */
    get busy() {
      return busy;
    },
    showRecording,
    clear() {
      showRecording({});
      item = null;
      busy = false;
      view = "view";
    },
  };
}
