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
  dark = false,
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
        <div
          className={`backface-hidden absolute inset-0 flex flex-col justify-between rounded-[28px] p-7 ${
            dark ? "apple-bento-dark text-[#F5F5F7]" : "apple-bento-light text-[#1D1D1F]"
          }`}
        >
          <div className="flex items-center justify-between">
            <span
              className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[11px] font-medium ${
                dark
                  ? "bg-[#30D158]/15 text-[#30D158]"
                  : "bg-[#e6f4ea] text-[#137333]"
              }`}
            >
              <span className="h-1.5 w-1.5 rounded-full bg-[#30D158]" />
              {status}
            </span>
            <span className={`font-mono text-[11px] ${dark ? "text-[#86868B]" : "text-[#6E6E73]"}`}>
              2026
            </span>
          </div>

          <div className="my-4 flex flex-col items-center text-center">
            <div
              className={`relative h-40 w-40 overflow-hidden rounded-[24px] ring-1 ${
                dark ? "bg-[#161617] ring-white/10" : "bg-[#F5F5F7] ring-black/[0.06]"
              }`}
            >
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
            <h3 className={`mt-4 text-xl font-semibold tracking-tight ${dark ? "text-[#F5F5F7]" : "text-[#1D1D1F]"}`}>
              {name}
            </h3>
            <p className={`mt-1 text-sm font-medium ${dark ? "text-[#2997FF]" : "text-[#0071E3]"}`}>
              {title}
            </p>
            <p className={`mt-1 text-xs ${dark ? "text-[#86868B]" : "text-[#6E6E73]"}`}>{location}</p>
          </div>

          <button
            type="button"
            onClick={() => setFlipped(true)}
            className={`inline-flex w-full items-center justify-center gap-2 rounded-full px-4 py-2.5 text-xs font-medium transition ${
              dark
                ? "bg-white/[0.08] text-[#2997FF] hover:bg-white/[0.14]"
                : "bg-[#F5F5F7] text-[#0071E3] hover:bg-[#E8E8ED]"
            }`}
          >
            <RotateCw className="h-3.5 w-3.5" />
            View Verified Credentials
          </button>
        </div>

        {/* Back Face */}
        <div
          className="backface-hidden absolute inset-0 flex flex-col justify-between rounded-[28px] border border-white/18 bg-[#0A2472] p-7 text-white shadow-[0_16px_40px_-14px_rgba(4,16,56,0.55)]"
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
