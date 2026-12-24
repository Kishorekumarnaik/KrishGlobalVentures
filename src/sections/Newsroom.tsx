import { AnimatePresence, motion } from "framer-motion";
import { Bell, Newspaper } from "lucide-react";
import { useState, type FormEvent } from "react";
import { Engraving } from "../components/Engraving";
import { Flecks, SendError } from "../components/SealedEnvelope";
import { EASE, Glow, Reveal, SectionHeading, Stagger, staggerItem } from "../components/motion";
import { isEmail } from "../lib/submit";
import { useSubmission } from "../lib/useSubmission";

const TOPICS = [
  "Group Announcements",
  "Business Launches",
  "Corporate Developments",
  "Leadership Updates",
  "Partnerships",
  "Venture News",
];

export function Newsroom() {
  const [email, setEmail] = useState("");
  const [trap, setTrap] = useState("");
  const { phase, error, mailto, submit, reject } = useSubmission(1300);
  const sending = phase === "sending";

  const onSubmit = (event: FormEvent) => {
    event.preventDefault();
    if (sending) return;
    if (!isEmail(email)) {
      reject("Please enter a valid email address.");
      return;
    }
    submit({
      subject: "New KGV newsroom subscriber",
      fields: { form: "Newsroom — Be First To Know", email: email.trim() },
      trap,
    });
  };

  return (
    <section id="newsroom" className="relative overflow-clip bg-[#f5efe4] py-24 sm:py-32">
      <Glow className="-left-24 top-1/4 h-[26rem] w-[26rem]" tint="bg-[#e5d1b6]/60" />
      <Engraving seed={11.4} y={0.5} opacity={0.85} />
      <div className="relative mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading eyebrow="NEWSROOM" title={["The Latest", "From KGV."]} />
          <Reveal delay={0.15}>
            <p className="max-w-md leading-relaxed text-[#302a23]/85">
              A corporate publishing space for verified announcements only. We publish when there is something real to
              share — never fabricated news.
            </p>
          </Reveal>
        </div>

        <Stagger className="mt-10 flex flex-wrap gap-2" gap={0.07}>
          {TOPICS.map((topic) => (
            <motion.span
              key={topic}
              variants={staggerItem}
              className="rounded-full bg-white px-4 py-2 text-xs font-semibold text-[#302a23] ring-1 ring-[#171512]/10"
            >
              {topic}
            </motion.span>
          ))}
        </Stagger>

        <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-5">
          <Reveal from="left" className="lg:col-span-3">
            <div className="h-full rounded-[28px] bg-white p-8 ring-1 ring-[#171512]/10 sm:p-10">
              <span className="flex h-12 w-12 items-center justify-center rounded-full bg-[#171512] text-[#f5efe4]">
                <Newspaper className="h-5 w-5" />
              </span>
              <h3 className="font-serif-display mt-5 text-3xl font-medium text-[#171512]">Nothing to announce — yet.</h3>
              <p className="mt-3 max-w-lg leading-relaxed text-[#302a23]/80">
                The newsroom is being prepared. Verified group announcements, venture developments and leadership
                communications will appear here as they are confirmed. Until then, this space remains intentionally quiet
                — because credibility matters more than volume.
              </p>
              <Stagger className="mt-7 grid gap-3 sm:grid-cols-3" delay={0.25} gap={0.1}>
                {["Verified Only", "No Fabricated News", "Founder-Led"].map((label) => (
                  <motion.div
                    key={label}
                    variants={staggerItem}
                    className="flex items-center justify-center rounded-xl bg-[#ede2d1] px-4 py-3 text-center text-xs font-bold tracking-[0.12em] text-[#302a23]"
                  >
                    {label.toUpperCase()}
                  </motion.div>
                ))}
              </Stagger>
            </div>
          </Reveal>

          <Reveal from="right" delay={0.1} className="lg:col-span-2">
            <div className="relative h-full overflow-hidden rounded-[28px] bg-[#171512] p-8 text-[#f5efe4] sm:p-10">
              <Engraving pattern="rosette" tone="dark" x={0.95} y={0.1} size={0.7} opacity={0.6} />
              <motion.span
                className="relative flex h-12 w-12 origin-top items-center justify-center rounded-full bg-[#b69a72] text-[#171512]"
                animate={phase === "sent" ? { rotate: [0, -18, 15, -10, 6, 0] } : { rotate: 0 }}
                transition={{ duration: 0.9 }}
              >
                <Bell className="h-5 w-5" />
              </motion.span>
              <h3 className="font-serif-display relative mt-5 text-3xl font-medium">Be First To Know</h3>
              <p className="relative mt-3 text-sm leading-relaxed text-white/70">
                Subscribe for verified KGV announcements. One thoughtful update at a time — no noise.
              </p>

              <div className="relative mt-6" role="status" aria-live="polite">
                <AnimatePresence mode="wait" initial={false}>
                  {phase === "sent" ? (
                    <motion.div
                      key="done"
                      initial={{ opacity: 0, scale: 0.92 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ duration: 0.6, ease: EASE }}
                      className="relative flex items-center gap-3 rounded-xl bg-white/10 px-4 py-3.5 text-sm text-white ring-1 ring-[#b69a72]/60"
                    >
                      <svg viewBox="0 0 24 24" className="h-5 w-5 shrink-0" aria-hidden="true">
                        <motion.path
                          d="M4 12.5 L10 18 L20 7"
                          fill="none"
                          stroke="#e5d1b6"
                          strokeWidth="2.4"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          initial={{ pathLength: 0 }}
                          animate={{ pathLength: 1 }}
                          transition={{ delay: 0.25, duration: 0.5 }}
                        />
                      </svg>
                      Subscribed. Welcome to the group.
                      <Flecks delay={0.15} scale={0.9} />
                    </motion.div>
                  ) : (
                    <motion.form
                      key="form"
                      exit={{ opacity: 0, scale: 0.94, transition: { duration: 0.25 } }}
                      className="flex gap-2"
                      onSubmit={onSubmit}
                      noValidate
                    >
                      <input
                        type="email"
                        name="email"
                        required
                        autoComplete="email"
                        aria-label="Your email"
                        value={email}
                        readOnly={sending}
                        onChange={(event) => setEmail(event.target.value)}
                        placeholder="Your email"
                        className="min-w-0 flex-1 rounded-xl bg-[#25211d] px-4 py-3.5 text-sm text-white placeholder:text-white/45 ring-1 ring-white/15 outline-none transition-all duration-300 focus:ring-2 focus:ring-[#b69a72]"
                      />
                      <input
                        type="text"
                        name="_honey"
                        value={trap}
                        onChange={(event) => setTrap(event.target.value)}
                        className="hidden"
                        tabIndex={-1}
                        autoComplete="off"
                        aria-hidden="true"
                      />
                      <button
                        type="submit"
                        disabled={sending}
                        className="relative w-[86px] shrink-0 overflow-hidden rounded-xl bg-[#f5efe4] py-3.5 font-display text-[11px] font-bold tracking-[0.18em] text-[#171512] transition-colors hover:bg-[#e5d1b6]"
                      >
                        {sending && (
                          <motion.span
                            className="absolute inset-0 origin-left bg-[#b69a72]"
                            initial={{ scaleX: 0 }}
                            animate={{ scaleX: 0.94 }}
                            transition={{ duration: 3, ease: EASE }}
                          />
                        )}
                        <span className="relative">{sending ? "JOINING" : "JOIN"}</span>
                      </button>
                    </motion.form>
                  )}
                </AnimatePresence>
                {error && <SendError message={error} mailto={mailto} dark />}
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
