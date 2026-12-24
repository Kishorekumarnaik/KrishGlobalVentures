import { motion, useReducedMotion, useScroll, useSpring, useTransform, type MotionValue } from "framer-motion";
import { ArrowUpRight, ExternalLink } from "lucide-react";
import { useRef, type ReactNode } from "react";
import { Engraving } from "../components/Engraving";
import { Glow, Reveal, SectionHeading, Tilt } from "../components/motion";
import { ventures } from "../data/site";
import { useMediaQuery } from "../lib/scroll";

/** Where each card starts: stacked on the centre card, then dealt out to its own column. */
const DEAL = [
  { x: "88%", y: 70, rotate: -9 },
  { x: "0%", y: 30, rotate: 2 },
  { x: "-88%", y: 70, rotate: 10 },
];

function DealtCard({ index, progress, children }: { index: number; progress: MotionValue<number>; children: ReactNode }) {
  const start = DEAL[index];
  const x = useTransform(progress, [0, 1], [start.x, "0%"]);
  const y = useTransform(progress, [0, 1], [start.y, 0]);
  const rotate = useTransform(progress, [0, 1], [start.rotate, 0]);
  const opacity = useTransform(progress, [0, 0.25], [0, 1]);
  return (
    <motion.div style={{ x, y, rotate, opacity, zIndex: index === 1 ? 2 : 1 }} className="relative h-full">
      {children}
    </motion.div>
  );
}

export function Businesses({ onOpen }: { onOpen: (id: string) => void }) {
  const deck = useRef<HTMLDivElement>(null);
  const calm = useReducedMotion();
  const wide = useMediaQuery("(min-width: 1024px)");
  const { scrollYProgress } = useScroll({ target: deck, offset: ["start 98%", "start 38%"] });
  const progress = useSpring(scrollYProgress, { stiffness: 110, damping: 24, mass: 0.5 });

  const cards = ventures.map((venture) => (
    <Tilt key={venture.id} className="h-full rounded-[28px]" max={5}>
      <article className="group flex h-full flex-col overflow-hidden rounded-[28px] bg-white ring-1 ring-[#171512]/10 transition-shadow duration-500 hover:shadow-[0_32px_70px_-28px_rgba(23,21,18,0.45)]">
        <div
          className={`relative flex h-56 items-center justify-center overflow-hidden ${venture.dark ? "bg-[#171512]" : "bg-[#ede2d1]"}`}
        >
          <Engraving
            pattern="rosette"
            tone={venture.dark ? "dark" : "light"}
            size={0.86}
            seed={venture.name.length}
            opacity={0.6}
            className="transition-transform duration-[1200ms] ease-out group-hover:scale-125"
          />
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(182,154,114,0.25),transparent_60%)]" />
          <img
            src={venture.logo}
            alt={`${venture.name} logo`}
            className="relative max-h-36 max-w-[70%] object-contain drop-shadow-2xl transition-transform duration-700 group-hover:scale-110"
          />
          <span
            className={`absolute left-5 top-5 rounded-full px-3 py-1 font-display text-[10px] font-bold tracking-[0.2em] backdrop-blur ${venture.dark ? "bg-white/10 text-white" : "bg-[#171512]/10 text-[#171512]"}`}
          >
            {venture.industry.split("·")[0].trim().toUpperCase()}
          </span>
        </div>
        <div className="flex flex-1 flex-col p-7">
          <h3 className="font-display text-xl font-extrabold tracking-[0.08em] text-[#171512]">{venture.name}</h3>
          {venture.legal && <p className="mt-1 text-xs font-medium text-[#302a23]/60">{venture.legal}</p>}
          <p className="mt-2 font-serif-display text-lg italic text-[#9a7f5c]">{venture.tagline}</p>
          <p className="mt-3 line-clamp-3 text-sm leading-relaxed text-[#302a23]/75">{venture.description}</p>
          <div className="mt-4 flex flex-wrap gap-1.5">
            {venture.capabilities.slice(0, 3).map((capability) => (
              <span
                key={capability}
                className="rounded-full bg-[#ede2d1] px-2.5 py-1 text-[11px] font-medium text-[#302a23]"
              >
                {capability}
              </span>
            ))}
            <span className="rounded-full bg-[#171512] px-2.5 py-1 text-[11px] font-medium text-white">
              +{venture.capabilities.length - 3} more
            </span>
          </div>
          <div className="mt-auto flex gap-2 pt-6">
            <button
              onClick={() => onOpen(venture.id)}
              className="sheen inline-flex flex-1 items-center justify-center gap-2 bg-[#171512] px-4 py-3 font-display text-[11px] font-bold tracking-[0.18em] text-[#f5efe4] transition-colors hover:bg-[#302a23]"
            >
              VIEW PROFILE
              <ArrowUpRight className="h-4 w-4" />
            </button>
            <a
              href={venture.website}
              target="_blank"
              rel="noreferrer"
              aria-label={`Visit ${venture.name}`}
              className="flex h-[46px] w-[46px] items-center justify-center rounded-full border border-[#171512]/15 text-[#171512] transition-colors hover:bg-[#171512] hover:text-white"
            >
              <ExternalLink className="h-4 w-4" />
            </a>
          </div>
        </div>
      </article>
    </Tilt>
  ));

  return (
    <section id="businesses" className="relative overflow-clip bg-[#f5efe4] py-24 sm:py-32">
      <Glow className="left-1/3 top-1/3 h-[30rem] w-[30rem]" tint="bg-[#e5d1b6]/50" />
      <Engraving seed={2.1} y={0.42} opacity={0.8} />
      <div className="relative mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading eyebrow="OUR BUSINESS PORTFOLIO" title={["Different Industries.", "One Vision."]} />
          <Reveal delay={0.15}>
            <p className="max-w-md leading-relaxed text-[#302a23]/80">
              Each venture within the KGV ecosystem has its own identity, business focus and development journey.
              Together, they represent our broader entrepreneurial ambition.
            </p>
          </Reveal>
        </div>

        <div ref={deck} className="mt-14 grid gap-6 lg:grid-cols-3">
          {cards.map((card, i) =>
            wide && !calm ? (
              <DealtCard key={ventures[i].id} index={i} progress={progress}>
                {card}
              </DealtCard>
            ) : (
              <Reveal key={ventures[i].id} from="zoom" className="h-full">
                {card}
              </Reveal>
            ),
          )}
        </div>
      </div>
    </section>
  );
}
