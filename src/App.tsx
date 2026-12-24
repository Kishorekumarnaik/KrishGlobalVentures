import { MotionConfig, motion, useScroll, useSpring } from "framer-motion";
import { useCallback, useState } from "react";
import { ventures } from "./data/site";
import { scrollToTarget, useSmoothScroll } from "./lib/scroll";
import { About } from "./sections/About";
import { Approach } from "./sections/Approach";
import { Businesses } from "./sections/Businesses";
import { Careers } from "./sections/Careers";
import { Contact } from "./sections/Contact";
import { Engagement } from "./sections/Engagement";
import { Footer } from "./sections/Footer";
import { Header } from "./sections/Header";
import { Hero } from "./sections/Hero";
import { Leadership } from "./sections/Leadership";
import { Newsroom } from "./sections/Newsroom";
import { Perspectives } from "./sections/Perspectives";
import { Philosophy } from "./sections/Philosophy";
import { VentureDialog } from "./sections/VentureDialog";

export default function App() {
  const [ventureId, setVentureId] = useState<string | null>(null);
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 90, damping: 24, mass: 0.4 });
  const closeVenture = useCallback(() => setVentureId(null), []);
  useSmoothScroll();

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#f5efe4] font-[Inter,system-ui,sans-serif] text-[#171512]">
        <motion.div
          style={{ scaleX: progress }}
          className="fixed inset-x-0 top-0 z-[60] h-[3px] origin-left bg-gradient-to-r from-[#9a7f5c] via-[#b69a72] to-[#e5d1b6]"
        />
        <Header onOpenVenture={setVentureId} />
        <main>
          <Hero onExplore={() => scrollToTarget("businesses")} />
          <About />
          <Businesses onOpen={setVentureId} />
          <Philosophy />
          <Leadership />
          <Approach />
          <Engagement />
          <Perspectives />
          <Careers />
          <Newsroom />
          <Contact />
        </main>
        <Footer onOpenVenture={setVentureId} />
        <VentureDialog venture={ventures.find((v) => v.id === ventureId) ?? null} onClose={closeVenture} />
      </div>
    </MotionConfig>
  );
}
