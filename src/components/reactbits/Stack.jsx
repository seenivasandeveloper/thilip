import { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";

export default function Stack({ cards }) {
  const [order, setOrder] = useState(() => cards.map((_, idx) => idx));
  const prefersReduced = useReducedMotion();

  function sendFrontToBack() {
    setOrder((prev) => [...prev.slice(1), prev[0]]);
  }

  function bringBackToFront() {
    setOrder((prev) => [prev[prev.length - 1], ...prev.slice(0, -1)]);
  }

  return (
    <div>
      <div className="perspective-1200 relative mx-auto h-[245px] w-full">
        {order.map((cardIdx, stackPos) => {
          const card = cards[cardIdx];
          const isTop = stackPos === 0;
          const offsetY = stackPos * 10;
          const scale = 1 - stackPos * 0.04;
          const zIndex = cards.length - stackPos;

          return (
            <motion.div
              key={card.step}
              style={{ zIndex }}
              animate={{
                y: offsetY,
                scale,
                opacity: stackPos > 3 ? 0 : 1 - stackPos * 0.14
              }}
              transition={
                prefersReduced
                  ? { duration: 0 }
                  : { type: "spring", stiffness: 260, damping: 24 }
              }
              drag={isTop && !prefersReduced ? "x" : false}
              dragConstraints={{ left: 0, right: 0 }}
              dragElastic={0.45}
              onDragEnd={(_, info) => {
                if (Math.abs(info.offset.x) > 70) sendFrontToBack();
              }}
              onClick={() => {
                if (isTop) sendFrontToBack();
              }}
              className={`absolute inset-x-0 top-0 rounded-3xl bg-white p-6 shadow-[0_12px_32px_-12px_rgba(0,0,0,0.12)] ring-1 ring-black/[0.06] ${isTop ? "cursor-grab active:cursor-grabbing" : "pointer-events-none"
                }`}
            >
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-semibold text-[#0b57d0]">{card.step}</span>
                <span className="text-[11px] text-[#5f6368]">
                  {isTop ? "Drag or click card" : "Next"}
                </span>
              </div>
              <h4 className="mt-2 text-lg font-semibold text-[#1d1d1f]">{card.title}</h4>
              <p className="mt-2 text-sm leading-relaxed text-[#5f6368]">{card.summary}</p>
              <div className="mt-4 flex flex-wrap gap-1.5">
                {card.tags.map((t) => (
                  <span
                    key={t}
                    className="rounded-full bg-[#f0f4f9] px-3 py-0.5 text-[11px] font-medium text-[#1d1d1f]"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </motion.div>
          );
        })}
      </div>

      <div className="mt-8 flex items-center justify-between">
        <span className="font-mono text-xs text-[#5f6368]">
          {order[0] + 1} of {cards.length}
        </span>
        <div className="flex gap-2">
          <button
            type="button"
            onClick={bringBackToFront}
            className="inline-flex items-center gap-1 rounded-full bg-white px-3.5 py-1.5 text-xs font-medium text-[#1d1d1f] ring-1 ring-black/10 hover:bg-[#f5f5f7]"
            aria-label="Previous VAPT stage"
          >
            <ChevronLeft className="h-3.5 w-3.5" />
            Prev
          </button>
          <button
            type="button"
            onClick={sendFrontToBack}
            className="inline-flex items-center gap-1 rounded-full bg-white px-3.5 py-1.5 text-xs font-medium text-[#1d1d1f] ring-1 ring-black/10 hover:bg-[#f5f5f7]"
            aria-label="Next VAPT stage"
          >
            Next
            <ChevronRight className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>
    </div>
  );
}
