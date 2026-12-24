import { motion } from "framer-motion";
import { ArrowUp } from "lucide-react";
import { Engraving } from "../components/Engraving";
import { InstagramIcon, LinkedinIcon, founderProfiles } from "../components/icons";
import { Reveal, Stagger, staggerItem } from "../components/motion";
import { assets, socials } from "../data/site";

const COLUMNS: { title: string; links: [string, string][] }[] = [
  {
    title: "COMPANY",
    links: [
      ["About KGV", "#about"],
      ["Leadership", "#leadership"],
      ["Our Philosophy", "#philosophy"],
      ["Our Approach", "#approach"],
      ["Careers", "#careers"],
      ["Newsroom", "#newsroom"],
      ["Contact", "#contact"],
    ],
  },
  {
    title: "BUSINESSES",
    links: [
      ["Alpha Auron", "alpha-auron"],
      ["Skrionix AI", "skrionix"],
      ["Heroic Kart", "heroic-kart"],
    ],
  },
  {
    title: "SOCIAL",
    links: [
      ["KGV Instagram", socials.kgv.instagram],
      ["KGV LinkedIn", socials.kgv.linkedin],
      ["Alpha Auron Instagram", socials.alpha.instagram],
      ["Alpha Auron LinkedIn", socials.alpha.linkedin],
      ["Heroic Kart Instagram", socials.heroic.instagram],
      ["Heroic Kart LinkedIn", socials.heroic.linkedin],
      ["Skrionix Instagram", socials.skrionix.instagram],
      ["Founder Threads", socials.founder.threads],
    ],
  },
  {
    title: "LEGAL",
    links: [
      ["Privacy Policy", "#contact"],
      ["Terms & Conditions", "#contact"],
      ["Cookie Policy", "#contact"],
    ],
  },
];

const PROFILES = [
  { href: socials.kgv.instagram, Icon: InstagramIcon, label: "KGV Instagram" },
  { href: socials.kgv.linkedin, Icon: LinkedinIcon, label: "KGV LinkedIn" },
  ...founderProfiles.map((profile) => ({ ...profile, label: `Founder ${profile.label}` })),
];

const linkLook =
  "bg-gradient-to-r from-[#b69a72] to-[#b69a72] bg-[length:0%_1px] bg-left-bottom bg-no-repeat pb-0.5 text-left text-sm text-white/70 transition-all duration-500 hover:bg-[length:100%_1px] hover:text-[#e5d1b6]";

export function Footer({ onOpenVenture }: { onOpenVenture: (id: string) => void }) {
  return (
    <footer className="relative overflow-clip bg-[#171512] text-[#f5efe4]">
      <Engraving pattern="rosette" tone="dark" x={0.1} y={0.95} size={0.9} opacity={0.4} />
      <div className="relative mx-auto max-w-[1440px] px-5 py-16 sm:px-8 lg:px-12">
        <div className="grid gap-12 lg:grid-cols-12">
          <Reveal className="lg:col-span-4">
            <div className="flex items-center gap-4">
              <span className="flex h-16 w-16 items-center justify-center overflow-hidden rounded-full bg-[#f5efe4] ring-2 ring-[#b69a72]">
                <img src={assets.kgvLogo} alt="The KGV Group" className="h-full w-full object-cover" />
              </span>
              <div>
                <p className="font-display text-base font-extrabold tracking-[0.16em]">THE KGV GROUP</p>
                <p className="mt-1 font-display text-[10px] font-bold tracking-[0.28em] text-[#cbb99f]">
                  KRISH GLOBAL VENTURES
                </p>
              </div>
            </div>
            <p className="font-serif-display mt-6 text-2xl italic leading-snug text-[#e5d1b6]">
              Building Businesses. Creating Opportunities. Shaping Tomorrow.
            </p>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-white/60">
              A privately held diversified business group focused on building, developing and growing independent
              ventures across industries — led by Founder, Chairman & CEO M Kishore Kumar Naik.
            </p>
            <Stagger className="mt-6 flex flex-wrap gap-2" delay={0.2}>
              {PROFILES.map(({ href, Icon, label }) => (
                <motion.a
                  key={label}
                  variants={staggerItem}
                  whileHover={{ y: -4 }}
                  href={href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={label}
                  title={label}
                  className="flex h-10 w-10 items-center justify-center rounded-full bg-[#25211d] text-white/80 ring-1 ring-white/10 transition-colors hover:bg-[#b69a72] hover:text-[#171512]"
                >
                  <Icon className="h-4 w-4" />
                </motion.a>
              ))}
            </Stagger>
          </Reveal>

          <div className="grid grid-cols-2 gap-10 sm:grid-cols-4 lg:col-span-8">
            {COLUMNS.map((column, i) => (
              <Reveal key={column.title} delay={0.08 * i}>
                <p className="font-display text-[11px] font-extrabold tracking-[0.28em] text-[#cbb99f]">
                  {column.title}
                </p>
                <ul className="mt-5 space-y-3">
                  {column.links.map(([label, target]) => (
                    <li key={label}>
                      {column.title === "BUSINESSES" ? (
                        <button onClick={() => onOpenVenture(target)} className={linkLook}>
                          {label}
                        </button>
                      ) : (
                        <a
                          href={target}
                          {...(target.startsWith("http") ? { target: "_blank", rel: "noreferrer" } : {})}
                          className={linkLook}
                        >
                          {label}
                        </a>
                      )}
                    </li>
                  ))}
                </ul>
              </Reveal>
            ))}
          </div>
        </div>

        <div className="mt-14 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-8 sm:flex-row">
          <p className="text-center font-display text-[11px] font-bold tracking-[0.2em] text-white/55">
            © 2026 KRISH GLOBAL VENTURES. ALL RIGHTS RESERVED.
          </p>
          <a
            href="#home"
            className="group flex h-11 w-11 items-center justify-center rounded-full bg-[#25211d] ring-1 ring-white/10 transition-colors hover:bg-[#b69a72] hover:text-[#171512]"
            aria-label="Back to top"
          >
            <ArrowUp className="h-5 w-5 transition-transform duration-300 group-hover:-translate-y-1" />
          </a>
        </div>
      </div>
    </footer>
  );
}
