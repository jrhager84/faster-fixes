import type { Page } from "@playwright/test";

import { readWidgetFile } from "./recorder-file";

// Any version, as for the recorder file.
const OFFERED_FILES_PATTERN =
  "https://cdn.jsdelivr.net/npm/@fasterfixes/widget@*/dist/{conversation,attachments,reviewer-filter}.iife.js";

/**
 * Serves the files the script embed loads only when the config offers the
 * conversation or Attachments, or the site turns the Reviewer filter on, from
 * the workspace build, in place of the CDN.
 */
export function routeOfferedFiles(page: Page) {
  return page.route(OFFERED_FILES_PATTERN, (route) => {
    const { pathname } = new URL(route.request().url());
    return route.fulfill({
      status: 200,
      contentType: "text/javascript; charset=utf-8",
      // Read on request, so a spec with neither offered needs no such file.
      body: readWidgetFile(`dist/${pathname.split("/").at(-1) ?? ""}`),
    });
  });
}
