import {
  reviewerRepliesQuery,
  toReviewerRepliesWithAttachments,
} from "@/app/_domains/feedback/_services/_reviewer-reply";
import { prisma } from "@workspace/db";
import { formatWidgetReply } from "../_helpers/format-widget-reply";

type ListWidgetRepliesInput = {
  /** A Feedback the widget already resolved through `getReviewerFeedback`. */
  feedbackId: string;
  /** The Reviewer who reads, to tell their Replies from another Reviewer's. */
  readerId: string;
  /** The Project's Organization, whose name signs a Reply of an API token. */
  organizationId: string;
  /** On another Reviewer's Feedback, from when on Replies are shared. */
  since: Date | null;
  /** Narrows the read to this one Reply, as the post answers with it. */
  commentId?: string;
};

/**
 * The Replies of a Feedback as a Reviewer reads them in the widget,
 * oldest first, not paginated, through the one shaping of a Comment for a
 * Reviewer: no Internal note, no token's name, Attachments signed for one hour.
 */
export async function listWidgetReplies({
  feedbackId,
  readerId,
  organizationId,
  since,
  commentId,
}: ListWidgetRepliesInput) {
  const [comments, organization] = await Promise.all([
    prisma.comment.findMany({
      where: {
        feedbackId,
        ...reviewerRepliesQuery.where,
        ...(since && {
          AND: {
            OR: [{ createdAt: { gte: since } }, { authorReviewerId: readerId }],
          },
        }),
        ...(commentId ? { id: commentId } : {}),
      },
      orderBy: reviewerRepliesQuery.orderBy,
      select: reviewerRepliesQuery.select,
    }),
    prisma.organization.findUnique({
      where: { id: organizationId },
      select: { name: true },
    }),
  ]);

  const replies = await toReviewerRepliesWithAttachments(
    comments,
    organization?.name ?? "",
    readerId,
  );
  return replies.map(formatWidgetReply);
}

export type ListWidgetRepliesOutput = Awaited<
  ReturnType<typeof listWidgetReplies>
>;
