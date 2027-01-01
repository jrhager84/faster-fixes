import { NotFoundError } from "@/server/errors/domain-errors";
import { getStorageObject } from "@/server/storage/objects";
import { prisma } from "@workspace/db";

/**
 * The joined audio file of a Feedback's narrated Recording and its stored
 * content type. The caller has already checked who may hear it.
 */
export async function readJoinedAudio(
  { feedbackId }: { feedbackId: string },
  db: typeof prisma = prisma,
) {
  const feedback = await db.feedback.findUnique({
    where: { id: feedbackId },
    select: {
      joinedAudio: { select: { key: true } },
      joinedAudioContentType: true,
    },
  });

  // No joined file until the background job has run, nor when the join failed.
  const bytes =
    feedback?.joinedAudio && feedback.joinedAudioContentType
      ? await getStorageObject(feedback.joinedAudio)
      : null;
  if (!bytes || !feedback?.joinedAudioContentType) {
    throw new NotFoundError("Audio not found.");
  }

  return { bytes, contentType: feedback.joinedAudioContentType };
}

export type ReadJoinedAudioOutput = Awaited<ReturnType<typeof readJoinedAudio>>;
