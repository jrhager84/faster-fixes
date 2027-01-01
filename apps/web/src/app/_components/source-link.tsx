import { SOURCE_ARCHIVE_URL } from "@/app/_constants/app";

/** Offers this copy's source to the people who use it, as the AGPL-3.0 asks. */
export function SourceLink() {
  return (
    <a
      href={SOURCE_ARCHIVE_URL}
      download
      className="text-xs text-muted-foreground hover:underline"
    >
      Source code
    </a>
  );
}
