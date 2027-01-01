import type { LoadReviewerFilter } from "./contract.js";

/**
 * Loads the Reviewer filter for a framework Embed. The site's bundler splits
 * the dynamic `import()` into its own chunk, downloaded only where the site
 * turned the filter on.
 */
export const importReviewerFilter: LoadReviewerFilter = () =>
  import("./index.js").catch(() => null);
