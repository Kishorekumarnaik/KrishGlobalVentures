import { motion, useMotionValueEvent, useReducedMotion, useScroll, useSpring, useTransform } from "framer-motion";
import { useRef, useState } from "react";
import { Engraving } from "../components/Engraving";
import { ButtonLink, Glow, Reveal, RisingPanel, RollingDigit, SectionHeading } from "../components/motion";

const STEPS = [
  { n: "01", title: "IDENTIFY", text: "Recognise opportunities and understand market needs." },
  { n: "02", title: "DEVELOP", text: "Build the strategy, structure and capabilities." },
  { n: "03", title: "EXECUTE", text: "Transform plans into practical business operations." },
  { n: "04", title: "EVOLVE", text: "Improve, expand and adapt for the future." },
];

const FIGURES: [number, string][] = [
  [3, "Featured Ventures"],
  [4, "Principles"],
  [1, "Shared Vision"],
];

export function Approach() {
  const track = useRef<HTMLDivElement>(null);
  const calm = useReducedMotion();
  const [reached, setReached] = useState(calm ? 4 : 0);
  const { scrollYProgress } = useScroll({ target: track, offset: ["start 82%", "end 48%"] });
  const progress = useSpring(scrollYProgress, { stiffness: 90, damping: 26 });
  const travel = useTransform(progress, (v) => `${Math.min(Math.max(v, 0), 1) * 100}%`);

  useMotionValueEvent(progress, "change", (v) => {
    if (calm) return;
    setReached(v < 0.02 ? 0 : Math.min(4, Math.floor(v * 4 + 0.04) + 1));
  });

  return (
    <RisingPanel id="approach" behind="#ede2d1" className="py-24 sm:py-32">
      <Glow className="left-1/2 top-0 h-96 w-[700px] max-w-full -translate-x-1/2" tint="bg-[#b69a72]/12" />
      <Engraving pattern="rosette" tone="dark" x={0.5} y={0.5} size={0.8} opacity={0.42} />

      <div className="relative mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <SectionHeading dark align="center" eyebrow="OUR APPROACH" title={["From Opportunity", "To Enterprise."]} />

        <div ref={track} className="relative mt-16">
          <div className="absolute inset-x-0 top-8 hidden h-px bg-white/10 lg:block" />
          <motion.div
            style={{ scaleX: progress }}
            className="absolute inset-x-0 top-8 hidden h-px origin-left bg-gradient-to-r from-[#b69a72] via-[#e5d1b6] to-[#b69a72] lg:block"
          />
          <motion.div
            style={{ left: travel }}
            className="absolute top-8 hidden -translate-x-1/2 -translate-y-1/2 lg:block"
            aria-hidden="true"
          >
            <span className="absolute left-1/2 top-1/2 h-14 w-14 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#e5d1b6]/35 blur-xl" />
            <span className="relative block h-2.5 w-2.5 rotate-45 bg-[#f5efe4]" />
          </motion.div>

          <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
            {STEPS.map((step, i) => {
              const lit = reached > i;
              return (
                <div key={step.n} className="relative text-center lg:text-left">
                  <div className="relative mx-auto h-16 w-16 lg:mx-0">
                    <span
                      className={`absolute inset-0 rounded-full border border-[#e5d1b6] transition-all duration-1000 ease-out ${lit ? "scale-[1.7] opacity-0" : "scale-100 opacity-0"}`}
                      style={lit ? { transitionProperty: "scale, opacity" } : undefined}
                    />
                    <div
                      className={`relative flex h-16 w-16 items-center justify-center rounded-full border font-serif-display text-2xl transition-all duration-700 ${lit ? "border-[#e5d1b6] bg-[#b69a72] text-[#171512] shadow-[0_0_44px_-4px_rgba(182,154,114,0.75)]" : "border-[#b69a72]/50 bg-[#25211d] text-[#e5d1b6]"}`}
                    >
                      {step.n}
                    </div>
                  </div>
                  <div
                    className={`transition-all duration-700 ${lit ? "translate-y-0 opacity-100" : "translate-y-3 opacity-40"}`}
                  >
                    <h3 className="mt-6 font-display text-lg font-extrabold tracking-[0.2em]">{step.title}</h3>
                    <p className="mx-auto mt-3 max-w-xs leading-relaxed text-white/70 lg:mx-0">{step.text}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <div id="vision" className="mt-28 grid items-center gap-12 lg:grid-cols-2">
          <div>
            <SectionHeading dark eyebrow="OUR VISION" title={["The Future Is Built.", "Not Waited For."]} />
            <Reveal delay={0.12}>
              <p className="mt-7 max-w-xl leading-relaxed text-white/70">
                Our ambition is to develop a diversified group of businesses that create meaningful solutions, embrace
                innovation and pursue opportunities across an evolving economy.
              </p>
              <p className="mt-4 max-w-xl leading-relaxed text-white/70">
                We believe in building enterprises that can adapt, improve and grow through changing markets and
                emerging technologies.
              </p>
            </Reveal>
            <Reveal delay={0.2}>
              <div className="mt-8 flex flex-wrap gap-3">
                <ButtonLink href="#contact" variant="light">
                  CONNECT WITH KGV
                </ButtonLink>
              </div>
            </Reveal>
          </div>

          <Reveal delay={0.15} from="right">
            <div className="relative overflow-hidden rounded-[28px] bg-[#25211d] p-8 ring-1 ring-white/10 sm:p-10">
              <div className="drift absolute -right-20 -top-20 h-64 w-64 rounded-full bg-[#b69a72]/20 blur-3xl" />
              <p className="font-serif-display relative text-3xl leading-snug italic text-[#f5efe4] sm:text-4xl">
                “More than a business group. A vision to build.”
              </p>
              <div className="relative mt-8 grid grid-cols-3 gap-3 text-center sm:gap-4">
                {FIGURES.map(([value, label]) => (
                  <div key={label} className="rounded-2xl bg-white/5 px-2 py-4 ring-1 ring-white/10 sm:p-4">
                    <p className="font-serif-display text-4xl text-[#e5d1b6]">
                      <RollingDigit value={value} />
                    </p>
                    <p className="mt-1 font-display text-[10px] font-bold tracking-[0.14em] text-white/60 sm:tracking-[0.18em]">
                      {label.toUpperCase()}
                    </p>
                  </div>
                ))}
              </div>
              <p className="relative mt-6 text-xs leading-relaxed text-white/50">
                Krish Global Ventures is presented as a privately held diversified business group. Venture entities
                retain their distinct identities and operating models.
              </p>
            </div>
          </Reveal>
        </div>
      </div>
    </RisingPanel>
  );
}
