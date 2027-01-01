import { ForbiddenError, NotFoundError } from "@/server/errors/domain-errors";
import { prisma } from "@workspace/db";
import { isReviewersOwn } from "../_helpers/is-reviewers-own";

type GetReviewerFeedbackInput = {
  feedbackId: string;
  projectId: string;
  /** The Reviewer of the token. */
  reviewerId: string;
  /** The Project's Shared review setting. */
  sharedReview: boolean;
  /**
   * Lets the Project's other Reviewers through, save on a Video. To read
   * or reply only: an edit, a deletion or an upload never passes it.
   */
  othersAllowed?: boolean;
};

/**
 * One Feedback of a Project, read before the widget edits, deletes, attaches
 * to it or reads and posts its Replies. Only the Feedback's own Reviewer may
 * act on it, whatever its Status, and an imported Feedback is nobody's own.
 * Where the Project shares Replies, its other Reviewers reach those too.
 * With Shared review on, anyone else is refused; with it off, they are told
 * the Feedback does not exist, exactly as for an unknown id.
 */
export async function getReviewerFeedback({
  feedbackId,
  projectId,
  reviewerId,
  sharedReview,
  othersAllowed = false,
}: GetReviewerFeedbackInput) {
  const feedback = await prisma.feedback.findFirst({
    where: { id: feedbackId, projectId },
  });

  // No period: this copy is the published widget API contract.
  const notFound = new NotFoundError("Feedback not found");

  if (!feedback) {
    throw notFound;
  }

  const own = isReviewersOwn(feedback, reviewerId);

  if (!sharedReview && !own) {
    throw notFound;
  }

  if (!own && !(othersAllowed && feedback.videoId === null)) {
    throw new ForbiddenError("Feedback belongs to another reviewer");
  }

  return feedback;
}

export type GetReviewerFeedbackOutput = Awaited<
  ReturnType<typeof getReviewerFeedback>
>;
