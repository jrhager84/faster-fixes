import { isBrowserHeldToken } from "@/app/_domains/project";

type SharingProject = {
  sharedReview: boolean;
  sharedRepliesSince: Date | null;
};

type SharingReviewer = Parameters<typeof isBrowserHeldToken>[0] & {
  videoId: string | null;
};

/** From when on a Project shares Replies, without effect off Shared review. */
function getProjectSince(project: SharingProject) {
  return project.sharedReview ? project.sharedRepliesSince : null;
}

/**
 * From when on a Reviewer reads the Replies under the others' Feedback, or
 * `null` when they read none: Shared replies or Shared review is off, they
 * review a Video, or nobody invited them, as a visitor of an Open origin. The
 * one rule every read, Reply and email of Shared replies goes through.
 */
export function getSharedRepliesSince(
  project: SharingProject,
  reviewer: SharingReviewer | null,
): Date | null {
  if (!reviewer || reviewer.videoId !== null) return null;
  if (isBrowserHeldToken(reviewer)) return null;
  return getProjectSince(project);
}

/**
 * Whether a Reviewer hears the voice of a Feedback and reads its transcript:
 * once Replies are shared with them, their own or one recorded since.
 */
export function sharesVoice(
  feedback: { videoId: string | null; createdAt: Date },
  { since, own }: { since: Date | null; own: boolean },
) {
  if (!since || feedback.videoId !== null) return false;
  return own || feedback.createdAt >= since;
}

/** Whether a new Reply under a Feedback is shared with other Reviewers. */
export function opensConversation(feedback: {
  videoId: string | null;
  project: SharingProject;
}) {
  // Falsy, not null: a caller may read a Project without the setting.
  return (
    Boolean(getProjectSince(feedback.project)) && feedback.videoId === null
  );
}
