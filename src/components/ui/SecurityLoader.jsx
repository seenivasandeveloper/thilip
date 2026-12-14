import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";

const BRAND_TITLE = "THILIPHAARAN".split("");
const BOOT_STEPS = [
  "TLS 1.3 HANDSHAKE",
  "VERIFYING SHA-256 INTEGRITY",
  "OWASP APPSEC READY"
];

/**
 * Cybersecurity & AppSec preloader inheriting design tokens from src/index.css.
 */
export default function SecurityLoader({
  isLoading = true,
  minDurationMs = 1400,
  onComplete
}) {
  const prefersReduced = useReducedMotion();
  const [stepIdx, setStepIdx] = useState(0);

  useEffect(() => {
    if (!isLoading) return;

    const step1 = window.setTimeout(() => setStepIdx(1), Math.round(minDurationMs * 0.35));
    const step2 = window.setTimeout(() => setStepIdx(2), Math.round(minDurationMs * 0.72));
    const done = window.setTimeout(() => {
      onComplete?.();
    }, minDurationMs);

    return () => {
      window.clearTimeout(step1);
      window.clearTimeout(step2);
      window.clearTimeout(done);
    };
  }, [isLoading, minDurationMs, onComplete]);

  return (
    <AnimatePresence>
      {isLoading && (
        <motion.div
          role="status"
          aria-live="polite"
          aria-label="Initializing Cybersecurity Portfolio"
          initial={{ opacity: 1 }}
          exit={
            prefersReduced
              ? { opacity: 0, transition: { duration: 0.15 } }
              : {
                  opacity: 0,
                  y: "-4%",
                  transition: { duration: 0.48, ease: [0.22, 1, 0.36, 1] }
                }
          }
          className="no-print fixed inset-0 z-50 flex flex-col items-center justify-center overflow-hidden px-6"
          style={{
            backgroundColor: "var(--c1-canvas)",
            color: "var(--c-ink)"
          }}
        >
          <motion.div
            initial={prefersReduced ? { opacity: 1 } : { opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
            className="relative flex flex-col items-center rounded-[32px] px-10 py-9 backdrop-blur-xl"
            style={{
              backgroundColor: "var(--c1-surface)",
              border: "1px solid var(--c-border)",
              boxShadow: "0 24px 60px -18px rgba(11, 87, 208, 0.15)"
            }}
          >
            {/* Centerpiece: Rotating VAPT Radar Sweep + AppSec Shield Lock */}
            <div className="relative flex h-24 w-24 items-center justify-center">
              <motion.svg
                viewBox="0 0 96 96"
                fill="none"
                aria-hidden="true"
                className="absolute inset-0 h-full w-full"
                animate={prefersReduced ? undefined : { rotate: 360 }}
                transition={
                  prefersReduced
                    ? undefined
                    : { duration: 6, repeat: Infinity, ease: "linear" }
                }
              >
                <circle
                  cx="48"
                  cy="48"
                  r="42"
                  stroke="var(--c2-cobalt)"
                  strokeOpacity="0.24"
                  strokeWidth="2"
                  strokeDasharray="10 6"
                />
                {/* Radar sweep arc & target nodes */}
                <path
                  d="M48 6 A42 42 0 0 1 86 30"
                  stroke="var(--c3-coral)"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                />
                <circle cx="48" cy="6" r="3" fill="var(--c3-coral)" />
                <circle cx="86" cy="30" r="2.5" fill="var(--c2-cobalt)" />
              </motion.svg>

              {/* Inner AppSec Shield + Verified Check */}
              <motion.svg
                viewBox="0 0 48 48"
                fill="none"
                aria-hidden="true"
                className="relative z-10 h-12 w-12"
                initial={prefersReduced ? false : { scale: 0.72, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ duration: 0.42, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
              >
                <path
                  d="M24 5L40 11.5V22.5C40 32.5 32.8 40 24 43C15.2 40 8 32.5 8 22.5V11.5L24 5Z"
                  fill="var(--c2-cobalt-soft)"
                  stroke="var(--c2-cobalt)"
                  strokeWidth="2"
                />
                <motion.path
                  d="M17.5 24.5L22 29L31 19"
                  stroke={stepIdx === 2 ? "var(--c3-coral)" : "var(--c2-cobalt)"}
                  strokeWidth="3"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  initial={prefersReduced ? false : { pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ duration: 0.55, delay: 0.2 }}
                />
              </motion.svg>
            </div>

            {/* Staggered Kinetic Cybersecurity Wordmark */}
            <div
              className="mt-5 flex items-center justify-center text-lg font-bold sm:text-xl"
              style={{ textShadow: "0 0 22px rgba(11, 87, 208, 0.16)" }}
            >
              {BRAND_TITLE.map((char, idx) => (
                <motion.span
                  key={`${char}-${idx}`}
                  initial={
                    prefersReduced
                      ? { opacity: 1 }
                      : { opacity: 0, y: 8, letterSpacing: "0.06em" }
                  }
                  animate={{ opacity: 1, y: 0, letterSpacing: "0.16em" }}
                  transition={{
                    duration: prefersReduced ? 0 : 0.36,
                    delay: prefersReduced ? 0 : 0.08 + idx * 0.032,
                    ease: [0.22, 1, 0.36, 1]
                  }}
                  style={{
                    color: idx < 6 ? "var(--c2-cobalt)" : "var(--c-ink)"
                  }}
                >
                  {char}
                </motion.span>
              ))}
              <motion.span
                initial={prefersReduced ? { opacity: 1 } : { opacity: 0, scale: 0.85 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: prefersReduced ? 0 : 0.45, duration: 0.25 }}
                className="ml-2 rounded-full px-2.5 py-0.5 font-mono text-[11px] font-bold"
                style={{
                  backgroundColor: "var(--c3-coral-soft)",
                  color: "var(--c3-coral)"
                }}
              >
                SEC
              </motion.span>
            </div>

            {/* Live Security Handshake Status */}
            <AnimatePresence mode="wait">
              <motion.p
                key={BOOT_STEPS[stepIdx]}
                initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: 4 }}
                animate={{ opacity: 1, y: 0 }}
                exit={prefersReduced ? { opacity: 0 } : { opacity: 0, y: -4 }}
                transition={{ duration: 0.18 }}
                className="mt-2 font-mono text-[11px] font-semibold tracking-wider"
                style={{ color: "var(--c-muted)" }}
              >
                [{BOOT_STEPS[stepIdx]}]
              </motion.p>
            </AnimatePresence>

            {/* SHA-256 / VAPT Progress Bar */}
            <div
              className="relative mt-4 h-[3px] w-52 overflow-hidden rounded-full"
              style={{ backgroundColor: "var(--c2-cobalt-soft)" }}
            >
              <motion.div
                className="h-full w-full origin-left rounded-full"
                style={{
                  background:
                    "linear-gradient(90deg, var(--c2-cobalt) 0%, var(--c3-coral) 100%)"
                }}
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{
                  duration: prefersReduced ? 0.15 : minDurationMs / 1000,
                  ease: [0.22, 1, 0.36, 1]
                }}
              />
            </div>

            {/* Subtle Hex Packet Ticks */}
            <div className="mt-2 flex w-52 justify-between px-1 opacity-45" aria-hidden="true">
              {Array.from({ length: 8 }).map((_, i) => (
                <span
                  key={i}
                  className="h-1 w-2.5 rounded-full"
                  style={{
                    backgroundColor: i % 3 === 0 ? "var(--c3-coral)" : "var(--c2-cobalt)"
                  }}
                />
              ))}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
