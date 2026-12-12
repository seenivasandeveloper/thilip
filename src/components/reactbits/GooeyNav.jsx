import { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { cn } from "../../lib/utils";

/**
 * Adapted from React Bits `GooeyNav` (reactbits.dev/c/components/gooey-nav)
 * Supports controlled activeHref (e.g. scroll-spy) or internal state.
 */
export default function GooeyNav({ items, activeHref: controlledHref, onSelect, className }) {
  const [internalHref, setInternalHref] = useState(items[0]?.href ?? "#hero");
  const activeHref = controlledHref ?? internalHref;
  const prefersReduced = useReducedMotion();

  function handleSelect(href) {
    setInternalHref(href);
    onSelect?.(href);
  }

  return (
    <div className={cn("relative flex items-center", className)}>
      <svg className="hidden" aria-hidden="true">
        <defs>
          <filter id="gooey-nav-filter">
            <feGaussianBlur in="SourceGraphic" stdDeviation="5" result="blur" />
            <feColorMatrix
              in="blur"
              mode="matrix"
              values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 18 -7"
              result="goo"
            />
            <feComposite in="SourceGraphic" in2="goo" operator="atop" />
          </filter>
        </defs>
      </svg>

      <ul
        className="relative flex items-center gap-1 rounded-full border border-[var(--c-border)] bg-[var(--c-surface-alt)] p-1"
        style={!prefersReduced ? { filter: "url(#gooey-nav-filter)" } : undefined}
      >
        {items.map((item) => {
          const active = activeHref === item.href;
          return (
            <li key={item.href} className="relative">
              <a
                href={item.href}
                onClick={() => handleSelect(item.href)}
                className={cn(
                  "relative z-10 block whitespace-nowrap rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors",
                  active ? "text-[var(--c-accent-ink)]" : "text-[var(--c-muted)] hover:text-[var(--c-ink)]"
                )}
              >
                {active && (
                  <motion.span
                    layoutId="gooey-nav-pill"
                    transition={
                      prefersReduced
                        ? { duration: 0 }
                        : { type: "spring", stiffness: 380, damping: 30 }
                    }
                    className="absolute inset-0 -z-10 rounded-full bg-[var(--c-accent)]"
                  />
                )}
                {item.label}
              </a>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
