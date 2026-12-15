import { useEffect } from "react";
import { Command } from "cmdk";
import { FileText, Search, ShieldAlert, Terminal } from "lucide-react";
import { PROFILE, PROJECTS } from "../../data/portfolioData";

export default function CommandPalette({ open, onOpenChange, onSelectProject, onOpenResume, onCopyEmail }) {
  useEffect(() => {
    const down = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        onOpenChange(!open);
      } else if (e.key === "Escape" && open) {
        onOpenChange(false);
      }
    };
    document.addEventListener("keydown", down);
    return () => document.removeEventListener("keydown", down);
  }, [open, onOpenChange]);

  if (!open) return null;

  function jumpTo(selector) {
    onOpenChange(false);
    document.querySelector(selector)?.scrollIntoView({ behavior: "smooth" });
  }

  return (
    <div
      className="no-print fixed inset-0 z-50 flex items-start justify-center bg-black/30 p-4 pt-[12vh] backdrop-blur-sm"
      onClick={(e) => {
        if (e.target === e.currentTarget) onOpenChange(false);
      }}
    >
      <Command
        label="Spotlight Quick Navigation"
        className="w-full max-w-lg overflow-hidden rounded-[24px] border border-white/18 bg-[#0E328C]/95 text-[#F8FAFC] shadow-2xl backdrop-blur-2xl"
      >
        <div className="flex items-center gap-2.5 border-b border-white/10 px-4 py-3">
          <Search className="h-4 w-4 text-[#86868B]" />
          <Command.Input
            autoFocus
            placeholder="Search sections, projects, SHA-256 lab, or CV..."
            className="w-full bg-transparent text-sm text-[#F5F5F7] placeholder:text-[#86868B] focus:outline-none"
          />
          <button
            type="button"
            onClick={() => onOpenChange(false)}
            className="rounded-full bg-white/10 px-2.5 py-0.5 font-mono text-[11px] text-[#A1A1A6]"
          >
            Esc
          </button>
        </div>

        <Command.List className="max-h-80 overflow-y-auto p-2">
          <Command.Empty className="px-3 py-4 text-center text-sm text-[#86868B]">
            No matching results found.
          </Command.Empty>

          <Command.Group heading="Sections" className="px-2 py-1 text-[11px] font-semibold text-[#86868B]">
            {[
              { label: "Home & Hero", target: "#hero" },
              { label: "About & Interactive CLI", target: "#about" },
              { label: "Security Projects", target: "#projects" },
              { label: "Interactive SHA-256 + Blockchain Lab", target: "#simulator" },
              { label: "Technical Arsenal", target: "#skills" },
              { label: "Experience & Certifications", target: "#experience" },
              { label: "Contact & Coimbatore Globe", target: "#contact" }
            ].map((item) => (
              <Command.Item
                key={item.target}
                onSelect={() => jumpTo(item.target)}
                className="flex cursor-pointer items-center gap-2.5 rounded-xl px-3 py-2 text-sm text-[#F5F5F7] aria-selected:bg-[#0071E3] aria-selected:text-white"
              >
                <Terminal className="h-3.5 w-3.5 opacity-75" />
                <span>{item.label}</span>
              </Command.Item>
            ))}
          </Command.Group>

          <Command.Group heading="Projects" className="mt-1 px-2 py-1 text-[11px] font-semibold text-[#5f6368]">
            {PROJECTS.map((proj) => (
              <Command.Item
                key={proj.id}
                onSelect={() => {
                  onOpenChange(false);
                  onSelectProject(proj);
                }}
                className="flex cursor-pointer items-center gap-2.5 rounded-xl px-3 py-2 text-sm text-[#1d1d1f] aria-selected:bg-[#0071e3] aria-selected:text-white"
              >
                <ShieldAlert className="h-3.5 w-3.5 opacity-75" />
                <span>{proj.title}</span>
              </Command.Item>
            ))}
          </Command.Group>

          <Command.Group heading="Actions" className="mt-1 px-2 py-1 text-[11px] font-semibold text-[#5f6368]">
            <Command.Item
              onSelect={() => {
                onOpenChange(false);
                onOpenResume();
              }}
              className="flex cursor-pointer items-center gap-2.5 rounded-xl px-3 py-2 text-sm text-[#1d1d1f] aria-selected:bg-[#0071e3] aria-selected:text-white"
            >
              <FileText className="h-3.5 w-3.5 opacity-75" />
              <span>View / Print ATS Resume</span>
            </Command.Item>
            <Command.Item
              onSelect={() => {
                onOpenChange(false);
                onCopyEmail();
              }}
              className="flex cursor-pointer items-center gap-2.5 rounded-xl px-3 py-2 text-sm text-[#1d1d1f] aria-selected:bg-[#0071e3] aria-selected:text-white"
            >
              <Terminal className="h-3.5 w-3.5 opacity-75" />
              <span>Copy Email ({PROFILE.email})</span>
            </Command.Item>
          </Command.Group>
        </Command.List>
      </Command>
    </div>
  );
}
