import { useEffect, useRef, useState } from "react";
import { useReducedMotion } from "framer-motion";

/**
 * Palette-aware CircuitFlash canvas background (reads --c-circuit-* CSS tokens).
 */
export default function CircuitFlash({ className = "", palette }) {
  const canvasRef = useRef(null);
  const pointerRef = useRef({ x: -999, y: -999, active: false });
  const [coords, setCoords] = useState({ x: 0, y: 0 });
  const prefersReduced = useReducedMotion();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const styles = getComputedStyle(document.documentElement);
    const dotColor = styles.getPropertyValue("--c-circuit-dot").trim() || "rgba(21,21,23,0.14)";
    const ray1 = styles.getPropertyValue("--c-circuit-ray").trim() || "29, 78, 216";
    const ray2 = styles.getPropertyValue("--c-circuit-ray-2").trim() || "180, 83, 9";

    let rafId = null;
    let isVisible = true;
    const gap = 38;
    const pulses = Array.from({ length: 5 }, (_, i) => ({
      x: (i * 210) % 1200,
      y: (i * 130) % 700,
      vx: i % 2 === 0 ? 1.9 : 0,
      vy: i % 2 === 1 ? 1.8 : 0,
      hue: i % 2 === 0 ? ray1 : ray2
    }));

    function resize() {
      const parent = canvas.parentElement;
      if (!parent) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      canvas.width = parent.clientWidth * dpr;
      canvas.height = parent.clientHeight * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    function drawStaticGrid(w, h) {
      ctx.clearRect(0, 0, w, h);
      for (let x = gap / 2; x < w; x += gap) {
        for (let y = gap / 2; y < h; y += gap) {
          const dist = Math.hypot(x - pointerRef.current.x, y - pointerRef.current.y);
          const near = pointerRef.current.active && dist < 120;
          ctx.fillStyle = near ? `rgba(${ray1}, 0.55)` : dotColor;
          ctx.beginPath();
          ctx.arc(x, y, near ? 1.7 : 1.0, 0, Math.PI * 2);
          ctx.fill();
        }
      }
    }

    function tick() {
      const parent = canvas.parentElement;
      if (!parent) return;
      const w = parent.clientWidth;
      const h = parent.clientHeight;
      drawStaticGrid(w, h);

      if (!prefersReduced) {
        pulses.forEach((p) => {
          p.x += p.vx;
          p.y += p.vy;
          if (p.x > w) p.x = 0;
          if (p.y > h) p.y = 0;
          if (Math.random() < 0.012) {
            if (p.vx !== 0) {
              p.vx = 0;
              p.vy = 1.8;
            } else {
              p.vy = 0;
              p.vx = 1.9;
            }
          }

          const grad = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, 38);
          grad.addColorStop(0, `rgba(${p.hue}, 0.35)`);
          grad.addColorStop(1, `rgba(${p.hue}, 0)`);
          ctx.fillStyle = grad;
          ctx.beginPath();
          ctx.arc(p.x, p.y, 38, 0, Math.PI * 2);
          ctx.fill();

          ctx.fillStyle = `rgba(${p.hue}, 0.85)`;
          ctx.fillRect(p.x - 1.5, p.y - 1.5, 3, 3);
        });
      }

      if (isVisible && !prefersReduced) {
        rafId = window.requestAnimationFrame(tick);
      }
    }

    resize();
    tick();

    const onResize = () => resize();
    const onMove = (e) => {
      const rect = canvas.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      pointerRef.current = { x, y, active: x >= 0 && y >= 0 && x <= rect.width && y <= rect.height };
      if (pointerRef.current.active) {
        setCoords({ x: Math.round(x), y: Math.round(y) });
      }
    };

    const observer = new IntersectionObserver(
      (entries) => {
        isVisible = entries[0]?.isIntersecting ?? true;
        if (isVisible && !prefersReduced && !rafId) {
          rafId = window.requestAnimationFrame(tick);
        } else if (!isVisible && rafId) {
          window.cancelAnimationFrame(rafId);
          rafId = null;
        }
      },
      { threshold: 0.05 }
    );

    observer.observe(canvas);
    window.addEventListener("resize", onResize);
    window.addEventListener("mousemove", onMove, { passive: true });

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      observer.disconnect();
      window.removeEventListener("resize", onResize);
      window.removeEventListener("mousemove", onMove);
    };
  }, [prefersReduced, palette]);

  return (
    <div className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`} aria-hidden="true">
      <canvas ref={canvasRef} className="h-full w-full" />
      <div className="pointer-events-none absolute right-5 bottom-4 hidden rounded border border-[var(--c-border)] bg-[var(--c-surface)]/85 px-2.5 py-1 font-mono text-[10px] text-[var(--c-muted)] sm:block">
        GRID [{String(coords.x).padStart(4, "0")}, {String(coords.y).padStart(4, "0")}]
      </div>
    </div>
  );
}
