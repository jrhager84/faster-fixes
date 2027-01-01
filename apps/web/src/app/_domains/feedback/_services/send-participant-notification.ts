import {
  buildStopLink,
  canEmailReviewer,
  isAllowedOrigin,
  isLocalhostUrl,
} from "@/app/_domains/project";
import { mailer } from "@/lib/mailer/client";
import { NO_REPLY_EMAIL } from "@/lib/mailer/constants";
import { formatReviewerSender } from "@/lib/mailer/instance-name";
import { getReviewerPrivacyNoticeUrl } from "@/lib/mailer/reviewer-privacy-notice";
import type { Mailer } from "@/lib/mailer/types";
import {
  announceEmailCeilingReached,
  getEmailCeiling,
} from "@/server/auth/subscription";
import { recordEmailCeilingUnit } from "@/server/auth/subscription/record-email-ceiling-unit";
import { prisma } from "@workspace/db";

import { toFeedbackReminder } from "../_helpers/feedback-reminder";
import { getFeedbackSiteLink } from "../_helpers/feedback-site-link";
import { FEEDBACK_TITLE_TRANSCRIPT_SELECT } from "../_helpers/get-feedback-title";
import { getSharedRepliesSince, sharesVoice } from "../_helpers/shares-replies";
import { renderReplyEmail, replyEmailSelect } from "./_reply-email";

export type SendParticipantNotificationDeps = {
  db?: typeof prisma;
  mail?: Mailer;
  readEmailCeiling?: (organizationId: string) => Promise<{ allowed: boolean }>;
  recordUnit?: (organizationId: string) => Promise<void>;
  announceCeilingReached?: (organizationId: string) => Promise<void>;
};

/**
 * Runs when the window of a shared conversation closes. Claims its pending
 * Replies, then emails them to every other Reviewer who replied there, each
 * without their own. The Feedback's own Reviewer has the Reviewer
 * notification instead. Who is emailed is judged now: someone Replies are no
 * longer shared with receives nothing. The button opens the page in the
 * Widget, never the Feedback page, which is its own Reviewer's alone. Each
 * email counts one unit of the Email ceiling. One that fails does not
 * block the others; when none left, the marks are given back for the
 * function's retry.
 */
export async function sendParticipantNotification(
  { feedbackId }: { feedbackId: string },
  deps: SendParticipantNotificationDeps = {},
) {
  const { db = prisma } = deps;
  // Atomic: of two windows closing together, one claims each mark.
  const claimedIds = (
    await db.comment.updateManyAndReturn({
      where: { feedbackId, participantsPending: true },
      data: { participantsPending: false },
      select: { id: true },
    })
  ).map((comment) => comment.id);
  if (claimedIds.length === 0) {
    return { sent: false, reason: "nothing_pending" } as const;
  }

  try {
    return await emailParticipants(feedbackId, claimedIds, deps);
  } catch (error) {
    await db.comment.updateMany({
      where: { id: { in: claimedIds } },
      data: { participantsPending: true },
    });
    throw error;
  }
}

