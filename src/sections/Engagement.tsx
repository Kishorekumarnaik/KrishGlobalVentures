import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Check } from "lucide-react";
import { useState } from "react";
import { Engraving } from "../components/Engraving";
import { Glow, Reveal, SectionHeading, Stagger } from "../components/motion";

const MODELS = [
  {
    name: "VENTURE BUILDING",
    tag: "For Founders & Entrepreneurs",
    price: "Custom",
    unit: "scoped per venture",
    text: "A structured path to develop an independent business within the KGV ecosystem — strategy, structure and execution support.",
    features: [
      "Opportunity & market assessment",
      "Business model & strategy development",
      "Operating structure & capabilities",
      "Long-term reinvestment mindset",
      "Direct access to group leadership",
    ],
    featured: false,
  },
  {
    name: "TECHNOLOGY & AI SERVICES",
    tag: "For Businesses & Organisations",
    price: "Custom",
    unit: "scoped per engagement",
    text: "Software, AI and automation delivered through Alpha Auron and Skrionix.AI — from intelligent platforms to business automation systems.",
    features: [
      "Financial software & AI platforms",
      "AI agents & intelligent workflows",
      "Automation & digital infrastructure",
      "Product & platform engineering",
      "Dedicated delivery & support",
    ],
    featured: true,
  },
  {
    name: "STRATEGIC PARTNERSHIP",
    tag: "For Partners & Institutions",
    price: "Custom",
    unit: "by mutual agreement",
    text: "Meaningful collaborations across technology, commerce and venture development — built on clarity, discipline and shared ambition.",
    features: [
      "Technology partnerships",
      "Business collaborations",
      "Venture development",
      "Institutional enquiries",
      "Commercial opportunities",
    ],
    featured: false,
  },
];

const tick = {
  hidden: { scale: 0, rotate: -90 },
  show: { scale: 1, rotate: 0, transition: { type: "spring" as const, stiffness: 320, damping: 18 } },
};

const row = {
  hidden: { opacity: 0, x: -14 },
  show: { opacity: 1, x: 0, transition: { duration: 0.5 } },
};

