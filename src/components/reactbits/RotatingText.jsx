import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { cn } from "../../lib/utils";

/**
 * Adapted from React Bits `RotatingText` (reactbits.dev/c/text-animations/rotating-text)
 */
export default function RotatingText({ texts, interval = 2600, className }) {
  const [index, setIndex] = useState(0);
  const prefersReduced = useReducedMotion();

  useEffect(() => {
    if (prefersReduced || texts.length <= 1) return;
    const id = window.setInterval(() => {
      setIndex((prev) => (prev + 1) % texts.length);
    }, interval);
    return () => window.clearInterval(id);
  }, [texts.length, interval, prefersReduced]);

  if (prefersReduced) {
    return <span className={cn("inline-block", className)}>{texts[0]}</span>;
  }

  return (
    <span className={cn("perspective-1200 relative inline-flex overflow-hidden align-bottom", className)}>
      <AnimatePresence mode="wait">
        <motion.span
          key={texts[index]}
          initial={{ y: "100%", opacity: 0, rotateX: -55 }}
          animate={{ y: "0%", opacity: 1, rotateX: 0 }}
          exit={{ y: "-100%", opacity: 0, rotateX: 55 }}
          transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
          className="inline-block"
        >
          {texts[index]}
        </motion.span>
      </AnimatePresence>
    </span>
  );
}
