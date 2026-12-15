import { useState } from "react";
import { cn } from "../../lib/utils";

/**
 * Adapted from React Bits `TechText` (reactbits.dev/c/text-animations/tech-text)
 * Reveals blueprint vector outlines and measurement ticks around the pointer radius.
 */
export default function TechText({ text, dark = true, className }) {
  const [hoveredIdx, setHoveredIdx] = useState(null);

  return (
    <h1
      aria-label={text}
      className={cn(
        "relative inline-flex flex-wrap items-baseline font-semibold tracking-[-0.035em] select-none",
        dark ? "text-[#F5F5F7]" : "text-[#1D1D1F]",
        className
      )}
    >
      {text.split("").map((char, idx) => {
        if (char === " ") {
          return <span key={idx} className="w-3 sm:w-4" aria-hidden="true" />;
        }
        const isExact = hoveredIdx === idx;
        const near = hoveredIdx !== null && Math.abs(hoveredIdx - idx) <= 1;

        return (
          <span
            key={idx}
            onMouseEnter={() => setHoveredIdx(idx)}
            onMouseLeave={() => setHoveredIdx(null)}
            className={cn(
              "relative inline-block transition-all duration-150",
              near
                ? dark
                  ? "text-[#2997FF]"
                  : "text-[#0071E3]"
                : dark
                  ? "text-[#F5F5F7]"
                  : "text-[#1D1D1F]"
            )}
            style={
              isExact
                ? {
                    WebkitTextStroke: dark ? "1.25px #2997FF" : "1.25px #0071E3",
                    color: "transparent"
                  }
                : undefined
            }
          >
            {char}
            {isExact && (
              <span
                aria-hidden="true"
                className="pointer-events-none absolute -top-2 left-1/2 h-1.5 w-px -translate-x-1/2 bg-[#2997FF]"
              />
            )}
            {near && (
              <span
                aria-hidden="true"
                className="pointer-events-none absolute -bottom-1 left-0 right-0 h-px border-b border-dashed border-[#2997FF]/60"
              />
            )}
          </span>
        );
      })}
    </h1>
  );
}
