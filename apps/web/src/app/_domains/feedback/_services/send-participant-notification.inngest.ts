import { inngest } from "@/server/inngest";
import { participantNotificationRequestedEvent } from "@/server/inngest/events";

import { sendParticipantNotification } from "./send-participant-notification";

/**
 * The window of the email to the other Reviewers of a shared conversation: 10
 * minutes after its last Reply, 30 minutes at most after the first. One window
 * per Feedback serves them all.
 */
export const sendParticipantNotificationWhenWindowCloses =
  inngest.createFunction(
    {
      id: "send-participant-notification",
      retries: 3,
      debounce: {
        key: "event.data.feedbackId",
        period: "10m",
        timeout: "30m",
      },
      triggers: [{ event: participantNotificationRequestedEvent }],
    },
    async ({ event, step, logger }) => {
      const { feedbackId } = event.data;

      const result = await step.run("send-email", () =>
        sendParticipantNotification({ feedbackId }),
      );
      logger.info("Participant notification", { feedbackId, ...result });

      return { feedbackId, ...result };
    },
  );
