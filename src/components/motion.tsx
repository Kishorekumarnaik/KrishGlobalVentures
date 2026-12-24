import {
  motion,
  useAnimationFrame,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  useVelocity,
  type MotionValue,
  type Variants,
} from "framer-motion";
import { useRef, type MouseEventHandler, type PointerEvent, type ReactNode } from "react";

export const EASE = [0.22, 1, 0.36, 1] as const;

type RevealFrom = "up" | "left" | "right" | "flip" | "zoom";

const START: Record<RevealFrom, Record<string, number>> = {
  up: { opacity: 0, y: 28 },
  left: { opacity: 0, x: -48 },
  right: { opacity: 0, x: 48 },
  flip: { opacity: 0, y: 60, rotateX: -32 },
  zoom: { opacity: 0, scale: 0.92, y: 24 },
};

export function Reveal({
  children,
  delay = 0,
  from = "up",
  className = "",
}: {
  children: ReactNode;
  delay?: number;
  from?: RevealFrom;
  className?: string;
}) {
  return (
    <motion.div
      className={className}
      style={from === "flip" ? { transformPerspective: 1100, transformOrigin: "50% 100%" } : undefined}
      initial={START[from]}
      whileInView={{ opacity: 1, x: 0, y: 0, scale: 1, rotateX: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: from === "flip" ? 1.1 : 0.9, delay, ease: EASE }}
    >
      {children}
    </motion.div>
  );
}

/** Children animate one after another; pair with `staggerItem`. */
export function Stagger({
  children,
  className = "",
  delay = 0,
  gap = 0.06,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
  gap?: number;
}) {
  return (
    <motion.div
      className={className}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: "-60px" }}
      variants={{ hidden: {}, show: { transition: { staggerChildren: gap, delayChildren: delay } } }}
    >
      {children}
    </motion.div>
  );
}

export const staggerItem: Variants = {
  hidden: { opacity: 0, y: 14, scale: 0.94 },
  show: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.6, ease: EASE } },
};

const lineVariants: Variants = {
  hidden: { y: "112%", rotate: 2.5 },
  show: { y: "0%", rotate: 0, transition: { duration: 1.15, ease: EASE } },
};

/** Two-line section title: each line rises out of its own baseline. */
export function SectionHeading({
  eyebrow,
  title,
  dark = false,
  align = "left",
}: {
  eyebrow: string;
  title: [string, string];
  dark?: boolean;
  align?: "left" | "center";
}) {
  const center = align === "center";
  return (
    <motion.div
      className={center ? "flex flex-col items-center text-center" : ""}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: "-80px" }}
      variants={{ hidden: {}, show: { transition: { staggerChildren: 0.11 } } }}
    >
      <div className="flex items-center gap-4">
        <motion.span
          className="h-px w-10 origin-left bg-[#b69a72]"
          variants={{ hidden: { scaleX: 0 }, show: { scaleX: 1, transition: { duration: 0.9, ease: EASE } } }}
        />
        <motion.span
          className={`font-display text-[11px] font-bold ${dark ? "text-[#cbb99f]" : "text-[#9a7f5c]"}`}
          variants={{
            hidden: { opacity: 0, letterSpacing: "0.6em" },
            show: { opacity: 1, letterSpacing: "0.32em", transition: { duration: 1.1, ease: EASE } },
          }}
        >
          {eyebrow}
        </motion.span>
      </div>
      <h2
        className={`font-serif-display mt-5 text-4xl leading-[1.05] font-medium tracking-tight text-balance sm:text-5xl lg:text-6xl ${dark ? "text-[#f5efe4]" : "text-[#171512]"}`}
      >
        {title.map((line, i) => (
          <span key={line} className="-mx-[0.12em] -mb-[0.16em] block overflow-hidden px-[0.12em] pb-[0.16em]">
            <motion.span
              variants={lineVariants}
              className={`block origin-bottom-left ${i === 1 ? `italic ${dark ? "text-[#e5d1b6]" : "text-[#9a7f5c]"}` : ""}`}
            >
              {line}
            </motion.span>
          </span>
        ))}
      </h2>
    </motion.div>
  );
}

function Word({ children, progress, range }: { children: string; progress: MotionValue<number>; range: [number, number] }) {
  const opacity = useTransform(progress, range, [0.22, 1]);
  return <motion.span style={{ opacity }}>{children}</motion.span>;
}

