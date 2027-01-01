/**
 * The widget API's HTTP boundary for the voice of a narrated Recording, heard
 * in the conversation where the Project shares Replies. The bytes are answered
 * to the Reviewer token itself, never as a signed link, so the voice is no URL
 * that works for anyone else (ADR-0028).
 */

import {
  getSharedRepliesSince,
  sharesVoice,
} from "@/app/_domains/feedback/_helpers/shares-replies";
import { readJoinedAudio } from "@/app/_domains/feedback/_services/read-joined-audio";
import { requireWidgetReviewer } from "@/app/_domains/project/_services/widget-access";
import { NotFoundError } from "@/server/errors/domain-errors";
import type { NextRequest } from "next/server";
import {
  widgetAccessRefusedResponse,
  widgetErrorResponse,
} from "../../_helpers/widget-error-response";
import { isReviewersOwn } from "../../_helpers/is-reviewers-own";
import { getReviewerFeedback } from "../../_services/get-reviewer-feedback";

type RouteParams = { params: Promise<{ id: string }> };

// GET /api/v1/feedback/:id/audio — the voice of its narrated Recording
export async function GET(req: NextRequest, { params }: RouteParams) {
  const { id } = await params;

  const access = await requireWidgetReviewer(req.headers, "read");
  if (!access.ok) return widgetAccessRefusedResponse(access.refusal);
  const { project, reviewer } = access;

  try {
    const since = getSharedRepliesSince(project, reviewer);
    if (!since) throw new NotFoundError("Audio not found.");

    const feedback = await getReviewerFeedback({
      feedbackId: id,
      projectId: project.id,
      reviewerId: reviewer.id,
      sharedReview: project.sharedReview,
      othersAllowed: true,
    });
    const own = isReviewersOwn(feedback, reviewer.id);
    if (!sharesVoice(feedback, { since, own })) {
      throw new NotFoundError("Audio not found.");
    }

    const { bytes, contentType } = await readJoinedAudio({ feedbackId: id });

    return new Response(new Uint8Array(bytes), {
      headers: {
        "Content-Type": contentType,
        "Cache-Control": "private, no-store",
        "X-Content-Type-Options": "nosniff",
      },
    });
  } catch (error) {
    const response = widgetErrorResponse(error);
    if (!response) throw error;
    return response;
  }
}