/** Throws only when no email left, so that a retry sends none twice. */
async function emailParticipants(
  feedbackId: string,
  claimedIds: string[],
  {
    db = prisma,
    mail = mailer,
    readEmailCeiling = (organizationId) => getEmailCeiling(organizationId, db),
    recordUnit = (organizationId) =>
      recordEmailCeilingUnit(organizationId, "reviewer_notification", db),
    announceCeilingReached = announceEmailCeilingReached,
  }: SendParticipantNotificationDeps,
) {
  const feedback = await db.feedback.findUnique({
    where: { id: feedbackId },
    select: {
      createdAt: true,
      origin: true,
      videoId: true,
      description: true,
      pageUrl: true,
      recordingDurationMs: true,
      transcript: { select: FEEDBACK_TITLE_TRANSCRIPT_SELECT },
      reviewer: { select: { id: true, name: true } },
      project: {
        select: {
          id: true,
          name: true,
          domain: true,
          extraOrigins: true,
          sharedReview: true,
          sharedRepliesSince: true,
          notifyReviewerOnReply: true,
          organizationId: true,
          organization: { select: { name: true } },
        },
      },
    },
  });
  if (!feedback) return { sent: false, reason: "feedback_gone" } as const;
  const { project } = feedback;
  if (!project.notifyReviewerOnReply) {
    return { sent: false, reason: "replies_off" } as const;
  }

  // The page URL comes from whoever gave the Feedback: never email a link
  // that leaves the Project's own site, nor one to the reader's computer.
  const { pageUrl } = feedback;
  const feedbackLink =
    pageUrl && !isLocalhostUrl(pageUrl) && isAllowedOrigin(pageUrl, project)
      ? getFeedbackSiteLink(pageUrl, feedbackId)
      : null;
  if (!feedbackLink) return { sent: false, reason: "page_off_site" } as const;

  const replies = await db.comment.findMany({
    where: { id: { in: claimedIds }, visibility: "reviewer" },
    orderBy: [{ createdAt: "asc" }, { id: "asc" }],
    select: {
      ...replyEmailSelect,
      authorUser: { select: { name: true, email: true } },
    },
  });
  const participants = await db.reviewer.findMany({
    where: {
      projectId: project.id,
      // An imported Feedback is nobody's own, and has no Reviewer notification.
      ...(feedback.origin !== "import" && {
        id: { not: feedback.reviewer.id },
      }),
      comments: { some: { feedbackId, visibility: "reviewer" } },
    },
    select: {
      id: true,
      videoId: true,
      createdVia: true,
      tokenEncrypted: true,
      isActive: true,
      email: true,
      emailConfirmedAt: true,
      stoppedEmailFingerprints: true,
    },
  });

  let delivered = 0;
  let failed = 0;
  let ceilingReached = false;
  let failure: Error | null = null;
  for (const reader of participants) {
    const since = getSharedRepliesSince(project, reader);
    if (!since || !reader.email || !canEmailReviewer(reader)) continue;
    const unread = replies.filter(
      (reply) =>
        reply.authorReviewerId !== reader.id &&
        // A Member may review too, and answer from the dashboard.
        reply.authorUser?.email.toLowerCase() !== reader.email &&
        reply.createdAt >= since,
    );
    if (unread.length === 0) continue;

    try {
      const ceiling = await readEmailCeiling(project.organizationId);
      if (!ceiling.allowed) {
        ceilingReached = true;
        await announceCeilingReached(project.organizationId);
        break;
      }

      const hearsVoice = sharesVoice(feedback, { since, own: false });
      const stopLink = buildStopLink(reader.id);
      const email = await renderReplyEmail(unread, {
        organizationName: project.organization.name,
        reviewedName: project.name,
        addressSetByReviewer: reader.emailConfirmedAt !== null,
        feedbackOf: feedback.reviewer.name,
        // A voice note's title is its first spoken sentence.
        feedbackReminder: toFeedbackReminder({
          ...feedback,
          transcript: hearsVoice ? feedback.transcript : null,
        }),
        resolved: false,
        feedbackLink,
        stopLink: stopLink.url,
        privacyNoticeUrl: getReviewerPrivacyNoticeUrl(),
      });
      await mail.emails.send({
        from: formatReviewerSender(project.organization.name, NO_REPLY_EMAIL),
        to: reader.email,
        subject: email.subject,
        body: email.html,
        text: email.text,
        headers: stopLink.headers,
      });
      delivered++;
      await recordUnit(project.organizationId);
    } catch (error) {
      failure = error instanceof Error ? error : new Error(String(error));
      failed++;
    }
  }

  if (failure && delivered === 0 && !ceilingReached) throw failure;
  return { sent: delivered > 0, delivered, failed } as const;
}
