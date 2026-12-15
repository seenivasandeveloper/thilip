import { motion, useScroll, useSpring } from "framer-motion";

/**
 * Top 3-color scroll progress indicator (#0B57D0 -> #FF6D3F)
 */
export function ScrollProgressBar() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 26,
    restDelta: 0.001
  });

  return (
    <motion.div
      aria-hidden="true"
      style={{
        scaleX,
        transformOrigin: "0%",
        background: "linear-gradient(90deg, #0071E3 0%, #2997FF 60%, #BF5AF2 100%)"
      }}
      className="no-print fixed top-0 right-0 left-0 z-50 h-[2px]"
    />
  );
}

/**
 * Section In & Out Scroll Animation (animates in when entering viewport and out when leaving)
 */
export function RevealInOut({ children, className = "", delay = 0 }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 36, scale: 0.985 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: false, amount: 0.12 }}
      transition={{
        duration: 0.55,
        delay,
        ease: [0.22, 1, 0.36, 1]
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

/**
 * Staggered Card with tactile hover lift & micro-spring press
 */
export function HoverCard({ children, className = "", delay = 0 }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: false, amount: 0.15 }}
      whileHover={{ y: -6, scale: 1.012 }}
      whileTap={{ scale: 0.99 }}
      transition={{
        type: "spring",
        stiffness: 280,
        damping: 22,
        delay
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
