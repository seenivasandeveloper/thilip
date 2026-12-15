import { cn } from "../../lib/utils";

/**
 * Apple / Google Material 3 Pill Segmented Control
 */
export default function SegmentedControl({ options, value, onChange, ariaLabel, dark = false, className }) {
  return (
    <div
      role="tablist"
      aria-label={ariaLabel}
      className={cn(
        "inline-flex flex-wrap gap-1 rounded-full p-1",
        dark ? "bg-[#081D5C] border border-white/12" : "bg-[#E5E5EA]",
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
                ? dark
                  ? "bg-[#38BDF8] text-[#0A2472] shadow-xs"
                  : "bg-white text-[#1D1D1F] shadow-xs"
                : dark
                  ? "text-[#BFDBFE] hover:text-white"
                  : "text-[#6E6E73] hover:text-[#1D1D1F]"
            )}
          >
            {opt.label}
          </button>
        );
      })}
    </div>
  );
}
