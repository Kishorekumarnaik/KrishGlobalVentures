import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { ArrowUpRight, Quote, X } from "lucide-react";
import { useCallback, useRef, useState } from "react";
import { Dialog } from "../components/Dialog";
import { Engraving } from "../components/Engraving";
import { InstagramIcon, LinkedinIcon, founderProfiles } from "../components/icons";
import { EASE, Glow, Reveal, ScrollWords, SectionHeading, Stagger, staggerItem } from "../components/motion";
import { assets, socials } from "../data/site";

const GROUP_PROFILES = [
  { title: "THE KGV GROUP", ...socials.kgv },
  { title: "ALPHA AURON", ...socials.alpha },
  { title: "HEROIC KART", ...socials.heroic },
  { title: "SKRIONIX.AI", ...socials.skrionix, linkedin: undefined },
].map(({ title, instagram, linkedin }) => ({
  title,
  links: [
    { label: "Instagram", href: instagram, Icon: InstagramIcon },
    ...(linkedin ? [{ label: "LinkedIn", href: linkedin, Icon: LinkedinIcon }] : []),
  ],
}));

function Portrait() {
  const ref = useRef<HTMLDivElement>(null);
  const calm = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], calm ? ["0%", "0%"] : ["-5%", "5%"]);
  return (
    <motion.div ref={ref} initial="hidden" whileInView="show" viewport={{ once: true, margin: "-100px" }}>
      <motion.div
        className="card-shadow-dark group relative overflow-hidden rounded-[28px] bg-[#171512]"
        variants={{
          hidden: { clipPath: "inset(100% 0% 0% 0% round 28px)" },
          show: { clipPath: "inset(0% 0% 0% 0% round 28px)", transition: { duration: 1.4, ease: EASE } },
        }}
      >
        <motion.div
          variants={{ hidden: { scale: 1.3 }, show: { scale: 1.1, transition: { duration: 1.9, ease: EASE } } }}
        >
          <motion.img
            style={{ y }}
            src={assets.founderPhoto}
            alt="M Kishore Kumar Naik — Founder, Chairman and CEO of Krish Global Ventures"
            className="aspect-[4/5] w-full object-cover object-top"
          />
        </motion.div>
        <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#171512] via-[#171512]/70 to-transparent p-7 pt-20">
          <p className="font-display text-[10px] font-bold tracking-[0.3em] text-[#cbb99f]">FOUNDER · CHAIRMAN · CEO</p>
          <h3 className="font-serif-display mt-2 text-3xl font-medium text-[#f5efe4]">M Kishore Kumar Naik</h3>
          <Stagger className="mt-4 flex flex-wrap gap-2" delay={0.6} gap={0.08}>
            {founderProfiles.map(({ label, href, Icon }) => (
              <motion.a
                key={label}
                variants={staggerItem}
                whileHover={{ y: -4 }}
                href={href}
                target="_blank"
                rel="noreferrer"
                aria-label={`Founder on ${label}`}
                title={label}
                className="flex h-9 w-9 items-center justify-center rounded-full bg-white/10 text-white ring-1 ring-white/20 backdrop-blur transition-colors hover:bg-[#b69a72] hover:text-[#171512]"
              >
                <Icon className="h-4 w-4" />
              </motion.a>
            ))}
          </Stagger>
        </div>
      </motion.div>
    </motion.div>
  );
}

