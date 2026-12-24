import Lenis from "lenis";
import { useEffect, useState } from "react";

let lenis: Lenis | null = null;

const prefersCalm = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/** Scroll to a section id or element, using the inertia scroller when it is running. */
export function scrollToTarget(target: string | HTMLElement, offset = 0) {
  const el = typeof target === "string" ? document.getElementById(target) : target;
  if (!el) return;
  if (lenis) {
    lenis.scrollTo(target === "home" ? 0 : el, {
      offset,
      duration: 1.5,
      easing: (t) => 1 - Math.pow(1 - t, 4),
    });
    return;
  }
  const top = el.getBoundingClientRect().top + window.scrollY + offset;
  window.scrollTo({ top, behavior: "auto" });
}

/** Freeze the page behind a dialog. */
export function useScrollLock(locked: boolean) {
  useEffect(() => {
    if (!locked) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    lenis?.stop();
    return () => {
      document.body.style.overflow = previous;
      lenis?.start();
    };
  }, [locked]);
}

/** Inertia scrolling plus eased in-page links for the whole site. */
export function useSmoothScroll() {
  useEffect(() => {
    if (!prefersCalm()) {
      lenis = new Lenis({ lerp: 0.095, wheelMultiplier: 0.95, autoRaf: true });
    }

    const onClick = (event: MouseEvent) => {
      if (event.defaultPrevented || event.metaKey || event.ctrlKey || event.shiftKey || event.button !== 0) return;
      const link = (event.target as Element | null)?.closest?.<HTMLAnchorElement>('a[href^="#"]');
      const id = link?.getAttribute("href")?.slice(1);
      if (!id || !document.getElementById(id)) return;
      event.preventDefault();
      // When the link lives in the mobile menu, wait for the menu to release the scroll lock.
      if (lenis?.isStopped) window.setTimeout(() => scrollToTarget(id), 80);
      else scrollToTarget(id);
    };

    document.addEventListener("click", onClick);
    return () => {
      document.removeEventListener("click", onClick);
      lenis?.destroy();
      lenis = null;
    };
  }, []);
}

/** The id of the section currently crossing the middle of the screen. */
export function useActiveSection(ids: string[]) {
  const [active, setActive] = useState(ids[0]);
  const key = ids.join("|");
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((entry) => entry.isIntersecting && setActive(entry.target.id)),
      { rootMargin: "-45% 0px -50% 0px" },
    );
    key.split("|").forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, [key]);
  return active;
}

export function useMediaQuery(query: string) {
  const [matches, setMatches] = useState(() => window.matchMedia(query).matches);
  useEffect(() => {
    const media = window.matchMedia(query);
    const update = () => setMatches(media.matches);
    update();
    media.addEventListener("change", update);
    return () => media.removeEventListener("change", update);
  }, [query]);
  return matches;
}
