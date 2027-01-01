import { renderEmail } from "@/lib/mailer/render-email";
import {
  ReviewerNotificationEmail,
  type ReviewerNotificationEmailProps,
} from "@/lib/mailer/templates/reviewer-notification";
import type { Prisma } from "@workspace/db/types";
import { createElement } from "react";
import Markdown from "react-markdown";

import { commentMarkdownOptions } from "../_helpers/comment-markdown-options";
import { parentAttachmentNamesSelect } from "./_attachment-read";
import { reviewerReplySelect, toReviewerReplies } from "./_reviewer-reply";

/** A Reply as an email to a Reviewer holds it. */
export const replyEmailSelect = {
  ...reviewerReplySelect,
  attachments: parentAttachmentNamesSelect,
} satisfies Prisma.CommentSelect;

type ReplyEmailRow = Prisma.CommentGetPayload<{
  select: typeof replyEmailSelect;
}>;

/**
 * The email that carries Replies to a Reviewer, of the team and of other
 * Reviewers alike, each under the name a Reviewer is shown. An Internal note
 * is never part of it.
 */
export async function renderReplyEmail(
  rows: ReplyEmailRow[],
  props: Omit<ReviewerNotificationEmailProps, "replies" | "repliedBy">,
) {
  const { organizationName, reviewedName, feedbackOf, resolved } = props;
  const replies = toReviewerReplies(rows, organizationName);
  const attachmentNamesOf = new Map(
    rows.map((row) => [
      row.id,
      row.attachments.map(({ filename }) => filename),
    ]),
  );
  const repliedBy = new Intl.ListFormat("en").format(
    new Set(
      replies.map(({ author }) =>
        author.kind === "team" ? organizationName : author.name,
      ),
    ),
  );
  const { html, text } = await renderEmail(
    createElement<ReviewerNotificationEmailProps>(ReviewerNotificationEmail, {
      ...props,
      repliedBy,
      replies: replies.map((reply) => ({
        id: reply.id,
        authorName: reply.author.name,
        body: reply.body
          ? createElement(Markdown, commentMarkdownOptions, reply.body)
          : null,
        attachmentNames: attachmentNamesOf.get(reply.id) ?? [],
      })),
    }),
  );
  // Only the team resolves: another Reviewer's Reply never says so.
  const verb =
    resolved && repliedBy === organizationName
      ? "replied to and resolved"
      : "replied to";
  const whose = feedbackOf ? `${feedbackOf}'s` : "your";
  return {
    subject: `${repliedBy} ${verb} ${whose} feedback on ${reviewedName}`,
    html,
    text,
  };
}
