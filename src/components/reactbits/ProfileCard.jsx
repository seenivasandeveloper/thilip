import { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { RotateCw } from "lucide-react";
import { cn } from "../../lib/utils";

/**
 * Apple + Google style 3D ProfileCard (rounded-3xl, crisp white sheet, soft ambient shadow).
 */
export default function ProfileCard({
  avatarSrc,
  name,
  title,
  location,
  status,
  backDetails,
  className
}) {
  const [flipped, setFlipped] = useState(false);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });
  const prefersReduced = useReducedMotion();

  function handleMouseMove(e) {
    if (prefersReduced || flipped) return;
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width;
    const y = (e.clientY - rect.top) / rect.height;
    setTilt({ rx: (0.5 - y) * 8, ry: (x - 0.5) * 8 });
  }

  return (
    <div
      className={cn("perspective-1200 mx-auto w-full max-w-sm", className)}
      onMouseMove={handleMouseMove}
      onMouseLeave={() => setTilt({ rx: 0, ry: 0 })}
    >
      <motion.div
        animate={{
          rotateY: flipped ? 180 : tilt.ry,
          rotateX: flipped ? 0 : tilt.rx
        }}
        transition={
          prefersReduced
            ? { duration: 0 }
            : { type: "spring", stiffness: 220, damping: 24 }
        }
        className="preserve-3d relative min-h-[430px] w-full"
      >
        {/* Front Face */}
        <div className="backface-hidden absolute inset-0 flex flex-col justify-between rounded-3xl bg-white p-7 shadow-[0_16px_40px_-14px_rgba(0,0,0,0.08)] ring-1 ring-black/[0.06]">
          <div className="flex items-center justify-between">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#e6f4ea] px-3 py-1 text-[11px] font-medium text-[#137333]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#1e8e3e]" />
              {status}
            </span>
            <span className="font-mono text-[11px] text-[#5f6368]">2026</span>
          </div>

          <div className="my-4 flex flex-col items-center text-center">
            <div className="relative h-40 w-40 overflow-hidden rounded-3xl bg-[#f0f4f9] ring-1 ring-black/[0.05]">
              <img
                src={avatarSrc}
                alt={name}
                width="160"
                height="160"
                loading="lazy"
                decoding="async"
                className="h-full w-full object-cover object-top"
              />
            </div>
            <h3 className="mt-4 text-xl font-semibold tracking-tight text-[#1d1d1f]">{name}</h3>
            <p className="mt-1 text-sm font-medium text-[#0b57d0]">{title}</p>
            <p className="mt-1 text-xs text-[#5f6368]">{location}</p>
          </div>

          <button
            type="button"
            onClick={() => setFlipped(true)}
            className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#f0f4f9] px-4 py-2.5 text-xs font-semibold text-[#0b57d0] transition hover:bg-[#e1e8f2]"
          >
            <RotateCw className="h-3.5 w-3.5" />
            View Verified Credentials
          </button>
        </div>

        {/* Back Face */}
        <div
          className="backface-hidden absolute inset-0 flex flex-col justify-between rounded-3xl bg-[#1d1d1f] p-7 text-white shadow-[0_16px_40px_-14px_rgba(0,0,0,0.2)]"
          style={{ transform: "rotateY(180deg)" }}
        >
          <div>
            <div className="flex items-center justify-between border-b border-white/15 pb-3">
              <span className="text-xs font-semibold text-[#8ab4f8]">Verified Credentials</span>
              <span className="font-mono text-[11px] text-white/60">2022–2026</span>
            </div>

            <div className="mt-4 space-y-3 text-sm">
              <div className="rounded-2xl bg-white/10 p-3.5">
                <p className="text-[11px] text-white/65">Academic Standing</p>
                <p className="mt-0.5 font-semibold">{backDetails.education}</p>
              </div>

              <div className="rounded-2xl bg-white/10 p-3.5">
                <p className="text-[11px] text-white/65">Internships</p>
                <p className="mt-0.5 text-xs text-white/90">{backDetails.internships}</p>
              </div>

              <div className="rounded-2xl bg-white/10 p-3.5">
                <p className="text-[11px] text-white/65">Certifications</p>
                <ul className="mt-1 list-disc space-y-1 pl-4 text-xs text-white/90">
                  {backDetails.certs.map((c) => (
                    <li key={c}>{c}</li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          <button
            type="button"
            onClick={() => setFlipped(false)}
            className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-white px-4 py-2.5 text-xs font-semibold text-[#1d1d1f] transition hover:bg-[#f5f5f7]"
          >
            <RotateCw className="h-3.5 w-3.5" />
            Return to Front
          </button>
        </div>
      </motion.div>
    </div>
  );
}
