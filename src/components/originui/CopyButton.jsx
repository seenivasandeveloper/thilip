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
        "inline-flex items-center gap-1.5 rounded-full bg-[#f0f4f9] px-3 py-1.5 text-xs font-medium text-[#0b57d0] transition hover:bg-[#e1e8f2]",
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