export function Engagement() {
  const [ongoing, setOngoing] = useState(true);
  return (
    <section id="pricing" className="relative overflow-clip bg-[#f5efe4] py-24 sm:py-32">
      <Glow className="left-0 top-1/3 h-[26rem] w-[26rem]" tint="bg-[#e5d1b6]/60" />
      <Engraving seed={7.3} y={0.5} opacity={0.85} />
      <div className="relative mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <SectionHeading align="center" eyebrow="ENGAGEMENT MODELS" title={["How To Work", "With The Group."]} />
        <Reveal delay={0.15}>
          <p className="mx-auto mt-6 max-w-2xl text-center leading-relaxed text-[#302a23]/85">
            KGV is a privately held business group — engagements are scoped individually, not sold off a price list.
            Choose a starting point and we will shape the conversation around your opportunity.
          </p>
        </Reveal>
        <Reveal delay={0.2}>
          <div className="mt-8 flex items-center justify-center gap-3">
            <span
              className={`font-display text-[11px] font-bold tracking-[0.2em] transition-colors ${ongoing ? "text-[#302a23]/50" : "text-[#171512]"}`}
            >
              PROJECT
            </span>
            <button
              onClick={() => setOngoing(!ongoing)}
              role="switch"
              aria-checked={ongoing}
              aria-label="Ongoing engagement"
              className="relative flex h-8 w-14 rounded-full bg-[#171512] p-1"
            >
              <motion.span
                className="block h-6 w-6 rounded-full bg-[#f5efe4]"
                animate={{ x: ongoing ? 24 : 0 }}
                initial={false}
                transition={{ type: "spring", stiffness: 480, damping: 30 }}
              />
            </button>
            <span
              className={`font-display text-[11px] font-bold tracking-[0.2em] transition-colors ${ongoing ? "text-[#171512]" : "text-[#302a23]/50"}`}
            >
              ONGOING
            </span>
          </div>
        </Reveal>

        <div className="mt-12 grid gap-6 lg:grid-cols-3">
          {MODELS.map((model, i) => (
            <Reveal
              key={model.name}
              delay={i === 1 ? 0 : 0.18}
              from={i === 0 ? "right" : i === 2 ? "left" : "zoom"}
              className={`h-full ${model.featured ? "relative z-10" : ""}`}
            >
              <div
                className={`relative flex h-full flex-col rounded-[28px] p-8 transition-all duration-500 ${model.featured ? "beam card-shadow-dark bg-[#171512] text-[#f5efe4] hover:-translate-y-2 lg:-translate-y-3 lg:hover:-translate-y-5" : "bg-white ring-1 ring-[#171512]/10 hover:-translate-y-2 hover:shadow-[0_28px_60px_-24px_rgba(23,21,18,0.3)]"}`}
              >
                {model.featured && (
                  <span className="absolute -top-3.5 left-1/2 z-10 -translate-x-1/2 whitespace-nowrap rounded-full bg-[#b69a72] px-4 py-1.5 font-display text-[10px] font-extrabold tracking-[0.2em] text-[#171512]">
                    MOST EXPLORED
                  </span>
                )}
                <p
                  className={`font-display text-[10px] font-bold tracking-[0.28em] ${model.featured ? "text-[#cbb99f]" : "text-[#9a7f5c]"}`}
                >
                  {model.tag.toUpperCase()}
                </p>
                <h3 className="mt-3 font-display text-xl font-extrabold tracking-[0.06em]">{model.name}</h3>
                <div className="mt-6 flex items-end gap-2">
                  <span className="font-serif-display text-5xl font-medium">{model.price}</span>
                  <span
                    className={`relative pb-2 text-xs ${model.featured ? "text-white/55" : "text-[#302a23]/60"}`}
                  >
                    <AnimatePresence mode="wait" initial={false}>
                      <motion.span
                        key={ongoing ? "ongoing" : "project"}
                        className="block"
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -8 }}
                        transition={{ duration: 0.2 }}
                      >
                        {ongoing ? model.unit : "project-based"}
                      </motion.span>
                    </AnimatePresence>
                  </span>
                </div>
                <p className={`mt-4 text-sm leading-relaxed ${model.featured ? "text-white/70" : "text-[#302a23]/75"}`}>
                  {model.text}
                </p>
                <Stagger className="mt-7 flex-1 space-y-3" delay={0.35} gap={0.09}>
                  {model.features.map((feature) => (
                    <motion.div key={feature} variants={row} className="flex gap-3 text-sm">
                      <motion.span
                        variants={tick}
                        className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full ${model.featured ? "bg-[#b69a72] text-[#171512]" : "bg-[#ede2d1] text-[#9a7f5c]"}`}
                      >
                        <Check className="h-3 w-3" />
                      </motion.span>
                      <span className={model.featured ? "text-white/85" : "text-[#302a23]/85"}>{feature}</span>
                    </motion.div>
                  ))}
                </Stagger>
                <a
                  href="#contact"
                  className={`sheen mt-8 inline-flex items-center justify-center gap-2 px-6 py-4 font-display text-[11px] font-bold tracking-[0.2em] transition-colors ${model.featured ? "bg-[#f5efe4] text-[#171512] hover:bg-[#e5d1b6]" : "bg-[#171512] text-[#f5efe4] hover:bg-[#302a23]"}`}
                >
                  START A CONVERSATION
                  <ArrowUpRight className="h-4 w-4" />
                </a>
              </div>
            </Reveal>
          ))}
        </div>
        <Reveal delay={0.2}>
          <p className="mt-8 text-center text-xs text-[#302a23]/65">
            No standard packages. No invented figures. Every engagement begins with a conversation and is scoped to the
            opportunity.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
