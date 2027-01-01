/**
 * The widget API's HTTP boundary for the Replies of one Feedback: Project
 * resolution, the Allowed origins match, the Reviewer token, the rate limit,
 * who may take part in the conversation, the body parse and the `DomainError`
 * mapping live here. Not part of the public API and not in the OpenAPI document.
 */

import {
  ATTACHMENTS_PER_PARENT,
  COMMENT_BODY_MAX_LENGTH,
} from "@/app/_domains/feedback";
import {
  getSharedRepliesSince,
  sharesVoice,
} from "@/app/_domains/feedback/_helpers/shares-replies";
import { createReviewerReply } from "@/app/_domains/feedback/_services/create-reviewer-reply";
import { requireWidgetReviewer } from "@/app/_domains/project/_services/widget-access";
import type { NextRequest } from "next/server";
import { NextResponse } from "next/server";
import { z } from "zod";
import {
  widgetAccessRefusedResponse,
  widgetErrorResponse,
} from "../../_helpers/widget-error-response";
import { isReviewersOwn } from "../../_helpers/is-reviewers-own";
import { getReviewerFeedback } from "../../_services/get-reviewer-feedback";
import { getWidgetTranscript } from "../../_services/get-widget-transcript";
import { listWidgetReplies } from "../../_services/list-widget-replies";

type RouteParams = { params: Promise<{ id: string }> };

const createReplySchema = z
  .object({
    body: z.string().max(COMMENT_BODY_MAX_LENGTH).default(""),
    attachments: z
      .array(z.string().min(1))
      .max(ATTACHMENTS_PER_PARENT)
      .default([]),
  })
  .refine(
    ({ body, attachments }) => body.trim().length > 0 || attachments.length > 0,
    { message: "Write a reply or attach a file.", path: ["body"] },
  );

/**
 * The checks every Widget route runs, in their order, then the Feedback's own
 * Reviewer, or one the Project shares Replies with. Answers the refusal, or
 * what the Reviewer may read of the conversation.
 */
async function authorizeReplies(
  req: NextRequest,
  feedbackId: string,
  counter: "read" | "submit",
) {
  const access = await requireWidgetReviewer(req.headers, counter);
  if (!access.ok) return widgetAccessRefusedResponse(access.refusal);
  const { project, reviewer } = access;

  const since = getSharedRepliesSince(project, reviewer);
  const feedback = await getReviewerFeedback({
    feedbackId,
    projectId: project.id,
    reviewerId: reviewer.id,
    sharedReview: project.sharedReview,
    othersAllowed: since !== null,
  });
  const own = isReviewersOwn(feedback, reviewer.id);

  return {
    reading: {
      feedbackId,
      readerId: reviewer.id,
      organizationId: project.organizationId,
      since: own ? null : since,
    },
    hearsVoice: sharesVoice(feedback, { since, own }),
    hasVoice: feedback.joinedAudioId !== null,
  };
}

// GET /api/v1/feedback/:id/replies — the Replies of a Feedback
export async function GET(req: NextRequest, { params }: RouteParams) {
  const { id } = await params;

  try {
    const authorized = await authorizeReplies(req, id, "read");
    if (authorized instanceof NextResponse) return authorized;

    const [replies, transcript] = await Promise.all([
      listWidgetReplies(authorized.reading),
      authorized.hearsVoice ? getWidgetTranscript(id) : null,
    ]);

    return NextResponse.json({
      replies,
      ...(authorized.hearsVoice && authorized.hasVoice ? { voice: true } : {}),
      ...(transcript ? { transcript } : {}),
    });
  } catch (error) {
    const response = widgetErrorResponse(error);
    if (!response) throw error;
    return response;
  }
}

// POST /api/v1/feedback/:id/replies — post a Reply under it
export async function POST(req: NextRequest, { params }: RouteParams) {
  const { id } = await params;

  try {
    // Existence and ownership come before the body is read: an unknown
    // Feedback with a broken payload answers 404, not 400.
    const authorized = await authorizeReplies(req, id, "submit");
    if (authorized instanceof NextResponse) return authorized;

    let body: unknown;
    try {
      body = await req.json();
    } catch {
      return NextResponse.json({ error: "Invalid JSON body" }, { status: 400 });
    }

    const parsed = createReplySchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: "Validation failed", details: z.flattenError(parsed.error) },
        { status: 422 },
      );
    }

    const created = await createReviewerReply({
      feedbackId: id,
      body: parsed.data.body,
      attachmentIds: parsed.data.attachments,
      actor: { kind: "reviewer", reviewerId: authorized.reading.readerId },
    });

    const [reply] = await listWidgetReplies({
      ...authorized.reading,
      commentId: created.id,
    });

    return NextResponse.json(reply, { status: 201 });
  } catch (error) {
    const response = widgetErrorResponse(error);
    if (!response) throw error;
    return response;
  }
}