export function Leadership() {
  const [open, setOpen] = useState(false);
  const close = useCallback(() => setOpen(false), []);

  return (
    <section id="leadership" className="relative overflow-clip bg-[#ede2d1] py-24 sm:py-32">
      <Glow className="-left-32 bottom-0 h-96 w-96" tint="bg-[#e5d1b6]/70" />
      <Engraving seed={4.2} y={0.55} opacity={0.85} />
      <div className="relative mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <SectionHeading eyebrow="LEADERSHIP" title={["Vision That Builds.", "Leadership That Executes."]} />

        <div className="mt-14 grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <Portrait />
          </div>

          <div className="flex flex-col justify-center lg:col-span-7">
            <Reveal delay={0.1}>
              <p className="max-w-2xl text-lg leading-relaxed text-[#302a23]">
                M Kishore Kumar Naik is the Founder, Chairman and Chief Executive Officer of Krish Global Ventures. His
                entrepreneurial vision centres on identifying opportunities, developing independent businesses and
                building enterprises through strategic thinking, disciplined execution and continuous innovation.
              </p>
            </Reveal>
            <Reveal delay={0.18}>
              <p className="mt-5 max-w-2xl leading-relaxed text-[#302a23]/85">
                Through The KGV Group, he aims to develop a diversified portfolio of businesses with a long-term focus
                on sustainable growth and meaningful opportunities.
              </p>
            </Reveal>
            <Reveal delay={0.1} from="right">
              <figure className="relative mt-8 rounded-[24px] bg-[#f5efe4] p-8 ring-1 ring-[#171512]/10">
                <Quote className="h-8 w-8 text-[#b69a72]" />
                <blockquote className="font-serif-display mt-4 text-2xl leading-snug italic text-[#171512]">
                  <ScrollWords text="“I believe the value of a business is not defined only by what it achieves today, but by what it is capable of becoming tomorrow. My focus is on building businesses with purpose, developing strong foundations and creating opportunities that can grow beyond individual ideas.”" />
                </blockquote>
                <figcaption className="mt-5 font-display text-[11px] font-bold tracking-[0.24em] text-[#9a7f5c]">
                  M KISHORE KUMAR NAIK — FOUNDER STATEMENT
                </figcaption>
              </figure>
            </Reveal>
            <Reveal delay={0.15}>
              <div className="mt-8 flex flex-wrap gap-3">
                <button
                  onClick={() => setOpen(true)}
                  className="sheen inline-flex items-center gap-2 bg-[#171512] px-7 py-4 font-display text-[12px] font-bold tracking-[0.22em] text-[#f5efe4] transition-colors hover:bg-[#302a23] active:scale-[0.98]"
                >
                  MEET OUR FOUNDER
                  <ArrowUpRight className="h-4 w-4" />
                </button>
                <a
                  href={socials.founder.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 border border-[#171512]/20 px-7 py-4 font-display text-[12px] font-bold tracking-[0.22em] text-[#171512] transition-colors hover:bg-[#171512] hover:text-white active:scale-[0.98]"
                >
                  <LinkedinIcon /> CONNECT ON LINKEDIN
                </a>
              </div>
            </Reveal>
          </div>
        </div>

        <Reveal delay={0.1} from="zoom">
          <div className="relative mt-16 overflow-hidden rounded-[28px] bg-[#171512] p-8 text-[#f5efe4] sm:p-10">
            <Engraving seed={6} tone="dark" y={0.5} opacity={0.5} />
            <div className="relative flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <p className="font-display text-[10px] font-bold tracking-[0.32em] text-[#cbb99f]">
                  CONNECT WITH THE GROUP
                </p>
                <h3 className="font-serif-display mt-2 text-3xl font-medium">Follow Every Venture</h3>
              </div>
              <p className="max-w-sm text-sm text-white/60">Every official profile below is live.</p>
            </div>
            <Stagger className="relative mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4" delay={0.2} gap={0.1}>
              {GROUP_PROFILES.map((profile) => (
                <motion.div
                  key={profile.title}
                  variants={staggerItem}
                  className="rounded-2xl bg-[#25211d]/90 p-5 ring-1 ring-white/10"
                >
                  <p className="font-display text-[11px] font-extrabold tracking-[0.2em] text-[#e5d1b6]">
                    {profile.title}
                  </p>
                  <div className="mt-4 space-y-2">
                    {profile.links.map(({ label, href, Icon }) => (
                      <a
                        key={label}
                        href={href}
                        target="_blank"
                        rel="noreferrer"
                        className="group flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm text-white/80 transition-colors hover:bg-white/10 hover:text-white"
                      >
                        <Icon className="h-4 w-4 text-[#b69a72]" /> {label}
                        <ArrowUpRight className="ml-auto h-3.5 w-3.5 opacity-50 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                      </a>
                    ))}
                  </div>
                </motion.div>
              ))}
            </Stagger>
          </div>
        </Reveal>
      </div>

      <Dialog open={open} onClose={close} label="M Kishore Kumar Naik" width="max-w-3xl">
        <div className="relative overflow-hidden bg-[#171512] px-7 py-10 text-[#f5efe4] sm:px-10">
          <Engraving pattern="rosette" tone="dark" x={0.9} y={0.4} size={0.95} opacity={0.4} />
          <button
            onClick={close}
            aria-label="Close"
            className="absolute right-5 top-5 z-10 flex h-10 w-10 items-center justify-center rounded-full bg-white/10 ring-1 ring-white/20 transition-colors hover:bg-white/20"
          >
            <X className="h-5 w-5" />
          </button>
          <div className="relative flex items-center gap-5 pr-8">
            <img
              src={assets.founderPhoto}
              alt=""
              className="h-24 w-24 shrink-0 rounded-2xl object-cover object-top ring-2 ring-[#b69a72]"
            />
            <div>
              <p className="font-display text-[10px] font-bold tracking-[0.3em] text-[#cbb99f]">
                FOUNDER · CHAIRMAN · CHIEF EXECUTIVE OFFICER
              </p>
              <h3 className="font-serif-display mt-1 text-3xl font-medium sm:text-4xl">M Kishore Kumar Naik</h3>
            </div>
          </div>
        </div>
        <div className="px-7 py-8 sm:px-10">
          <p className="leading-relaxed text-[#302a23]">
            M Kishore Kumar Naik is the Founder, Chairman and Chief Executive Officer of Krish Global Ventures. His
            entrepreneurial vision centres on identifying opportunities, building independent businesses and developing
            enterprises through strategic thinking, disciplined execution and continuous innovation.
          </p>
          <p className="mt-4 leading-relaxed text-[#302a23]/85">
            Through The KGV Group, he aims to develop a diversified portfolio of businesses with a long-term focus on
            sustainable growth and meaningful opportunities.
          </p>
          <figure className="mt-7 rounded-2xl bg-[#ede2d1] p-6">
            <blockquote className="font-serif-display text-2xl italic leading-snug text-[#171512]">
              “Building a business is not just about starting something. It is about developing something that can stand,
              adapt and grow beyond its beginning.”
            </blockquote>
          </figure>
          <h4 className="mt-8 font-display text-[11px] font-extrabold tracking-[0.28em] text-[#171512]">
            OFFICIAL PROFILES
          </h4>
          <Stagger className="mt-4 grid gap-2 sm:grid-cols-2" delay={0.2}>
            {founderProfiles.map(({ label, href, Icon }) => (
              <motion.a
                key={label}
                variants={staggerItem}
                href={href}
                target="_blank"
                rel="noreferrer"
                className="group flex items-center gap-3 rounded-xl bg-white px-4 py-3.5 text-sm font-medium text-[#302a23] ring-1 ring-[#171512]/10 transition-shadow hover:ring-[#b69a72]"
              >
                <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#171512] text-white transition-colors group-hover:bg-[#b69a72] group-hover:text-[#171512]">
                  <Icon className="h-4 w-4" />
                </span>
                {label} <ArrowUpRight className="ml-auto h-4 w-4 text-[#b69a72]" />
              </motion.a>
            ))}
          </Stagger>
        </div>
      </Dialog>
    </section>
  );
}
