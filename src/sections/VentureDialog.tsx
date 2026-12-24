import { motion } from "framer-motion";
import { Globe, ShieldCheck, X } from "lucide-react";
import { useEffect, useState } from "react";
import { Dialog } from "../components/Dialog";
import { Engraving } from "../components/Engraving";
import { InstagramIcon, LinkedinIcon } from "../components/icons";
import { Reveal, Stagger, staggerItem } from "../components/motion";
import type { Venture } from "../data/site";

const socialLook =
  "inline-flex items-center gap-2 border border-[#171512]/20 px-6 py-3.5 font-display text-[11px] font-bold tracking-[0.2em] text-[#171512] transition-colors hover:bg-[#171512] hover:text-white";

export function VentureDialog({ venture, onClose }: { venture: Venture | null; onClose: () => void }) {
  // Keep the last venture mounted so its content is still there during the exit animation.
  const [shown, setShown] = useState(venture);
  useEffect(() => {
    if (venture) setShown(venture);
  }, [venture]);
  const v = venture ?? shown;

  return (
    <Dialog open={Boolean(venture)} onClose={onClose} label={v?.name ?? "Venture profile"}>
      {v && (
        <>
          <div
            className={`relative overflow-hidden px-7 py-10 sm:px-10 ${v.dark ? "bg-[#171512] text-[#f5efe4]" : "bg-[#ede2d1] text-[#171512]"}`}
          >
            <Engraving pattern="rosette" tone={v.dark ? "dark" : "light"} x={0.88} y={0.4} size={0.95} opacity={0.4} />
            <div className="absolute -right-20 -top-20 h-64 w-64 rounded-full bg-[#b69a72]/20 blur-3xl" />
            <button
              onClick={onClose}
              aria-label="Close"
              className={`absolute right-5 top-5 z-10 flex h-10 w-10 items-center justify-center rounded-full ring-1 backdrop-blur transition-colors ${v.dark ? "bg-white/10 text-white ring-white/20 hover:bg-white/20" : "bg-[#171512]/10 text-[#171512] ring-[#171512]/20 hover:bg-[#171512]/20"}`}
            >
              <X className="h-5 w-5" />
            </button>
            <div className="relative flex flex-col items-start gap-6 sm:flex-row sm:items-center">
              <motion.span
                initial={{ rotate: -14, scale: 0.7, opacity: 0 }}
                animate={{ rotate: 0, scale: 1, opacity: 1 }}
                transition={{ type: "spring", stiffness: 180, damping: 15, delay: 0.15 }}
                className="flex h-24 w-24 shrink-0 items-center justify-center overflow-hidden rounded-3xl bg-white p-3 shadow-xl"
              >
                <img src={v.logo} alt="" className="max-h-full max-w-full object-contain" />
              </motion.span>
              <div>
                <p
                  className={`pr-10 font-display text-[10px] font-bold tracking-[0.3em] ${v.dark ? "text-[#cbb99f]" : "text-[#80684a]"}`}
                >
                  {v.industry.toUpperCase()}
                </p>
                <h3 className="font-serif-display mt-2 text-4xl font-medium sm:text-5xl">{v.name}</h3>
                {v.legal && <p className={`mt-1 text-sm ${v.dark ? "text-white/60" : "text-[#302a23]/70"}`}>{v.legal}</p>}
                <p className={`font-serif-display mt-1 text-xl italic ${v.dark ? "text-[#e5d1b6]" : "text-[#80684a]"}`}>
                  {v.tagline}
                </p>
              </div>
            </div>
          </div>

          <div className="px-7 py-8 sm:px-10">
            <p className="text-[15px] leading-relaxed text-[#302a23]">{v.description}</p>
            <h4 className="mt-8 font-display text-[11px] font-extrabold tracking-[0.28em] text-[#171512]">CAPABILITIES</h4>
            <Stagger className="mt-4 grid gap-2 sm:grid-cols-2" delay={0.2} gap={0.04}>
              {v.capabilities.map((capability) => (
                <motion.div
                  key={capability}
                  variants={staggerItem}
                  className="flex items-center gap-3 rounded-xl bg-white px-4 py-3 text-sm text-[#302a23] ring-1 ring-[#171512]/10"
                >
                  <span className="h-1.5 w-1.5 shrink-0 rotate-45 bg-[#b69a72]" /> {capability}
                </motion.div>
              ))}
            </Stagger>

            {v.extra && (
              <Reveal>
                <div className="mt-8 rounded-2xl bg-[#171512] p-6 text-[#f5efe4]">
                  <h4 className="font-display text-[11px] font-extrabold tracking-[0.28em] text-[#cbb99f]">
                    {v.extra.title.toUpperCase()}
                  </h4>
                  <ul className="mt-4 space-y-3">
                    {v.extra.items.map((item) => (
                      <li key={item} className="flex gap-3 text-sm leading-relaxed text-white/80">
                        <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-[#b69a72]" /> {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            )}

            {v.corporate && (
              <Reveal>
                <div className="mt-8">
                  <h4 className="font-display text-[11px] font-extrabold tracking-[0.28em] text-[#171512]">
                    CORPORATE INFORMATION
                  </h4>
                  <dl className="mt-4 divide-y divide-[#171512]/10 rounded-2xl bg-white ring-1 ring-[#171512]/10">
                    {v.corporate.map((row) => (
                      <div key={row.label} className="grid gap-1 px-5 py-3.5 sm:grid-cols-[160px_1fr]">
                        <dt className="font-display text-[11px] font-bold tracking-[0.16em] text-[#9a7f5c]">
                          {row.label.toUpperCase()}
                        </dt>
                        <dd className="text-sm break-words text-[#302a23]">{row.value}</dd>
                      </div>
                    ))}
                  </dl>
                </div>
              </Reveal>
            )}

            {v.legalNote && (
              <p className="mt-6 rounded-xl border border-[#b69a72]/40 bg-[#ede2d1] px-5 py-4 text-xs leading-relaxed text-[#302a23]">
                <span className="font-semibold text-[#171512]">Regulatory note — </span>
                {v.legalNote}
              </p>
            )}

            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href={v.website}
                target="_blank"
                rel="noreferrer"
                className="sheen inline-flex items-center gap-2 bg-[#171512] px-6 py-3.5 font-display text-[11px] font-bold tracking-[0.2em] text-[#f5efe4] hover:bg-[#302a23]"
              >
                <Globe className="h-4 w-4" /> {v.websiteLabel}
              </a>
              <a href={v.instagram} target="_blank" rel="noreferrer" className={socialLook}>
                <InstagramIcon /> INSTAGRAM
              </a>
              {v.linkedin && (
                <a href={v.linkedin} target="_blank" rel="noreferrer" className={socialLook}>
                  <LinkedinIcon /> LINKEDIN
                </a>
              )}
            </div>
          </div>
        </>
      )}
    </Dialog>
  );
}
