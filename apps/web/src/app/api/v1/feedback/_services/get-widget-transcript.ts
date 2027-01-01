import { readAgentTranscript } from "@/app/_domains/feedback/_helpers/read-agent-transcript";
import { prisma } from "@workspace/db";

/**
 * What was said in a narrated Recording, as one text, or `null` when there is
 * nothing to show: no transcription on this instance, not ready, or silent.
 * The caller has already checked who may read it.
 */
export async function getWidgetTranscript(feedbackId: string) {
  const transcript = readAgentTranscript(
    await prisma.feedbackTranscript.findUnique({
      where: { feedbackId },
      select: { state: true, language: true, sentences: true },
    }),
  );
  if (!transcript?.sentences.length) return null;
  return transcript.sentences.map((sentence) => sentence.text).join(" ");
}

export type GetWidgetTranscriptOutput = Awaited<
  ReturnType<typeof getWidgetTranscript>
>;
