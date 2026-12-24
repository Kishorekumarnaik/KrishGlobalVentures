import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, ChevronDown, Menu, X } from "lucide-react";
import { useEffect, useState } from "react";
import { EASE } from "../components/motion";
import { assets, navLinks, ventures } from "../data/site";
import { useActiveSection, useScrollLock } from "../lib/scroll";

const SECTION_IDS = [
  "home",
  "about",
  "businesses",
  "philosophy",
  "leadership",
  "approach",
  "pricing",
  "testimonials",
  "careers",
  "newsroom",
  "contact",
];

export function Header({ onOpenVenture }: { onOpenVenture: (id: string) => void }) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [venturesOpen, setVenturesOpen] = useState(false);
  const active = useActiveSection(SECTION_IDS);
  useScrollLock(menuOpen);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const solid = scrolled || menuOpen;
  const linkLook = `relative whitespace-nowrap px-2 py-2 min-[1400px]:px-3 font-display text-[11px] font-bold tracking-[0.18em] transition-colors ${solid ? "text-[#302a23] hover:text-[#9a7f5c]" : "text-[#f5efe4]/90 hover:text-white"}`;
  const marker = (href: string) =>
    active === href.slice(1) && (
      <motion.span
        layoutId="nav-marker"
        className="absolute inset-x-2 -bottom-0.5 min-[1400px]:inset-x-3 h-[2px] rounded-full bg-[#b69a72]"
        transition={{ type: "spring", stiffness: 320, damping: 32 }}
      />
    );

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${solid ? "border-b border-[#171512]/10 bg-[#f5efe4]/90 shadow-[0_12px_40px_-20px_rgba(23,21,18,0.25)] backdrop-blur-xl" : "border-b border-white/10 bg-transparent"}`}
      >
        <div className="mx-auto flex max-w-[1440px] items-center justify-between gap-4 px-5 py-3 sm:px-8 lg:px-12">
          <a href="#home" onClick={() => setMenuOpen(false)} className="group flex min-w-0 items-center gap-3">
            <span className="flex h-11 w-11 shrink-0 items-center justify-center overflow-hidden rounded-full bg-[#171512] ring-1 ring-[#b69a72]/60 transition-transform duration-700 group-hover:rotate-[360deg]">
              <img src={assets.kgvLogo} alt="The KGV Group" className="h-full w-full object-cover" />
            </span>
            <span className="min-w-0 leading-none">
              <span
                className={`block truncate font-display text-[13px] font-extrabold tracking-[0.18em] transition-colors ${solid ? "text-[#171512]" : "text-[#f5efe4]"}`}
              >
                THE KGV GROUP
              </span>
              <span
                className={`mt-1 block truncate font-display text-[9px] font-semibold tracking-[0.28em] transition-colors ${solid ? "text-[#9a7f5c]" : "text-[#cbb99f]"}`}
              >
                KRISH GLOBAL VENTURES
              </span>
            </span>
          </a>

          <nav className="hidden items-center xl:flex min-[1400px]:gap-1" aria-label="Primary">
            {navLinks.map((item) =>
              item.label === "BUSINESSES" ? (
                <div
                  key={item.label}
                  className="relative"
                  onMouseEnter={() => setVenturesOpen(true)}
                  onMouseLeave={() => setVenturesOpen(false)}
                >
                  <a href={item.href} className={`${linkLook} flex items-center gap-1.5`}>
                    BUSINESSES
                    <ChevronDown className={`h-3.5 w-3.5 transition-transform ${venturesOpen ? "rotate-180" : ""}`} />
                    {marker(item.href)}
                  </a>
                  <AnimatePresence>
                    {venturesOpen && (
                      <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 8 }}
                        transition={{ duration: 0.25 }}
                        className="absolute left-1/2 top-full w-[340px] -translate-x-1/2 pt-3"
                      >
                        <div className="overflow-hidden rounded-2xl border border-[#171512]/10 bg-white shadow-2xl">
                          {ventures.map((venture, i) => (
                            <motion.button
                              key={venture.id}
                              initial={{ opacity: 0, x: -14 }}
                              animate={{ opacity: 1, x: 0 }}
                              transition={{ delay: 0.04 + i * 0.06, duration: 0.4, ease: EASE }}
                              onClick={() => {
                                setVenturesOpen(false);
                                onOpenVenture(venture.id);
                              }}
                              className="group flex w-full items-center gap-4 px-5 py-4 text-left transition-colors hover:bg-[#f5efe4]"
                            >
                              <span className="flex h-12 w-12 shrink-0 items-center justify-center overflow-hidden rounded-xl bg-[#171512] p-1.5">
                                <img src={venture.logo} alt="" className="max-h-full max-w-full object-contain" />
                              </span>
                              <span className="min-w-0">
                                <span className="block font-display text-[13px] font-extrabold tracking-[0.12em] text-[#171512]">
                                  {venture.name}
                                </span>
                                <span className="mt-0.5 block truncate text-[12px] text-[#302a23]/70">
                                  {venture.industry}
                                </span>
                              </span>
                              <ArrowUpRight className="ml-auto h-4 w-4 shrink-0 text-[#b69a72] transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                            </motion.button>
                          ))}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              ) : (
                <a key={item.label} href={item.href} className={linkLook}>
                  {item.label}
                  {marker(item.href)}
                </a>
              ),
            )}
          </nav>

          <div className="flex items-center gap-3">
            <a
              href="#contact"
              onClick={() => setMenuOpen(false)}
              className={`sheen hidden rounded-full px-5 py-2.5 font-display text-[11px] font-bold tracking-[0.2em] transition-all sm:inline-flex ${solid ? "bg-[#171512] text-[#f5efe4] hover:bg-[#302a23]" : "bg-[#f5efe4] text-[#171512] hover:bg-[#e5d1b6]"}`}
            >
              CONNECT
            </a>
            <button
              onClick={() => setMenuOpen(!menuOpen)}
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              aria-expanded={menuOpen}
              className={`flex h-11 w-11 items-center justify-center rounded-full transition-colors xl:hidden ${solid ? "bg-[#171512] text-[#f5efe4]" : "bg-white/10 text-white backdrop-blur"}`}
            >
              {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ clipPath: "circle(0% at calc(100% - 42px) 34px)" }}
            animate={{ clipPath: "circle(150% at calc(100% - 42px) 34px)" }}
            exit={{ clipPath: "circle(0% at calc(100% - 42px) 34px)" }}
            transition={{ duration: 0.7, ease: EASE }}
            className="fixed inset-0 z-40 bg-[#171512] xl:hidden"
          >
            <div className="flex h-full flex-col overflow-y-auto px-6 pb-10 pt-24" data-lenis-prevent>
              <p className="font-display text-[10px] font-bold tracking-[0.32em] text-[#cbb99f]">NAVIGATION</p>
              <nav className="mt-6 space-y-1" aria-label="Mobile">
                {navLinks.map((item, i) => (
                  <motion.a
                    key={item.label}
                    href={item.href}
                    onClick={() => setMenuOpen(false)}
                    initial={{ opacity: 0, x: -24 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.15 + 0.05 * i, duration: 0.6, ease: EASE }}
                    className="block border-b border-white/10 py-3.5 font-serif-display text-3xl font-medium text-[#f5efe4]"
                  >
                    {item.label}
                  </motion.a>
                ))}
              </nav>
              <p className="mt-8 font-display text-[10px] font-bold tracking-[0.32em] text-[#cbb99f]">OUR BUSINESSES</p>
              <div className="mt-4 space-y-3">
                {ventures.map((venture) => (
                  <button
                    key={venture.id}
                    onClick={() => {
                      setMenuOpen(false);
                      onOpenVenture(venture.id);
                    }}
                    className="flex w-full items-center gap-4 rounded-2xl bg-white/5 p-4 text-left ring-1 ring-white/10"
                  >
                    <span className="flex h-12 w-12 shrink-0 items-center justify-center overflow-hidden rounded-xl bg-white p-1.5">
                      <img src={venture.logo} alt="" className="max-h-full max-w-full object-contain" />
                    </span>
                    <span>
                      <span className="block font-display text-sm font-extrabold tracking-[0.12em] text-white">
                        {venture.name}
                      </span>
                      <span className="block text-xs text-white/60">{venture.industry}</span>
                    </span>
                  </button>
                ))}
              </div>
              <p className="mt-8 text-center font-serif-display text-lg italic text-[#cbb99f]">
                Building Businesses. Creating Opportunities. Shaping Tomorrow.
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
