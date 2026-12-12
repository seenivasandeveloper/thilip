import { cn } from "../../lib/utils";

/**
 * Apple / Google Material 3 Pill Segmented Control
 */
export default function SegmentedControl({ options, value, onChange, ariaLabel, className }) {
  return (
    <div
      role="tablist"
      aria-label={ariaLabel}
      className={cn(
        "inline-flex flex-wrap gap-1 rounded-full bg-[#e8eaed] p-1",
        className
      )}
    >
      {options.map((opt) => {
        const active = value === opt.key;
        return (
          <button
            key={opt.key}
            type="button"
            role="tab"
            aria-selected={active}
            onClick={() => onChange(opt.key)}
            className={cn(
              "rounded-full px-4 py-1.5 text-xs font-medium transition-all",
              active
                ? "bg-white text-[#1d1d1f] shadow-xs"
                : "text-[#5f6368] hover:text-[#1d1d1f]"
            )}
          >
            {opt.label}
          </button>
        );
      })}
    </div>
  );
}
