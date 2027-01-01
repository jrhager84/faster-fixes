import {
  createScriptModuleLoader,
  packageFileUrl,
} from "../script-module-loader.js";
import type { LoadReviewerFilter, ReviewerFilterModule } from "./contract.js";

/** The Reviewer filter's name in `dist`, next to the script. */
export const REVIEWER_FILTER_FILE_NAME = "reviewer-filter.iife.js";

/** Where that file puts its module once evaluated. */
export const REVIEWER_FILTER_GLOBAL = "FasterFixesReviewerFilter";

function readReviewerFilter(view: Record<string, unknown> | null) {
  const value = view?.[REVIEWER_FILTER_GLOBAL];
  return typeof value === "object" &&
    value !== null &&
    "createReviewerFilterPanel" in value &&
    typeof value.createReviewerFilterPanel === "function"
    ? (value as ReviewerFilterModule)
    : null;
}

/**
 * Loads the Reviewer filter's file from the CDN, at the exact version of the
 * script, only where the site turned the filter on.
 */
export function createScriptReviewerFilterLoader(
  document: Document,
  version: string,
  nonce: string,
): LoadReviewerFilter {
  return createScriptModuleLoader(
    document,
    packageFileUrl(version, REVIEWER_FILTER_FILE_NAME),
    nonce,
    readReviewerFilter,
  );
}
