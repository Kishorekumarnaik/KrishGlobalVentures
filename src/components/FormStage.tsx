import { AnimatePresence, motion } from "framer-motion";
import { useRef, type ReactNode } from "react";
import { SealedEnvelope, type SendPhase } from "./SealedEnvelope";
import { EASE } from "./motion";

/**
 * Swaps a form for the envelope sequence without the page jumping: the panel keeps the
 * form's height while the message is being sent and confirmed.
 */
export function FormStage({
  phase,
  dark = false,
  sendingLabel,
  form,
  success,
}: {
  phase: SendPhase;
  dark?: boolean;
  sendingLabel: string;
  form: ReactNode;
  success: ReactNode;
}) {
  const shell = useRef<HTMLDivElement>(null);
  const height = useRef<number>(undefined);
  const busy = phase === "sending" || phase === "sent";

  if (!busy && shell.current) height.current = undefined;
  if (busy && height.current === undefined && shell.current) height.current = shell.current.offsetHeight;

  return (
    <div ref={shell} className="flex flex-col justify-center" style={{ minHeight: busy ? height.current : undefined }}>
      <AnimatePresence mode="wait" initial={false}>
        {busy ? (
          <motion.div
            key="envelope"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, transition: { duration: 0.25 } }}
          >
            <SealedEnvelope phase={phase} dark={dark} sendingLabel={sendingLabel}>
              {success}
            </SealedEnvelope>
          </motion.div>
        ) : (
          <motion.div
            key="form"
            style={{ transformOrigin: "50% 40%", transformPerspective: 1000 }}
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0, scale: 1, scaleY: 1, rotateX: 0 }}
            exit={{ opacity: 0, scale: 0.72, scaleY: 0.35, rotateX: 34, transition: { duration: 0.42, ease: [0.6, 0, 0.8, 0.3] } }}
            transition={{ duration: 0.6, ease: EASE }}
          >
            {form}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
