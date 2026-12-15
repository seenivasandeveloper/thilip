import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import SegmentedControl from "../originui/SegmentedControl";
import { ToolSvgIcon } from "../graphics/StudioGraphics";
import { RevealInOut } from "../ui/MotionPrimitives";
import { useSectionDark } from "../../lib/ThemeContext";
import { SKILL_GROUPS } from "../../data/portfolioData";

const FILTERS = [
  { key: "all", label: "All" },
  { key: "domains", label: "Domains" },
  { key: "tools", label: "Tools" },
  { key: "systems", label: "Systems" }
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
  const isDark = useSectionDark("light");
  const [filter, setFilter] = useState("all");
  const [selectedSkill, setSelectedSkill] = useState(COLOURFUL_TOOLS[0]);

  const visibleGroups =
    filter === "all" ? SKILL_GROUPS : SKILL_GROUPS.filter((g) => g.key === filter);

  return (
    <section
      id="skills"
      className={`py-24 transition-colors duration-300 sm:py-28 ${
        isDark ? "bg-[#0E328C] text-[#F8FAFC]" : "bg-white text-[#1D1D1F]"
      }`}
    >
      <div className="mx-auto w-full max-w-[1120px] px-6">
        <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12">
          {/* Sticky Left Column: Title + 4x2 macOS App-Icon Grid + Live Inspector */}
          <div className="space-y-6 lg:sticky lg:top-20 lg:col-span-5">
            <RevealInOut>
              <span
                className={`inline-block rounded-full border px-3.5 py-1 text-xs font-medium ${
                  isDark
                    ? "border-white/15 bg-[#123999] text-[#38BDF8]"
                    : "border-black/[0.08] bg-[#F5F7FC] text-[#0071E3]"
                }`}
              >
                Technical Arsenal
              </span>
              <h2
                className={`mt-3 text-3xl font-semibold tracking-[-0.025em] sm:text-4xl ${
                  isDark ? "text-[#F8FAFC]" : "text-[#1D1D1F]"
                }`}
              >
                Tools &amp; Capabilities
              </h2>
              <p className={`mt-2 text-sm leading-relaxed ${isDark ? "text-[#BFDBFE]" : "text-[#6E6E73]"}`}>
                Select any tool tile or skill badge to inspect how it is applied in real VAPT engagements.
              </p>
            </RevealInOut>

            <div className="grid grid-cols-4 gap-3">
              {COLOURFUL_TOOLS.map((tool) => {
                const active = selectedSkill.name === tool.name;
                return (
                  <motion.button
                    key={tool.name}
                    type="button"
                    whileHover={{ y: -3, scale: 1.03 }}
                    whileTap={{ scale: 0.96 }}
                    transition={{ type: "spring", stiffness: 400, damping: 24 }}
                    onClick={() => setSelectedSkill(tool)}
                    className={`relative flex flex-col items-center gap-2 rounded-[20px] border p-3 text-center transition-colors ${
                      active
                        ? isDark
                          ? "border-[#38BDF8]/60 bg-[#1642AD]"
                          : "border-[#0071E3]/40 bg-[#0071E3]/[0.06]"
                        : isDark
                          ? "border-white/15 bg-[#123999] hover:border-white/30"
                          : "border-black/[0.08] bg-[#F5F7FC] hover:bg-white hover:shadow-xs"
                    }`}
                  >
                    <ToolSvgIcon toolKey={tool.name} className="h-9 w-9" />
                    <span className={`truncate w-full text-[11px] font-medium ${isDark ? "text-[#F8FAFC]" : "text-[#1D1D1F]"}`}>
                      {tool.name}
                    </span>
                  </motion.button>
                );
              })}
            </div>

            {/* Live Tool Inspector Card */}
            <div
              className={`rounded-[22px] border p-5 ${
                isDark ? "border-white/15 bg-[#081D5C]" : "border-black/[0.08] bg-[#F5F7FC]"
              }`}
            >
              <AnimatePresence mode="wait">
                <motion.div
                  key={selectedSkill.name}
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.18 }}
                  aria-live="polite"
                >
                  <p className={`text-xs font-semibold ${isDark ? "text-[#38BDF8]" : "text-[#0071E3]"}`}>
                    {selectedSkill.name}
                  </p>
                  <p className={`mt-1 text-sm leading-relaxed ${isDark ? "text-[#BFDBFE]" : "text-[#6E6E73]"}`}>
                    {selectedSkill.usage}
                  </p>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>

          {/* Right Column: Segmented Filter + Vertical Stack of Capability Groups */}
          <div className="space-y-6 lg:col-span-7">
            <div className="flex justify-start lg:justify-end">
              <SegmentedControl
                dark={isDark}
                options={FILTERS}
                value={filter}
                onChange={setFilter}
                ariaLabel="Filter technical skills"
              />
            </div>

            <motion.div layout className="space-y-4">
              <AnimatePresence mode="popLayout">
                {visibleGroups.map((group) => (
                  <motion.article
                    key={group.key}
                    layout
                    initial={{ opacity: 0, scale: 0.97, y: 10 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.97, y: -8 }}
                    transition={{ type: "spring", stiffness: 320, damping: 26 }}
                    className={`rounded-[24px] p-6 sm:p-7 ${
                      isDark ? "apple-bento-dark" : "apple-bento-light bg-[#F5F7FC]"
                    }`}
                  >
                    <h3 className={`mb-4 text-base font-semibold ${isDark ? "text-[#F8FAFC]" : "text-[#1D1D1F]"}`}>
                      {group.title}
                    </h3>
                    <div className="flex flex-wrap gap-2">
                      {group.items.map((item) => {
                        const active = selectedSkill.name === item.name;
                        return (
                          <motion.button
                            key={item.name}
                            type="button"
                            whileHover={{ scale: 1.04 }}
                            whileTap={{ scale: 0.96 }}
                            onClick={() => setSelectedSkill(item)}
                            className={`rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors ${
                              active
                                ? "bg-[#0071E3] text-white"
                                : isDark
                                  ? "bg-white/[0.08] text-[#BFDBFE] hover:bg-white/[0.15] hover:text-white"
                                  : "bg-white text-[#1D1D1F] hover:bg-[#E8E8ED]"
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
        </div>
      </div>
    </section>
  );
}
