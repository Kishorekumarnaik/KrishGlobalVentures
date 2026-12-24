import { useEffect, useRef } from "react";

type Props = {
  /** `ribbon`: silk lines crossing the section. `rosette`: certificate-style medallion. */
  pattern?: "ribbon" | "rosette";
  tone?: "light" | "dark";
  /** Centre of the artwork as a fraction of the visible area. */
  x?: number;
  y?: number;
  /** Rosette radius as a fraction of the shorter screen side. */
  size?: number;
  opacity?: number;
  /** Offsets the wave so neighbouring sections don't look identical. */
  seed?: number;
  className?: string;
};

const INK = { light: "140,112,76", dark: "214,192,158" };

/**
 * Animated guilloché — the interlaced line engraving found on share certificates.
 * It stays pinned while the section scrolls over it, speeds up with the scroll,
 * bends around the pointer, and only draws while it is on screen.
 */
export function Engraving({
  pattern = "ribbon",
  tone = "light",
  x = 0.5,
  y = 0.5,
  size = 0.62,
  opacity = 1,
  seed = 0,
  className = "",
}: Props) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;

    const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const ink = INK[tone];
    let width = 0;
    let height = 0;
    let frame = 0;
    let last = 0;
    let phase = seed * 2.4 + 1;
    let turn = seed;
    let velocity = 0;
    let lastScroll = window.scrollY;
    let visible = false;
    const pointer = { x: -999, y: -999, tx: -999, ty: -999, force: 0, target: 0 };

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 1.75);
      width = canvas.clientWidth || rect.width;
      height = canvas.clientHeight || rect.height;
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      if (calm || !visible) draw();
    };

    const drawRibbon = () => {
      const small = width < 700;
      const count = small ? 22 : 38;
      const step = small ? 12 : 14;
      const amp = Math.min(height * 0.17, 150);
      const spread = Math.min(height * 0.42, 360);
      const centre = height * y;

      const fade = ctx.createLinearGradient(0, 0, width, 0);
      fade.addColorStop(0, `rgba(${ink},0.05)`);
      fade.addColorStop(0.3, `rgba(${ink},0.42)`);
      fade.addColorStop(0.68, `rgba(${ink},0.5)`);
      fade.addColorStop(1, `rgba(${ink},0.08)`);
      ctx.strokeStyle = fade;
      ctx.lineWidth = 0.8;

      for (let i = 0; i < count; i++) {
        const u = i / (count - 1) - 0.5;
        ctx.globalAlpha = 0.3 + 0.7 * Math.pow(Math.abs(u) * 2, 1.5);
        ctx.beginPath();
        for (let px = -step; px <= width + step; px += step) {
          const n = px / Math.max(width, 700);
          const twist = Math.sin(n * 3.4 + phase * 0.34 + seed);
          let py =
            centre +
            Math.sin(n * 4.1 + phase * 0.46 + seed) * amp +
            Math.sin(n * 7.8 - phase * 0.31) * amp * 0.32 +
            Math.sin(n * 10 + u * 5.5 + phase * 0.55) * amp * 0.14 +
            u * spread * twist;
          if (pointer.force > 0.01) {
            const dx = px - pointer.x;
            const dy = py - pointer.y;
            const pull = Math.exp(-(dx * dx + dy * dy) / 26000);
            py += (dy >= 0 ? 1 : -1) * pull * 46 * pointer.force;
          }
          if (px === -step) ctx.moveTo(px, py);
          else ctx.lineTo(px, py);
        }
        ctx.stroke();
      }
    };

    const drawRosette = () => {
      const radius = Math.min(width, height) * size;
      const drift = pointer.force * 14;
      const cx = width * x + (pointer.x > 0 ? (pointer.x / width - 0.5) * drift : 0);
      const cy = height * y + (pointer.y > 0 ? (pointer.y / height - 0.5) * drift : 0);
      const bands = [
        { r: 0.3, a: 0.16, k: 8, lines: 8, dir: 1, alpha: 0.5 },
        { r: 0.62, a: 0.15, k: 14, lines: 9, dir: -1, alpha: 0.42 },
        { r: 0.9, a: 0.09, k: 26, lines: 7, dir: 1, alpha: 0.32 },
      ];
      ctx.lineWidth = 0.75;
      for (const band of bands) {
        const points = band.k * 14;
        ctx.strokeStyle = `rgba(${ink},${band.alpha})`;
        ctx.globalAlpha = 1;
        for (let j = 0; j < band.lines; j++) {
          const offset = (j / band.lines) * Math.PI * 2 + phase * 0.22 * band.dir;
          const breathe = band.a * (0.85 + 0.15 * Math.sin(phase * 0.4 + band.k));
          ctx.beginPath();
          for (let p = 0; p <= points; p++) {
            const theta = (p / points) * Math.PI * 2;
            const r = radius * (band.r + breathe * Math.sin(band.k * theta + offset));
            const angle = theta + turn * band.dir;
            const px = cx + Math.cos(angle) * r;
            const py = cy + Math.sin(angle) * r;
            if (p === 0) ctx.moveTo(px, py);
            else ctx.lineTo(px, py);
          }
          ctx.stroke();
        }
      }
    };

    function draw() {
      if (!ctx || !width) return;
      ctx.clearRect(0, 0, width, height);
      if (pattern === "ribbon") drawRibbon();
      else drawRosette();
      ctx.globalAlpha = 1;
    }

    const loop = (now: number) => {
      frame = requestAnimationFrame(loop);
      const elapsed = now - last;
      if (elapsed < 20) return; // ~50fps is plenty for slow line work
      const dt = Math.min(elapsed, 60) / 1000;
      last = now;

      const scroll = window.scrollY;
      velocity += (Math.min(Math.abs(scroll - lastScroll), 90) - velocity) * 0.12;
      const direction = scroll >= lastScroll ? 1 : -1;
      lastScroll = scroll;

      phase += dt * (1 + velocity * 0.16);
      turn += dt * 0.035 + velocity * 0.0009 * direction;
      pointer.x += (pointer.tx - pointer.x) * 0.1;
      pointer.y += (pointer.ty - pointer.y) * 0.1;
      pointer.force += (pointer.target - pointer.force) * 0.06;
      draw();
    };

    const onPointer = (event: PointerEvent) => {
      if (event.pointerType === "touch" || !visible) return;
      const rect = canvas.getBoundingClientRect();
      pointer.tx = event.clientX - rect.left;
      pointer.ty = event.clientY - rect.top;
      if (pointer.x < -900) {
        pointer.x = pointer.tx;
        pointer.y = pointer.ty;
      }
      pointer.target = pointer.ty >= 0 && pointer.ty <= rect.height ? 1 : 0;
    };

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting === visible) return;
        visible = entry.isIntersecting;
        cancelAnimationFrame(frame);
        if (visible && !calm) {
          last = performance.now();
          lastScroll = window.scrollY;
          frame = requestAnimationFrame(loop);
        }
      },
      { rootMargin: "80px" },
    );

    const sizer = new ResizeObserver(resize);
    resize();
    sizer.observe(canvas);
    observer.observe(canvas);
    if (!calm) window.addEventListener("pointermove", onPointer, { passive: true });

    return () => {
      cancelAnimationFrame(frame);
      sizer.disconnect();
      observer.disconnect();
      window.removeEventListener("pointermove", onPointer);
    };
  }, [pattern, tone, x, y, size, seed]);

  return (
    <div className={`pointer-events-none absolute inset-0 ${className}`} style={{ opacity }} aria-hidden="true">
      <canvas ref={canvasRef} className="sticky top-0 block h-svh max-h-full w-full" />
    </div>
  );
}
