import { motion, useInView, useReducedMotion, useScroll, useTransform, type Variants } from "framer-motion";
import { Component, useRef, useState, type ReactNode } from "react";
import { Engraving } from "../components/Engraving";
import HeroScene from "../components/HeroScene";
import { EASE } from "../components/motion";
import { assets } from "../data/site";

const canUseWebGL = () => {
  try {
    const canvas = document.createElement("canvas");
    return Boolean(canvas.getContext("webgl2") || canvas.getContext("webgl"));
  } catch {
    return false;
  }
};

/** If the 3D scene fails for any reason, the engraved backdrop carries the hero on its own. */
class SceneBoundary extends Component<{ children: ReactNode }, { failed: boolean }> {
  state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  render() {
    return this.state.failed ? null : this.props.children;
  }
}

const rise: Variants = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.95, ease: EASE } },
};

const line: Variants = {
  hidden: { y: "112%", rotate: 3 },
  show: { y: "0%", rotate: 0, transition: { duration: 1.3, ease: EASE } },
};

export function Hero({ onExplore }: { onExplore: () => void }) {
  const ref = useRef<HTMLElement>(null);
  const [webgl] = useState(canUseWebGL);
  const calm = Boolean(useReducedMotion());
  const active = useInView(ref);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const backdropY = useTransform(scrollYProgress, [0, 1], ["0%", calm ? "0%" : "32%"]);
  const y = useTransform(scrollYProgress, [0, 1], [0, calm ? 0 : 160]);
  const opacity = useTransform(scrollYProgress, [0, 0.62], [1, 0]);
  const scale = useTransform(scrollYProgress, [0, 0.7], [1, calm ? 1 : 0.94]);

  return (
    <section ref={ref} id="home" className="relative min-h-[100svh] overflow-clip bg-[#171512]">
      <motion.div className="absolute inset-0" style={{ y: backdropY }}>
        <motion.div
          className="absolute inset-0"
          initial={{ opacity: 0, scale: 0.86 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 2.4, ease: EASE }}
        >
          <Engraving pattern="rosette" tone="dark" size={0.66} y={0.49} opacity={0.75} />
        </motion.div>
        {webgl && (
          <SceneBoundary>
            <div className="absolute inset-0">
              <HeroScene active={active} progress={scrollYProgress} calm={calm} />
            </div>
          </SceneBoundary>
        )}
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(23,21,18,0.34)_0%,rgba(23,21,18,0.5)_70%,#171512_100%)]" />
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-[#171512] to-transparent" />
      </motion.div>

      <motion.div style={{ y, opacity, scale }} className="relative z-10">
        <motion.div
          initial="hidden"
          animate="show"
          variants={{ hidden: {}, show: { transition: { delayChildren: 0.15, staggerChildren: 0.13 } } }}
          className="mx-auto flex min-h-[100svh] max-w-[1440px] flex-col items-center justify-center px-5 pb-24 pt-32 text-center sm:px-8"
        >
          <motion.div
            variants={{
              hidden: { opacity: 0, scale: 0.6, rotate: -40 },
              show: { opacity: 1, scale: 1, rotate: 0, transition: { duration: 1.4, ease: EASE } },
            }}
            className="relative"
          >
            <div className="absolute -inset-10 rounded-full bg-[#b69a72]/15 blur-3xl" />
            <div className="relative flex h-28 w-28 items-center justify-center overflow-hidden rounded-full bg-[#f5efe4] shadow-[0_24px_60px_-16px_rgba(0,0,0,0.7)] ring-2 ring-[#b69a72] sm:h-36 sm:w-36">
              <img src={assets.kgvLogo} alt="The KGV Group emblem" className="h-full w-full object-cover" />
            </div>
          </motion.div>

          <motion.p
            variants={{
              hidden: { opacity: 0, letterSpacing: "0.7em" },
              show: { opacity: 1, letterSpacing: "0.42em", transition: { duration: 1.4, ease: EASE } },
            }}
            className="mt-8 font-display text-[11px] font-bold text-[#cbb99f]"
          >
            KRISH GLOBAL VENTURES · PRIVATELY HELD DIVERSIFIED BUSINESS GROUP
          </motion.p>

          <h1 className="font-serif-display mt-5 max-w-5xl text-5xl font-medium leading-[0.98] tracking-tight text-balance text-[#f5efe4] sm:text-7xl lg:text-[92px]">
            <span className="-mb-[0.18em] block overflow-hidden px-[0.1em] pb-[0.18em]">
              <motion.span variants={line} className="block origin-bottom-left">
                Building Businesses.
              </motion.span>
            </span>
            <span className="-mb-[0.18em] block overflow-hidden px-[0.1em] pb-[0.18em]">
              <motion.span variants={line} className="block origin-bottom-left font-normal italic text-[#e5d1b6]">
                Shaping What Comes Next.
              </motion.span>
            </span>
          </h1>

          <motion.p variants={rise} className="mt-6 max-w-2xl text-base leading-relaxed text-white/70 sm:text-lg">
            A diversified business group driven by vision, developed through execution and shaped by opportunities across
            industries.
          </motion.p>
          <motion.p variants={rise} className="mt-3 font-serif-display text-xl italic text-[#cbb99f]">
            Different ventures. Distinct industries. One entrepreneurial vision.
          </motion.p>

          <motion.div variants={rise} className="mt-10 flex flex-col items-center gap-3 sm:flex-row">
            <button
              onClick={onExplore}
              className="sheen group inline-flex items-center gap-3 bg-[#f5efe4] px-8 py-4 font-display text-[12px] font-bold tracking-[0.22em] text-[#171512] transition-colors hover:bg-[#e5d1b6] active:scale-[0.98]"
            >
              EXPLORE OUR BUSINESSES
              <span className="transition-transform group-hover:translate-x-1.5">→</span>
            </button>
            <a
              href="#about"
              className="inline-flex items-center gap-3 border border-white/25 px-8 py-4 font-display text-[12px] font-bold tracking-[0.22em] text-white transition-all hover:border-[#b69a72] hover:bg-white/5 active:scale-[0.98]"
            >
              DISCOVER THE KGV GROUP
            </a>
          </motion.div>

          <motion.div
            variants={rise}
            className="mt-14 flex flex-wrap items-center justify-center gap-x-8 gap-y-3 font-display text-[10px] font-bold tracking-[0.28em] text-white/55"
          >
            <span>FINANCIAL TECHNOLOGY</span>
            <span className="h-1 w-1 rounded-full bg-[#b69a72]" />
            <span>ARTIFICIAL INTELLIGENCE</span>
            <span className="h-1 w-1 rounded-full bg-[#b69a72]" />
            <span>DIGITAL COMMERCE</span>
          </motion.div>
        </motion.div>
      </motion.div>

      <motion.a
        href="#about"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.8 }}
        className="absolute bottom-6 left-1/2 z-10 -translate-x-1/2"
        aria-label="Scroll down"
      >
        <motion.span
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 2 }}
          className="flex h-11 w-11 items-center justify-center rounded-full border border-white/20 text-[#cbb99f] transition-colors hover:border-[#b69a72]"
        >
          ↓
        </motion.span>
      </motion.a>
    </section>
  );
}
