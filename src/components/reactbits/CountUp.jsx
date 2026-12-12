import { useEffect, useRef, useState } from "react";
import { useInView, useReducedMotion } from "framer-motion";

/**
 * Adapted from React Bits `CountUp` (reactbits.dev/c/text-animations/count-up)
 */
export default function CountUp({ to, decimals = 0, suffix = "", duration = 1100 }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.5 });
  const prefersReduced = useReducedMotion();
  const [display, setDisplay] = useState(prefersReduced ? to : 0);

  useEffect(() => {
    if (!inView) return;
    if (prefersReduced) {
      setDisplay(to);
      return;
    }

    let rafId = null;
    const start = performance.now();

    function frame(now) {
      const elapsed = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - elapsed, 3);
      setDisplay(to * eased);
      if (elapsed < 1) {
        rafId = window.requestAnimationFrame(frame);
      } else {
        setDisplay(to);
      }
    }

    rafId = window.requestAnimationFrame(frame);
    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, [inView, to, duration, prefersReduced]);

  return (
    <span ref={ref}>
      {display.toFixed(decimals)}
      {suffix}
    </span>
  );
}
