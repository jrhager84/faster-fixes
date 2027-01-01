// The Reviewer filter's file the script embed inserts from the CDN, built as
// `dist/reviewer-filter.iife.js`. It hands its module to the script through a
// global, since a classic script has no exports.
import { createReviewerFilterPanel } from "./panel.js";
import { REVIEWER_FILTER_GLOBAL } from "./script-loader.js";

Object.assign(window, {
  [REVIEWER_FILTER_GLOBAL]: { createReviewerFilterPanel },
});
