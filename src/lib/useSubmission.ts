import { useCallback, useState } from "react";
import type { SendPhase } from "../components/SealedEnvelope";
import { atLeast, mailtoLink, sendToInbox, type Submission } from "./submit";

/** Drives a form through idle → sending → sent, or back to the form with an error. */
export function useSubmission(minimumMs: number) {
  const [phase, setPhase] = useState<SendPhase>("idle");
  const [error, setError] = useState("");
  const [mailto, setMailto] = useState<string>();

  const submit = useCallback(
    async (submission: Submission) => {
      setError("");
      setMailto(undefined);
      setPhase("sending");
      try {
        await atLeast(sendToInbox(submission), minimumMs);
        setPhase("sent");
      } catch (reason) {
        console.error("Form delivery failed:", reason);
        setError("We couldn’t confirm that your message was delivered. Nothing you typed has been lost.");
        setMailto(mailtoLink(submission));
        setPhase("error");
      }
    },
    [minimumMs],
  );

  const reject = useCallback((message: string) => {
    setMailto(undefined);
    setError(message);
    setPhase("error");
  }, []);

  const reset = useCallback(() => {
    setError("");
    setMailto(undefined);
    setPhase("idle");
  }, []);

  return { phase, error, mailto, submit, reject, reset };
}
