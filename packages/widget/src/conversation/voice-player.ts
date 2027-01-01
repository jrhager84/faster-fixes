import type { Labels } from "@fasterfixes/core";

/**
 * The voice of a narrated Recording in the Feedback's card, in the browser's
 * own audio controls. The file is read through the Reviewer's token when the
 * server says it has one, since a media element cannot send it, and released with it.
 */
export function createVoicePlayer(
  document: Document,
  labels: Pick<
    Labels,
    "recordingVoice" | "recordingVoiceFailed" | "retryButton"
  >,
  loadVoice: (feedbackId: string) => Promise<Blob>,
) {
  const element = document.createElement("div");
  element.className = "voice";
  element.hidden = true;
  const audio = document.createElement("audio");
  audio.controls = true;
  // The voice is for listening in the panel, not for handing around.
  audio.setAttribute("controlslist", "nodownload");
  audio.setAttribute("aria-label", labels.recordingVoice);
  const failure = document.createElement("p");
  failure.className = "error-message";
  failure.setAttribute("role", "alert");
  const retry = document.createElement("button");
  retry.type = "button";
  retry.className = "action action-secondary";
  retry.textContent = labels.retryButton;
  element.append(audio, failure, retry);

  let feedbackId: string | null = null;
  let url: string | null = null;
  // Counts the reads and the releases: a voice that lands late is dropped.
  let request = 0;

  function setFailed(failed: boolean) {
    const [shown, left] = failed ? [retry, audio] : [audio, retry];
    const hadFocus = left.matches(":focus");
    shown.hidden = false;
    left.hidden = true;
    // Kept in the panel, where Escape closes it.
    if (hadFocus) shown.focus();
    failure.textContent = failed ? labels.recordingVoiceFailed : "";
  }

  function release() {
    request++;
    audio.pause();
    if (!url) return;
    audio.removeAttribute("src");
    audio.load();
    URL.revokeObjectURL(url);
    url = null;
  }

  function load() {
    release();
    setFailed(false);
    if (!feedbackId) return;
    const current = request;
    loadVoice(feedbackId).then(
      (voice) => {
        if (current !== request) return;
        url = URL.createObjectURL(voice);
        audio.src = url;
      },
      () => {
        if (current === request) setFailed(true);
      },
    );
  }

  // A site's Content Security Policy may refuse a `blob:` media.
  audio.addEventListener("error", () => {
    if (!url) return;
    release();
    setFailed(true);
  });
  retry.addEventListener("click", load);

  return {
    element,
    pause: () => audio.pause(),
    /** Shows the voice of this Feedback; `null` for one that has none. */
    show(next: string | null) {
      element.hidden = next === null;
      if (next === feedbackId) return;
      feedbackId = next;
      load();
    },
  };
}
