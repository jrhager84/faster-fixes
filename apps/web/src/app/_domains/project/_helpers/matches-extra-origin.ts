export const WILDCARD = "*";

/**
 * Tells whether a request host is one an Extra origin names. The whole host
 * is compared, so neither a prefix nor a suffix look-alike passes, and the
 * subdomains of an Extra origin are not implied. A `*` stands for one or more
 * characters other than a dot.
 */
export function matchesExtraOrigin(host: string, extraOrigin: string): boolean {
  if (!extraOrigin.includes(WILDCARD)) return host === extraOrigin;

  const [before = "", after = ""] = extraOrigin.split(WILDCARD);
  if (host.length <= before.length + after.length) return false;
  if (!host.startsWith(before) || !host.endsWith(after)) return false;

  return !host.slice(before.length, host.length - after.length).includes(".");
}
