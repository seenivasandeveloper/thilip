import { cn } from "../../lib/utils";

export default function OrbitingCircles({
  children,
  radius = 120,
  duration = 22,
  delay = 0,
  reverse = false,
  className
}) {
  return (
    <div
      style={{
        "--radius": radius,
        "--duration": `${duration}s`,
        animationDelay: `${-delay}s`,
        animationDirection: reverse ? "reverse" : "normal"
      }}
      className={cn(
        "animate-orbit pointer-events-none absolute top-1/2 left-1/2 -mt-5 -ml-5 flex h-10 w-10 items-center justify-center rounded-full border border-[var(--c-border)] bg-[var(--c-surface)] text-[var(--c-accent)] shadow-md",
        className
      )}
    >
      {children}
    </div>
  );
}
