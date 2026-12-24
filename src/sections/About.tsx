import { motion } from "framer-motion";
import { Engraving } from "../components/Engraving";
import {
  ButtonLink,
  Glow,
  Marquee,
  Reveal,
  ScrollWords,
  SectionHeading,
  Stagger,
  Tilt,
  staggerItem,
} from "../components/motion";
import { assets } from "../data/site";

const PURPOSE = [
  [
    "Mission",
    "To build sustainable businesses that create meaningful value through innovation, strategic execution and responsible growth.",
  ],
  [
    "Vision",
    "To develop a diversified group of enterprises with the ability to adapt, evolve and create meaningful opportunities across industries.",
  ],
];

const VALUES = [
  "Integrity",
  "Innovation",
  "Discipline",
  "Accountability",
  "Long-term Thinking",
  "Responsible Growth",
  "Continuous Improvement",
];

export function About() {
  return (
    <section id="about" className="relative overflow-clip bg-[#f5efe4] py-24 sm:py-32">
      <Glow className="-right-32 top-10 h-96 w-96" tint="bg-[#e5d1b6]/60" />
      <Glow className="-left-40 top-1/3 h-[24rem] w-[24rem]" tint="bg-[#e5d1b6]/45" distance={60} />
      <Engraving seed={0.4} y={0.6} opacity={0.85} />

      <div className="relative mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="grid gap-14 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-7">
            <SectionHeading eyebrow="WHO WE ARE" title={["Beyond One Industry.", "Beyond One Opportunity."]} />
            <p className="mt-8 max-w-2xl text-lg leading-relaxed text-[#302a23]">
              <ScrollWords text="Krish Global Ventures is an independently owned business group focused on developing sustainable, execution-driven enterprises." />
            </p>
            <Reveal delay={0.1}>
              <p className="mt-5 max-w-2xl leading-relaxed text-[#302a23]/85">
                We believe that building meaningful businesses requires more than identifying an opportunity. It requires
                a clear vision, the discipline to execute, the ability to adapt and the patience to create long-term
                value.
              </p>
            </Reveal>
            <Reveal delay={0.18}>
              <p className="mt-5 max-w-2xl leading-relaxed text-[#302a23]/85">
                Through our ventures, we pursue opportunities across different industries while maintaining a shared
                commitment to innovation, responsible growth and continuous development.
              </p>
            </Reveal>
            <Reveal delay={0.26}>
              <div className="mt-9 flex flex-wrap gap-3">
                <ButtonLink href="#businesses">DISCOVER OUR GROUP</ButtonLink>
                <ButtonLink href="#leadership" variant="outline">
                  MEET THE FOUNDER
                </ButtonLink>
              </div>
            </Reveal>
          </div>

          <div className="lg:col-span-5">
            <Reveal delay={0.15} from="right" className="h-full">
              <Tilt className="h-full rounded-[28px]" max={4}>
                <div className="card-shadow-dark relative h-full overflow-hidden rounded-[28px] bg-[#171512] p-8 text-[#f5efe4] sm:p-10">
                  <div className="drift absolute -right-16 -top-16 h-56 w-56 rounded-full bg-[#b69a72]/25 blur-3xl" />
                  <motion.img
                    src={assets.kgvLogo}
                    alt="KGV emblem"
                    initial={{ rotate: -120, scale: 0.5, opacity: 0 }}
                    whileInView={{ rotate: 0, scale: 1, opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 1.3, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
                    className="relative h-20 w-20 rounded-full object-cover ring-2 ring-[#b69a72]"
                  />
                  <p className="font-serif-display relative mt-7 text-3xl leading-snug italic">
                    “A privately held diversified business group — building, developing and growing independent ventures
                    under a shared entrepreneurial vision.”
                  </p>
                  <div className="relative mt-8 space-y-4 border-t border-white/10 pt-7">
                    {PURPOSE.map(([title, text]) => (
                      <div key={title}>
                        <p className="font-display text-[10px] font-bold tracking-[0.3em] text-[#cbb99f]">
                          {title.toUpperCase()}
                        </p>
                        <p className="mt-1.5 text-sm leading-relaxed text-white/75">{text}</p>
                      </div>
                    ))}
                  </div>
                  <Stagger className="relative mt-7 flex flex-wrap gap-2" delay={0.3}>
                    {VALUES.map((value) => (
                      <motion.span
                        key={value}
                        variants={staggerItem}
                        className="rounded-full border border-white/15 px-3 py-1.5 text-[11px] font-medium text-white/80"
                      >
                        {value}
                      </motion.span>
                    ))}
                  </Stagger>
                </div>
              </Tilt>
            </Reveal>
          </div>
        </div>

        <Reveal delay={0.1}>
          <div className="mt-20 overflow-hidden border-y border-[#171512]/10 py-5">
            <Marquee
              items={[
                "BUILDING BUSINESSES",
                "CREATING OPPORTUNITIES",
                "SHAPING TOMORROW",
                "BEYOND ONE INDUSTRY",
                "BEYOND ONE OPPORTUNITY",
              ]}
            />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
