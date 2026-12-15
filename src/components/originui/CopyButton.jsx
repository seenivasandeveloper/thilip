import { useState } from "react";
import { Check, Copy } from "lucide-react";
import { toast } from "sonner";
import { cn } from "../../lib/utils";

export default function CopyButton({ value, label = "Copy", className }) {
  const [copied, setCopied] = useState(false);

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(true);
      toast.success(`Copied ${value} to clipboard`);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      toast.error("Clipboard unavailable — opening mail client");
      window.location.href = `mailto:${value}`;
    }
  }

  return (
    <button
      type="button"
      onClick={handleCopy}
      aria-label={`Copy ${value}`}
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full border border-black/[0.08] bg-white/[0.08] px-3 py-1.5 text-xs font-medium text-[#2997FF] transition hover:bg-[#0071E3] hover:text-white",
        className
      )}
    >
      {copied ? (
        <Check className="h-3.5 w-3.5 text-[#1e8e3e]" />
      ) : (
        <Copy className="h-3.5 w-3.5" />
      )}
      <span>{copied ? "Copied" : label}</span>
    </button>
  );
}
