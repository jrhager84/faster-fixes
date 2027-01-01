import { FasterFixesClient, resolveReviewerToken } from "@fasterfixes/core";

import { createWidget } from "./create-widget.js";
import { captureLinkedFeedback, hasLinkedFeedback } from "./linked-feedback.js";
import { createDeferredWidget, createInertWidget } from "./instance.js";
import type { Widget } from "./instance.js";
import { validateOptions } from "./options.js";
import { resolveWidgetStart } from "./visibility.js";
import type { WidgetOptions } from "./options.js";
import type { LoadAttachments } from "./attachments/contract.js";
import type { LoadConversation } from "./conversation/contract.js";
import type { LoadRecorder } from "./recorder/contract.js";
import type { LoadReviewerFilter } from "./reviewer-filter/contract.js";
import { whenBodyReady } from "./script-options.js";

/** How the files the script loads on demand are reached. */
export type WidgetLoaders = {
  loadRecorder: LoadRecorder;
  loadAttachments: LoadAttachments;
  loadConversation: LoadConversation;
  loadReviewerFilter: LoadReviewerFilter;
};

let current: Widget | null = null;

const FILTER_WAIT_MS = 3_000;

/** A file that never answers must not hold the Widget back: it then mounts without it. */
function withinFilterWait<T>(loading: Promise<T>): Promise<T | null> {
  return Promise.race([
    loading,
    new Promise<null>((resolve) => setTimeout(resolve, FILTER_WAIT_MS, null)),
  ]);
}

function start(
  input: unknown,
  {
    loadRecorder,
    loadAttachments,
    loadConversation,
    loadReviewerFilter,
  }: WidgetLoaders,
): Widget {
  const result = validateOptions(input);
  if (!result.valid) return createInertWidget();

  // Before the token, and whether or not there is one: a forwarded link must
  // not leave the parameter in a visitor's URL.
  captureLinkedFeedback();
  const reviewerToken = resolveReviewerToken();

  const { projectId, ...options } = result.options;
  const client = new FasterFixesClient({
    apiKey: projectId,
    apiOrigin: options.apiOrigin,
  });
  const deferred = createDeferredWidget();
  // Fetched alongside the config for the automatic Recording; with it off,
  // only on "Start recording". Without a token, nothing is loaded before the
  // origin is known to be open: most sites have nothing open.
  const preload = () => {
    if (options.captureRecording) void loadRecorder();
    // A link opens a Feedback as soon as the list loads, likely in the panel.
    if (hasLinkedFeedback()) void loadConversation();
    if (options.reviewerFilter) void loadReviewerFilter();
  };
  if (reviewerToken) preload();

  // The script tag may run in the head, before `document.body` exists.
  Promise.all([
    resolveWidgetStart(client, reviewerToken),
    whenBodyReady(document),
  ])
    .then(async ([started]) => {
      // A later `init` or `destroy` may have landed while the request ran.
      if (!started || deferred.destroyed) return null;
      if (!reviewerToken) preload();
      // Waited for, so the pins it hides never show first.
      const reviewerFilterModule = options.reviewerFilter
        ? await withinFilterWait(loadReviewerFilter())
        : null;
      return { started, reviewerFilterModule };
    })
    .then((ready) => {
      if (!ready || deferred.destroyed) return;
      const { started, reviewerFilterModule } = ready;
      deferred.attach(
        createWidget({
          ...options,
          client,
          reviewerToken: started.reviewerToken,
          config: started.config,
          loadRecorder,
          loadAttachments,
          loadConversation,
          reviewerFilterModule,
        }),
      );
    })
    .catch(() => {
      // The Widget stays unmounted
    });

  return deferred.widget;
}

/**
 * `init` with the way the files loaded on demand are reached, which
 * differs between the script embed and a bundled import.
 */
export function startWidget(
  options: WidgetOptions,
  loaders: WidgetLoaders,
): Widget {
  current?.destroy();
  current = start(options, loaders);
  return current;
}
