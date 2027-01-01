import {
  BadRequestError,
  ForbiddenError,
  NotFoundError,
} from "@/server/errors/domain-errors";
import { inngest } from "@/server/inngest";
import {
  buildEvent,
  commentCreatedEvent,
  participantNotificationRequestedEvent,
  reviewerNotificationRequestedEvent,
} from "@/server/inngest/events";
import { prisma } from "@workspace/db";

import { commentBodyError } from "../_helpers/comment-visibility";
import {
  getSharedRepliesSince,
  opensConversation,
} from "../_helpers/shares-replies";
import type { ActorOf } from "../_types/actor";
import { assertAttachable, attachAttachments } from "./_attachment-attach";
import { startAwaitingReply } from "./_awaiting-reply";

/**
 * Adds a Reply written by a Reviewer under a Feedback. A Reviewer's Comment
 * is always a Reply, written by the Feedback's own Reviewer or, where the
 * Project shares Replies, by another Reviewer it invited. It never changes the
 * Status. The Reply puts the Feedback in the Awaiting reply state in the same
 * transaction, Archived and `resolved` included. The Reply carries the
 * Attachments the Reviewer uploaded and names by id, and may then have no
 * text. Once stored, the Reply is announced: that publishes it to Webhook
 * endpoints, and opens or extends the window of the email to the Members who
 * follow the Feedback.
 * Where Replies are shared, the other Reviewers of the conversation are
 * emailed too, its own Reviewer included.
 */
export async function createReviewerReply(
  {
    feedbackId,
    body,
    actor,
    attachmentIds = [],
  }: {
    feedbackId: string;
    body: string;
    actor: ActorOf<"reviewer">;
    attachmentIds?: string[];
  },
  db: typeof prisma = prisma,
  announceReply: (data: {
    feedbackId: string;
    commentId: string;
  }) => Promise<unknown> = (data) =>
    inngest.send(
      buildEvent(commentCreatedEvent, { ...data, authorKind: "reviewer" }),
    ),
  requestNotification: (data: {
    reviewerId: string;
    feedbackId: string;
  }) => Promise<unknown> = (data) =>
    inngest.send(buildEvent(reviewerNotificationRequestedEvent, data)),
  requestParticipantNotification: (data: {
    feedbackId: string;
  }) => Promise<unknown> = (data) =>
    inngest.send(buildEvent(participantNotificationRequestedEvent, data)),
) {
  const bodyError = commentBodyError(body, attachmentIds.length);
  if (bodyError) throw new BadRequestError(bodyError);

  const feedback = await db.feedback.findUnique({
    where: { id: feedbackId },
    select: {
      projectId: true,
      videoId: true,
      reviewer: { select: { id: true, name: true } },
      project: {
        select: {
          organizationId: true,
          sharedReview: true,
          sharedRepliesSince: true,
        },
      },
    },
  });

  if (!feedback) {
    throw new NotFoundError("Feedback not found.");
  }

  const own = feedback.reviewer.id === actor.reviewerId;
  const author = own
    ? feedback.reviewer
    : await findOtherReviewer(db, feedback, actor.reviewerId);
  if (!author) {
    throw new ForbiddenError("Only the Reviewer of this Feedback can reply.");
  }

  const shared = opensConversation(feedback);

  const attaching = {
    attachmentIds,
    uploader: actor,
    organizationId: feedback.project.organizationId,
  };
  await assertAttachable(db, attaching);

  const created = await db.$transaction(async (tx) => {
    const comment = await tx.comment.create({
      data: {
        feedbackId,
        visibility: "reviewer",
        body,
        authorKind: "reviewer",
        authorReviewerId: actor.reviewerId,
        authorName: author.name,
        ...(!own && { notificationPending: true }),
        ...(shared && { participantsPending: true }),
      },
      select: { id: true, createdAt: true },
    });

    await attachAttachments(tx, {
      ...attaching,
      parent: { commentId: comment.id },
    });

    await startAwaitingReply(tx, { feedbackId, replyAt: comment.createdAt });

    return { id: comment.id, createdAt: comment.createdAt };
  });

  // A Reply stays posted when the event is lost: the next Reply of the
  // Reviewer opens a window that takes it too. Its Webhook event is lost.
  await announceReply({ feedbackId, commentId: created.id }).catch(() => {});
  if (!own) {
    await requestNotification({
      reviewerId: feedback.reviewer.id,
      feedbackId,
    }).catch(() => {});
  }
  if (shared) {
    await requestParticipantNotification({ feedbackId }).catch(() => {});
  }

  return created;
}

/** Another Reviewer who may reply: one the Project shares Replies with. */
async function findOtherReviewer(
  db: typeof prisma,
  feedback: {
    projectId: string;
    videoId: string | null;
    project: { sharedReview: boolean; sharedRepliesSince: Date | null };
  },
  reviewerId: string,
) {
  if (!opensConversation(feedback)) return null;
  const reviewer = await db.reviewer.findFirst({
    where: { id: reviewerId, projectId: feedback.projectId, videoId: null },
    select: {
      name: true,
      videoId: true,
      createdVia: true,
      tokenEncrypted: true,
    },
  });
  return getSharedRepliesSince(feedback.project, reviewer) ? reviewer : null;
}
