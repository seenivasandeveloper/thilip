import { useState } from "react";
import { cn } from "../../lib/utils";

/**
 * Adapted from React Bits `TechText` (reactbits.dev/c/text-animations/tech-text)
 * Reveals blueprint vector outlines and measurement ticks around the pointer radius.
 */
export default function TechText({ text, className }) {
  const [hoveredIdx, setHoveredIdx] = useState(null);

  return (
    <h1
      aria-label={text}
      className={cn(
        "relative inline-flex flex-wrap items-baseline font-bold tracking-[-0.03em] text-[#111827] select-none",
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
              near ? "text-[#0B57D0]" : "text-[#111827]"
            )}
            style={
              isExact
                ? {
                    WebkitTextStroke: "1.25px #FF6D3F",
                    color: "transparent"
                  }
                : undefined
            }
          >
            {char}
            {isExact && (
              <span
                aria-hidden="true"
                className="pointer-events-none absolute -top-2 left-1/2 h-1.5 w-px -translate-x-1/2 bg-[#FF6D3F]"
              />
            )}
            {near && (
              <span
                aria-hidden="true"
                className="pointer-events-none absolute -bottom-1 left-0 right-0 h-px border-b border-dashed border-[#0B57D0]/60"
              />
            )}
          </span>
        );
      })}
    </h1>
  );
}
