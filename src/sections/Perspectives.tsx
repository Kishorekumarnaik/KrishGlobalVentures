import { motion, useReducedMotion, useScroll, useSpring, useTransform } from "framer-motion";
import { Star } from "lucide-react";
import { useRef } from "react";
import { Engraving } from "../components/Engraving";
import { Glow, Reveal, RisingPanel, SectionHeading, Stagger } from "../components/motion";
import { useMediaQuery } from "../lib/scroll";

const VOICES = [
  {
    quote:
      "What stands out is the long-term thinking. Every conversation is about building something that lasts — not chasing the next short-term opportunity.",
    role: "Entrepreneur Partner",
    context: "Venture Development Discussion",
  },
  {
    quote:
      "Discipline and clarity. The group brings structure to ambition — strategy first, execution always, and a genuine commitment to reinvestment.",
    role: "Technology Collaborator",
    context: "Platform & AI Services",
  },
  {
    quote:
      "Each venture keeps its own identity, yet the shared vision is unmistakable. That balance of independence and direction is rare.",
    role: "Business Partner",
    context: "Strategic Collaboration",
  },
];

const star = {
  hidden: { scale: 0, rotate: -120, opacity: 0 },
  show: { scale: 1, rotate: 0, opacity: 1, transition: { type: "spring" as const, stiffness: 300, damping: 16 } },
};

export function Perspectives() {
  const ref = useRef<HTMLDivElement>(null);
  const calm = useReducedMotion();
  const wide = useMediaQuery("(min-width: 1024px)");
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const smooth = useSpring(scrollYProgress, { stiffness: 90, damping: 26 });
  const far = calm || !wide ? 0 : 1;
  const outer = useTransform(smooth, [0, 0.5, 1], [70 * far, 0, -30 * far]);
  const middle = useTransform(smooth, [0, 0.5, 1], [150 * far, 0, -60 * far]);

  return (
    <RisingPanel id="testimonials" behind="#f5efe4" className="py-24 sm:py-32">
      <Glow className="-right-32 top-0 h-96 w-96" tint="bg-[#b69a72]/15" />
      <Engraving seed={9.1} tone="dark" y={0.52} opacity={0.75} />
      <div className="relative mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <SectionHeading dark align="center" eyebrow="PERSPECTIVES" title={["Voices From", "The Ecosystem."]} />
        <Reveal delay={0.15}>
          <p className="mx-auto mt-6 max-w-xl text-center text-sm leading-relaxed text-white/60">
            Representative perspectives reflecting how partners experience working with the group's principles. Named
            client endorsements are published only when verified.
          </p>
        </Reveal>
        <div ref={ref} className="mt-14 grid gap-6 lg:grid-cols-3">
          {VOICES.map((voice, i) => (
            <motion.div key={voice.role} style={{ y: i === 1 ? middle : outer }} className="h-full">
              <Reveal delay={i * 0.12} from="flip" className="h-full">
                <figure className="group relative flex h-full flex-col overflow-hidden rounded-[24px] bg-[#25211d] p-8 ring-1 ring-white/10 transition-all duration-500 hover:-translate-y-2 hover:ring-[#b69a72]/50">
                  <div className="absolute -right-16 -top-16 h-44 w-44 rounded-full bg-[#b69a72]/0 blur-3xl transition-colors duration-700 group-hover:bg-[#b69a72]/25" />
                  <Stagger className="relative flex gap-1" delay={0.4 + i * 0.12} gap={0.08}>
                    {Array.from({ length: 5 }, (_, s) => (
                      <motion.span key={s} variants={star}>
                        <Star className="h-4 w-4 fill-[#b69a72] text-[#b69a72]" />
                      </motion.span>
                    ))}
                  </Stagger>
                  <blockquote className="font-serif-display relative mt-5 flex-1 text-2xl leading-snug italic text-[#f5efe4]">
                    “{voice.quote}”
                  </blockquote>
                  <figcaption className="relative mt-7 border-t border-white/10 pt-5">
                    <p className="font-display text-[12px] font-extrabold tracking-[0.18em] text-[#e5d1b6]">
                      {voice.role.toUpperCase()}
                    </p>
                    <p className="mt-1 text-xs text-white/55">{voice.context}</p>
                  </figcaption>
                </figure>
              </Reveal>
            </motion.div>
          ))}
        </div>
      </div>
    </RisingPanel>
  );
}
