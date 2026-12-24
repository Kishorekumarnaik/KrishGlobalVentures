import { motion, type Variants } from "framer-motion";
import { useEffect, useRef, type ReactNode } from "react";
import { scrollToTarget } from "../lib/scroll";
import { EASE } from "./motion";

export type SendPhase = "idle" | "sending" | "sent" | "error";

/** Gold flecks thrown out by the seal. Fixed positions keep every burst balanced. */
const FLECKS = Array.from({ length: 26 }, (_, i) => {
  const angle = (i / 26) * Math.PI * 2 + (i % 3) * 0.21;
  const reach = 78 + ((i * 37) % 70);
  return {
    x: Math.cos(angle) * reach,
    y: Math.sin(angle) * reach * 0.82,
    size: 4 + (i % 4) * 1.6,
    color: ["#b69a72", "#e5d1b6", "#9a7f5c"][i % 3],
    delay: (i % 5) * 0.02,
  };
});

export function Flecks({ delay = 0, scale = 1 }: { delay?: number; scale?: number }) {
  return (
    <span className="pointer-events-none absolute left-1/2 top-1/2" aria-hidden="true">
      {FLECKS.map((f, i) => (
        <motion.span
          key={i}
          className="absolute block"
          style={{ width: f.size, height: f.size, marginLeft: -f.size / 2, marginTop: -f.size / 2, backgroundColor: f.color }}
          initial={{ x: 0, y: 0, rotate: 45, scale: 0, opacity: 0 }}
          animate={{
            x: [0, f.x * scale, f.x * scale * 1.12],
            y: [0, f.y * scale, f.y * scale + 46 * scale],
            rotate: [45, 200, 330],
            scale: [0, 1, 0.2],
            opacity: [0, 1, 0],
          }}
          transition={{ duration: 1.5, delay: delay + f.delay, times: [0, 0.4, 1], ease: "easeOut" }}
        />
      ))}
    </span>
  );
}

const textItem: Variants = {
  hidden: { opacity: 0, y: 18 },
  show: { opacity: 1, y: 0, transition: { duration: 0.8, ease: EASE } },
};

/**
 * The submission sequence. While the request is in flight a letter is written and
 * slipped into an envelope; once delivery is confirmed the flap closes, a wax seal is
 * stamped, the envelope departs and the confirmation is drawn in its place.
 */