/** Text that inks in word by word as it is scrolled through. */
export function ScrollWords({ text, className = "" }: { text: string; className?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const calm = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 88%", "end 58%"] });
  if (calm) return <span className={className}>{text}</span>;
  const words = text.split(" ");
  return (
    <span ref={ref} className={`block ${className}`}>
      {words.map((word, i) => (
        <Word key={i} progress={scrollYProgress} range={[i / words.length, (i + 1) / words.length]}>
          {i < words.length - 1 ? `${word} ` : word}
        </Word>
      ))}
    </span>
  );
}

/** Follows the pointer with a gentle 3D tilt and a moving highlight. */
export function Tilt({ children, className = "", max = 7 }: { children: ReactNode; className?: string; max?: number }) {
  const calm = useReducedMotion();
  const px = useMotionValue(0.5);
  const py = useMotionValue(0.5);
  const glow = useSpring(0, { stiffness: 160, damping: 24 });
  const rotateY = useSpring(useTransform(px, [0, 1], [-max, max]), { stiffness: 160, damping: 18 });
  const rotateX = useSpring(useTransform(py, [0, 1], [max, -max]), { stiffness: 160, damping: 18 });
  const gx = useTransform(px, (v) => `${v * 100}%`);
  const gy = useTransform(py, (v) => `${v * 100}%`);
  const background = useMotionTemplate`radial-gradient(420px circle at ${gx} ${gy}, rgba(229,209,182,0.38), transparent 62%)`;

  const onMove = (event: PointerEvent<HTMLDivElement>) => {
    if (calm || event.pointerType === "touch") return;
    const rect = event.currentTarget.getBoundingClientRect();
    px.set((event.clientX - rect.left) / rect.width);
    py.set((event.clientY - rect.top) / rect.height);
    glow.set(1);
  };
  const onLeave = () => {
    px.set(0.5);
    py.set(0.5);
    glow.set(0);
  };

  return (
    <motion.div
      className={`relative ${className}`}
      style={{ rotateX, rotateY, transformPerspective: 1000 }}
      onPointerMove={onMove}
      onPointerLeave={onLeave}
    >
      {children}
      <motion.div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 rounded-[inherit] mix-blend-soft-light"
        style={{ background, opacity: glow }}
      />
    </motion.div>
  );
}

/**
 * Dark sections arrive as a rounded panel that opens out to full width.
 * `behind` is the colour of the section above, visible around the panel's edges.
 */
export function RisingPanel({
  id,
  behind,
  children,
  className = "",
}: {
  id: string;
  behind: string;
  children: ReactNode;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const calm = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "start 22%"] });
  const inset = useTransform(scrollYProgress, [0, 0.24, 1], [9, 3, 0]);
  const radius = useTransform(scrollYProgress, [0, 0.75, 1], [72, 56, 0]);
  const clipPath = useMotionTemplate`inset(0% ${inset}% 0% ${inset}% round ${radius}px ${radius}px 0px 0px)`;
  return (
    <div ref={ref} style={{ backgroundColor: behind }}>
      <motion.section
        id={id}
        style={calm ? undefined : { clipPath }}
        className={`relative overflow-clip bg-[#171512] text-[#f5efe4] ${className}`}
      >
        {children}
      </motion.section>
    </div>
  );
}

/** Soft light that moves at its own pace while the section scrolls. */
export function Glow({ className, tint, distance = 160 }: { className: string; tint: string; distance?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [-distance, distance]);
  return (
    <div ref={ref} className={`pointer-events-none absolute ${className}`} aria-hidden="true">
      <motion.div style={{ y }} className="h-full w-full">
        <div className={`drift h-full w-full rounded-full blur-3xl ${tint}`} />
      </motion.div>
    </div>
  );
}

/** Endless strip whose speed and direction follow the scroll. */
export function Marquee({ items }: { items: string[] }) {
  const calm = useReducedMotion();
  const base = useMotionValue(0);
  const { scrollY } = useScroll();
  const velocity = useSpring(useVelocity(scrollY), { damping: 50, stiffness: 300 });
  const boost = useTransform(velocity, [-1500, 0, 1500], [-5, 0, 5], { clamp: false });
  const skewX = useTransform(velocity, [-2500, 2500], [9, -9]);
  const x = useTransform(base, (v) => `${-(((v % 25) + 25) % 25)}%`);
  const direction = useRef(1);

  useAnimationFrame((_, delta) => {
    if (calm) return;
    const extra = boost.get();
    if (extra < -0.2) direction.current = -1;
    else if (extra > 0.2) direction.current = 1;
    base.set(base.get() + direction.current * (delta / 1000) * (1.3 + Math.min(Math.abs(extra), 8)));
  });

  return (
    <motion.div style={{ x, skewX }} className="flex w-max items-center whitespace-nowrap">
      {Array.from({ length: 4 }, (_, copy) => (
        <div key={copy} className="flex items-center gap-10 pr-10" aria-hidden={copy > 0}>
          {items.map((item) => (
            <span
              key={item}
              className="flex items-center gap-10 font-display text-sm font-extrabold tracking-[0.3em] text-[#171512]/70"
            >
              {item} <span className="h-1.5 w-1.5 rotate-45 bg-[#b69a72]" />
            </span>
          ))}
        </div>
      ))}
    </motion.div>
  );
}

/** Rolls a single digit up from zero when it comes into view. */
export function RollingDigit({ value }: { value: number }) {
  return (
    <motion.span
      className="inline-block h-[1.1em] overflow-hidden align-bottom leading-[1.1]"
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: "-40px" }}
    >
      <span className="sr-only">{value}</span>
      <motion.span
        aria-hidden="true"
        className="block"
        variants={{
          hidden: { y: "0%" },
          show: { y: `${(-100 * value) / (value + 1)}%`, transition: { duration: 1.6, delay: 0.3, ease: EASE } },
        }}
      >
        {Array.from({ length: value + 1 }, (_, n) => (
          <span key={n} className="block h-[1.1em]">
            {n}
          </span>
        ))}
      </motion.span>
    </motion.span>
  );
}

export function ButtonLink({
  children,
  href = "#contact",
  variant = "dark",
  onClick,
}: {
  children: ReactNode;
  href?: string;
  variant?: "dark" | "light" | "outline";
  onClick?: MouseEventHandler<HTMLAnchorElement>;
}) {
  const look = {
    dark: "sheen bg-[#171512] text-[#f5efe4] hover:bg-[#302a23]",
    light: "sheen bg-[#f5efe4] text-[#171512] hover:bg-[#e5d1b6]",
    outline: "border border-[#171512]/25 text-[#171512] hover:border-[#171512] hover:bg-[#171512] hover:text-[#f5efe4]",
  }[variant];
  return (
    <a
      href={href}
      onClick={onClick}
      className={`group inline-flex items-center justify-center gap-3 px-7 py-4 font-display text-[12px] font-bold tracking-[0.22em] transition-colors duration-300 active:scale-[0.98] ${look}`}
    >
      {children}
      <span className="transition-transform duration-300 group-hover:translate-x-1.5">→</span>
    </a>
  );
}
