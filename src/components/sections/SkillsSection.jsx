import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import SegmentedControl from "../originui/SegmentedControl";
import { ToolSvgIcon } from "../graphics/StudioGraphics";
import { RevealInOut } from "../ui/MotionPrimitives";
import { SKILL_GROUPS } from "../../data/portfolioData";

const FILTERS = [
  { key: "all", label: "All" },
  { key: "domains", label: "Security Domains" },
  { key: "tools", label: "Testing Tools" },
  { key: "systems", label: "Systems & Crypto" }
];

const COLOURFUL_TOOLS = [
  { name: "Burp Suite", usage: "HTTP Proxy interception, Repeater tampering & Intruder parameter fuzzing." },
  { name: "OWASP ZAP", usage: "Automated & manual web application vulnerability scanning." },
  { name: "Nessus", usage: "Endpoint vulnerability scanning & compliance reporting at Novitech." },
  { name: "Nmap (NSE)", usage: "Network host discovery, port scanning & NSE vulnerability scripts." },
  { name: "Wireshark", usage: "PCAP stream dissection across TCP, UDP, ARP, and DNS flows." },
  { name: "Metasploit", usage: "Controlled exploit validation and PoC verification." },
  { name: "Postman", usage: "REST API collection auditing, auth header tampering & payload tests." },
  { name: "Python", usage: "Security automation scripts and SHA-256 integrity verification tooling." }
];

export default function SkillsSection() {
  const [filter, setFilter] = useState("all");
  const [selectedSkill, setSelectedSkill] = useState(COLOURFUL_TOOLS[0]);

  const visibleGroups =
    filter === "all" ? SKILL_GROUPS : SKILL_GROUPS.filter((g) => g.key === filter);

  return (
    <section id="skills" className="bg-white py-24 sm:py-28">
      <div className="mx-auto w-full max-w-[1040px] px-6">
        <RevealInOut className="mb-12 flex flex-wrap items-end justify-between gap-6">
          <div>
            <span className="inline-block rounded-full bg-[#D3E3FD] px-3.5 py-1 text-xs font-semibold text-[#0B57D0]">
              Technical Arsenal
            </span>
            <h2 className="mt-3 text-3xl font-semibold tracking-[-0.025em] text-[#1D1D1F] sm:text-4xl">
              Tools &amp; Capabilities
            </h2>
          </div>

          <SegmentedControl
            options={FILTERS}
            value={filter}
            onChange={setFilter}
            ariaLabel="Filter technical skills"
          />
        </RevealInOut>

        {/* Animated 3-Colour Tool Tiles */}
        <RevealInOut className="mb-6 grid grid-cols-2 gap-4 sm:grid-cols-4 lg:grid-cols-8" delay={0.05}>
          {COLOURFUL_TOOLS.map((tool) => {
            const active = selectedSkill.name === tool.name;
            return (
              <motion.button
                key={tool.name}
                type="button"
                whileHover={{ y: -6, scale: 1.06 }}
                whileTap={{ scale: 0.95 }}
                transition={{ type: "spring", stiffness: 400, damping: 20 }}
                onClick={() => setSelectedSkill(tool)}
                className={`relative flex flex-col items-center gap-3 rounded-[24px] p-4 text-center transition-colors ${
                  active
                    ? "bg-[#D3E3FD] ring-2 ring-[#0B57D0]/30"
                    : "bg-[#F6F8FC] hover:bg-[#FFF0EB]/70"
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="active-tool-dot"
                    className="absolute top-2.5 right-2.5 h-2 w-2 rounded-full bg-[#FF6D3F]"
                    transition={{ type: "spring", stiffness: 500, damping: 30 }}
                  />
                )}
                <ToolSvgIcon toolKey={tool.name} className="h-10 w-10" />
                <span className="text-xs font-medium text-[#1D1D1F]">{tool.name}</span>
              </motion.button>
            );
          })}
        </RevealInOut>

        {/* Animated Single-Line Inspector */}
        <AnimatePresence mode="wait">
          <motion.p
            key={selectedSkill.name}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.2 }}
            aria-live="polite"
            className="mb-10 text-center text-sm text-[#5F6368]"
          >
            <strong className="font-semibold text-[#0B57D0]">{selectedSkill.name}:</strong>{" "}
            {selectedSkill.usage}
          </motion.p>
        </AnimatePresence>

        {/* Animated Filtered Skill Groups */}
        <motion.div layout className="grid grid-cols-1 gap-6 md:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {visibleGroups.map((group) => (
              <motion.article
                key={group.key}
                layout
                initial={{ opacity: 0, scale: 0.95, y: 12 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95, y: -8 }}
                transition={{ type: "spring", stiffness: 320, damping: 26 }}
                whileHover={{ y: -4 }}
                className="rounded-[28px] bg-[#F6F8FC] p-7 transition-shadow hover:shadow-[0_12px_28px_-10px_rgba(11,87,208,0.12)]"
              >
                <h3 className="mb-4 text-base font-semibold text-[#1D1D1F]">{group.title}</h3>
                <div className="flex flex-wrap gap-2">
                  {group.items.map((item) => {
                    const active = selectedSkill.name === item.name;
                    return (
                      <motion.button
                        key={item.name}
                        type="button"
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={() => setSelectedSkill(item)}
                        className={`rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors ${
                          active
                            ? "bg-[#FF6D3F] text-white shadow-sm"
                            : "bg-white text-[#1D1D1F] hover:bg-[#D3E3FD] hover:text-[#0B57D0]"
                        }`}
                      >
                        {item.name}
                      </motion.button>
                    );
                  })}
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