export function SealedEnvelope({
  phase,
  dark = false,
  sendingLabel,
  children,
}: {
  phase: "sending" | "sent";
  dark?: boolean;
  sendingLabel: string;
  children: ReactNode;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const sent = phase === "sent";
  const paper = dark ? "#f5efe4" : "#ffffff";
  const back = dark ? "#3a332a" : "#cdb48f";
  const front = dark ? "#4a4136" : "#e5d1b6";
  const edge = dark ? "#b69a72" : "#9a7f5c";

  // On phones the form can be taller than the screen, so bring the sequence into view.
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    if (rect.top < 90 || rect.bottom > window.innerHeight - 20) {
      scrollToTarget(el, -Math.max(110, (window.innerHeight - rect.height) / 2));
    }
  }, []);

  return (
    <div ref={ref} className="flex w-full flex-col items-center text-center" role="status" aria-live="polite">
      <div className={`relative ${dark ? "h-[208px] w-[235px]" : "h-[270px] w-[305px]"}`}>
        {/* Orbit: the group's gold rings, turning while the message travels */}
        <motion.svg
          viewBox="0 0 260 230"
          className="absolute inset-0 h-full w-full overflow-visible"
          initial={{ opacity: 0 }}
          animate={{ opacity: sent ? 0 : 1 }}
          transition={{ duration: 0.5 }}
          aria-hidden="true"
        >
          <circle cx="130" cy="122" r="112" fill="none" stroke={edge} strokeOpacity="0.28" strokeWidth="1" />
          <motion.g
            style={{ transformBox: "view-box", transformOrigin: "130px 122px" }}
            animate={{ rotate: 360 }}
            transition={{ duration: 2.6, repeat: Infinity, ease: "linear" }}
          >
            <circle cx="130" cy="122" r="112" fill="none" stroke={edge} strokeWidth="2" strokeLinecap="round" strokeDasharray="150 554" />
            <rect x="126" y="6" width="8" height="8" fill="#b69a72" transform="rotate(45 130 10)" />
          </motion.g>
        </motion.svg>

        {/* Envelope */}
        <motion.svg
          viewBox="0 0 260 230"
          className="absolute inset-0 h-full w-full overflow-visible"
          initial={{ opacity: 0, y: 26, scale: 0.9 }}
          animate={
            sent
              ? { opacity: [1, 1, 0], y: [0, 10, -210], x: [0, 0, 60], scale: [1, 0.97, 0.55], rotate: [0, -2, 9] }
              : { opacity: 1, y: 0, scale: 1 }
          }
          transition={
            sent
              ? { delay: 1.15, duration: 0.95, times: [0, 0.25, 1], ease: ["easeOut", "easeIn"] }
              : { duration: 0.6, ease: EASE }
          }
          aria-hidden="true"
        >
          <rect x="52" y="86" width="156" height="104" rx="6" fill={back} />
          {/* open flap, behind the letter */}
          <motion.path
            d="M54 88 L130 30 L206 88 Z"
            fill={back}
            stroke={edge}
            strokeWidth="1"
            style={{ transformBox: "fill-box", transformOrigin: "50% 100%" }}
            animate={{ scaleY: sent ? 0 : 1 }}
            transition={{ duration: 0.22, ease: "easeIn" }}
          />
          {/* letter */}
          <motion.g
            initial={{ y: -96, opacity: 0 }}
            animate={sent ? { y: 20, opacity: 1 } : { y: [-96, -58, -58, 0], opacity: [0, 1, 1, 1] }}
            transition={sent ? { duration: 0.25 } : { duration: 1.9, times: [0, 0.2, 0.68, 1], ease: "easeInOut" }}
          >
            <rect x="66" y="72" width="128" height="96" rx="3" fill={paper} stroke={edge} strokeOpacity="0.4" />
            {[0, 1, 2, 3].map((i) => (
              <motion.path
                key={i}
                d={`M80 ${90 + i * 13} H${[170, 180, 160, 126][i]}`}
                stroke={i === 0 ? "#171512" : "#b69a72"}
                strokeWidth={i === 0 ? 3 : 2}
                strokeLinecap="round"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ delay: 0.35 + i * 0.2, duration: 0.3, ease: "easeInOut" }}
              />
            ))}
          </motion.g>
          {/* front pocket */}
          <path d="M52 88 L130 146 L208 88 V184 a6 6 0 0 1 -6 6 H58 a6 6 0 0 1 -6 -6 Z" fill={front} />
          <path d="M54 188 L112 136 M206 188 L148 136" stroke={edge} strokeOpacity="0.55" strokeWidth="1" />
          {/* closed flap */}
          <motion.path
            d="M52 86 H208 V90 L134 152 a6 6 0 0 1 -8 0 L52 90 Z"
            fill={front}
            stroke={edge}
            strokeOpacity="0.8"
            strokeWidth="1"
            style={{ transformBox: "fill-box", transformOrigin: "50% 0%" }}
            initial={{ scaleY: 0 }}
            animate={{ scaleY: sent ? 1 : 0 }}
            transition={{ delay: sent ? 0.2 : 0, duration: 0.32, ease: EASE }}
          />
          {/* wax seal */}
          <motion.g
            style={{ transformBox: "fill-box", transformOrigin: "50% 50%" }}
            initial={{ scale: 2.6, opacity: 0, rotate: -24 }}
            animate={sent ? { scale: 1, opacity: 1, rotate: 0 } : { scale: 2.6, opacity: 0, rotate: -24 }}
            transition={{ delay: sent ? 0.55 : 0, type: "spring", stiffness: 420, damping: 20 }}
          >
            <path
              d="M130 118 c8 -2 12 3 17 7 c6 3 8 9 6 15 c1 7 -4 11 -9 15 c-5 5 -11 5 -17 3 c-7 0 -12 -4 -15 -10 c-5 -5 -5 -12 -1 -17 c2 -8 10 -13 19 -13 Z"
              fill="#9a7f5c"
            />
            <circle cx="131" cy="139" r="14.5" fill="#b69a72" stroke="#e5d1b6" strokeWidth="1" />
            <text x="131" y="143.5" textAnchor="middle" fontSize="12" fontWeight="700" fill="#171512" fontFamily="Cormorant Garamond, serif">
              KGV
            </text>
          </motion.g>
        </motion.svg>

        {sent && (
          <>
            <motion.span
              className="absolute left-1/2 top-[60%] h-10 w-10 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-[#b69a72]"
              initial={{ scale: 0.6, opacity: 0 }}
              animate={{ scale: [0.6, 5], opacity: [0.9, 0] }}
              transition={{ delay: 0.62, duration: 0.8, ease: "easeOut" }}
              aria-hidden="true"
            />
            {/* confirmation medallion */}
            <div className="absolute inset-0 flex items-center justify-center" aria-hidden="true">
              <div className="relative">
                <svg viewBox="0 0 120 120" className={`overflow-visible ${dark ? "h-28 w-28" : "h-36 w-36"}`}>
                  <motion.circle
                    cx="60"
                    cy="60"
                    r="54"
                    fill="none"
                    stroke="#b69a72"
                    strokeWidth="2.5"
                    initial={{ pathLength: 0, rotate: -90, opacity: 0 }}
                    animate={{ pathLength: 1, opacity: 1 }}
                    transition={{ delay: 1.75, duration: 0.8, ease: EASE, opacity: { delay: 1.75, duration: 0.01 } }}
                  />
                  <motion.circle
                    cx="60"
                    cy="60"
                    r="45"
                    fill={dark ? "#b69a72" : "#171512"}
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ delay: 1.95, type: "spring", stiffness: 260, damping: 17 }}
                  />
                  <motion.path
                    d="M41 61 L55 75 L81 46"
                    fill="none"
                    stroke={dark ? "#171512" : "#f5efe4"}
                    strokeWidth="5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    initial={{ pathLength: 0, opacity: 0 }}
                    animate={{ pathLength: 1, opacity: 1 }}
                    transition={{ delay: 2.25, duration: 0.5, ease: "easeOut", opacity: { delay: 2.25, duration: 0.01 } }}
                  />
                </svg>
                <Flecks delay={2.05} />
              </div>
            </div>
          </>
        )}
      </div>

      {sent ? (
        <motion.div
          key="sent"
          initial="hidden"
          animate="show"
          variants={{ hidden: {}, show: { transition: { delayChildren: 2.2, staggerChildren: 0.12 } } }}
        >
          {children}
        </motion.div>
      ) : (
        <motion.p
          key="sending"
          initial={{ opacity: 0 }}
          animate={{ opacity: [0.45, 1, 0.45] }}
          transition={{ duration: 1.8, repeat: Infinity }}
          className={`mt-6 font-display text-[11px] font-bold tracking-[0.28em] ${dark ? "text-[#cbb99f]" : "text-[#9a7f5c]"}`}
        >
          {sendingLabel}
        </motion.p>
      )}
    </div>
  );
}

export function SentLine({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <motion.div variants={textItem} className={className}>
      {children}
    </motion.div>
  );
}

/** Shown when delivery could not be confirmed. The visitor's text stays in the form. */
export function SendError({ message, mailto, dark = false }: { message: string; mailto?: string; dark?: boolean }) {
  return (
    <motion.div
      role="alert"
      initial={{ opacity: 0, x: 0 }}
      animate={{ opacity: 1, x: [0, -9, 8, -5, 3, 0] }}
      transition={{ duration: 0.5 }}
      className={`mt-3 rounded-lg px-4 py-3 text-xs font-medium ring-1 ${dark ? "bg-white/5 text-[#f0c9b8] ring-[#f0c9b8]/30" : "bg-red-50 text-red-700 ring-red-200"}`}
    >
      {message}
      {mailto && (
        <a
          href={mailto}
          className={`ml-1 font-bold underline underline-offset-4 ${dark ? "text-[#f5efe4]" : "text-[#171512]"}`}
        >
          Send it from your email app instead
        </a>
      )}
    </motion.div>
  );
}
