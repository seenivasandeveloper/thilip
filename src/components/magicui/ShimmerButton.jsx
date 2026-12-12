import { cn } from "../../lib/utils";

/**
 * Palette-aware Magic UI `ShimmerButton` with 3D extruded tactile depth
 */
export default function ShimmerButton({ children, className, as = "button", ...props }) {
  const Tag = as;
  return (
    <Tag
      className={cn(
        "group relative inline-flex items-center justify-center gap-2 overflow-hidden rounded-xl bg-[var(--c-accent)] px-5 py-2.5 text-sm font-semibold text-[var(--c-accent-ink)] shadow-[0_5px_0_rgba(0,0,0,0.28),0_12px_24px_-8px_rgba(0,0,0,0.35)] transition-all duration-150 hover:brightness-110 active:translate-y-1 active:shadow-none",
        className
      )}
      {...props}
    >
      <span
        aria-hidden="true"
        className="animate-shimmer-sweep pointer-events-none absolute inset-y-0 left-0 w-1/3 bg-white/30 blur-[2px]"
      />
      <span className="relative z-10 inline-flex items-center gap-2">{children}</span>
    </Tag>
  );
}
