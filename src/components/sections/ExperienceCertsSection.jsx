import { useState } from "react";
import * as Dialog from "@radix-ui/react-dialog";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronRight, X } from "lucide-react";
import NumberTicker from "../magicui/NumberTicker";
import SegmentedControl from "../originui/SegmentedControl";
import { CertSealSvg } from "../graphics/StudioGraphics";
import { HoverCard, RevealInOut } from "../ui/MotionPrimitives";
import { useSectionDark } from "../../lib/ThemeContext";
import { CERTIFICATIONS, EDUCATION, INTERNSHIPS } from "../../data/portfolioData";

const CREDENTIAL_TABS = [
  { key: "all", label: "All" },
  { key: "internships", label: `Internships (${INTERNSHIPS.length})` },
  { key: "certs", label: `Certifications (${CERTIFICATIONS.length})` },
  { key: "education", label: `Education (${EDUCATION.length})` }
];

export default function ExperienceCertsSection() {
  const isDark = useSectionDark("dark");
  const [tab, setTab] = useState("all");
  const [activeCert, setActiveCert] = useState(null);

  const showInternships = tab === "all" || tab === "internships";
  const showCerts = tab === "all" || tab === "certs";
  const showEducation = tab === "all" || tab === "education";

  return (
    <section
      id="experience"
      className={`py-24 transition-colors duration-300 sm:py-28 ${
        isDark ? "bg-[#0A2472] text-[#F8FAFC]" : "bg-[#F5F7FC] text-[#1D1D1F]"
      }`}
    >
      <div className="mx-auto w-full max-w-[1120px] px-6">
        <RevealInOut className="mb-12 flex flex-wrap items-end justify-between gap-6">
          <div className="text-left">
            <span
              className={`inline-block rounded-full border px-3.5 py-1 text-xs font-medium ${
                isDark
                  ? "border-white/15 bg-[#123999] text-[#38BDF8]"
                  : "border-black/[0.08] bg-white text-[#0071E3]"
              }`}
            >
              Experience &amp; Credentials
            </span>
            <h2
              className={`mt-4 text-3xl font-semibold tracking-[-0.025em] sm:text-4xl ${
                isDark ? "text-[#F8FAFC]" : "text-[#1D1D1F]"
              }`}
            >
              Internships, Certifications &amp; Education
            </h2>
          </div>

          <SegmentedControl
            dark={isDark}
            options={CREDENTIAL_TABS}
            value={tab}
            onChange={setTab}
            ariaLabel="Filter experience and credentials"
          />
        </RevealInOut>

        <AnimatePresence mode="wait">
          <motion.div
            key={tab}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.22 }}
            className="space-y-8"
          >
            {showInternships && (
              <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                {INTERNSHIPS.map((exp, idx) => (
                  <HoverCard
                    key={exp.company}
                    delay={idx * 0.06}
                    className={`flex flex-col justify-between rounded-[28px] p-8 ${
                      isDark ? "apple-bento-dark" : "apple-bento-light"
                    }`}
                  >
                    <div>
                      <span
                        className={`inline-block rounded-full px-3 py-1 text-xs font-medium ${
                          idx === 0
                            ? isDark
                              ? "bg-[#38BDF8]/15 text-[#38BDF8]"
                              : "bg-[#0071E3]/10 text-[#0071E3]"
                            : isDark
                              ? "bg-[#FF9F0A]/15 text-[#FF9F0A]"
                              : "bg-[#FFF0EB] text-[#C94A1E]"
                        }`}
                      >
                        {exp.domain}
                      </span>
                      <h3
                        className={`mt-4 text-2xl font-semibold tracking-tight ${
                          isDark ? "text-[#F8FAFC]" : "text-[#1D1D1F]"
                        }`}
                      >
                        {exp.company}
                      </h3>
                      <p className={`mt-0.5 text-sm font-medium ${isDark ? "text-[#38BDF8]" : "text-[#0071E3]"}`}>
                        {exp.role}
                      </p>
                      <p className={`mt-1 font-mono text-xs ${isDark ? "text-[#93C5FD]" : "text-[#6E6E73]"}`}>
                        {exp.period} · {exp.location}
                      </p>

                      <ul
                        className={`mt-5 list-disc space-y-2 pl-4 text-sm leading-relaxed ${
                          isDark ? "text-[#BFDBFE]" : "text-[#6E6E73]"
                        }`}
                      >
                        {exp.bullets.map((b) => (
                          <li key={b}>{b}</li>
                        ))}
                      </ul>
                    </div>

                    <div className="mt-6 flex flex-wrap gap-2 pt-2">
                      {exp.tags.map((tag) => (
                        <span
                          key={tag}
                          className={`rounded-full px-3 py-1 text-xs font-medium ${
                            isDark ? "bg-white/[0.08] text-[#BFDBFE]" : "bg-[#F5F7FC] text-[#1D1D1F]"
                          }`}
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </HoverCard>
                ))}
              </div>
            )}

            {showCerts && (
              <div id="certifications" className="grid grid-cols-1 gap-6 md:grid-cols-3">
                {CERTIFICATIONS.map((cert, idx) => (
                  <HoverCard
                    key={cert.name}
                    delay={idx * 0.06}
                    className={`flex flex-col justify-between rounded-[26px] p-7 ${
                      isDark ? "apple-bento-dark" : "apple-bento-light"
                    }`}
                  >
                    <div>
                      <div className="flex items-center justify-between">
                        <CertSealSvg issuer={cert.issuer} className="h-11 w-11" />
                        <span
                          className={`rounded-full px-3 py-1 text-xs font-medium ${
                            isDark ? "bg-white/[0.08] text-[#BFDBFE]" : "bg-[#F5F7FC] text-[#6E6E73]"
                          }`}
                        >
                          {cert.issuer}
                        </span>
                      </div>
                      <h4
                        className={`mt-5 text-base font-semibold leading-snug ${
                          isDark ? "text-[#F8FAFC]" : "text-[#1D1D1F]"
                        }`}
                      >
                        {cert.name}
                      </h4>
                    </div>

                    <motion.button
                      type="button"
                      whileHover={{ x: 2 }}
                      whileTap={{ scale: 0.97 }}
                      onClick={() => setActiveCert(cert)}
                      className={`mt-6 inline-flex w-fit items-center gap-0.5 text-xs font-medium hover:underline ${
                        isDark ? "text-[#38BDF8]" : "text-[#0071E3]"
                      }`}
                    >
                      <span>Inspect topics</span>
                      <ChevronRight className="h-3.5 w-3.5" />
                    </motion.button>
                  </HoverCard>
                ))}
              </div>
            )}

            {showEducation && (
              <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                {EDUCATION.map((edu, idx) => (
                  <HoverCard
                    key={edu.degree}
                    delay={idx * 0.06}
                    className={`flex flex-col justify-between gap-4 rounded-[26px] p-7 sm:flex-row sm:items-center ${
                      isDark ? "apple-bento-dark" : "apple-bento-light"
                    }`}
                  >
                    <div>
                      <p className={`font-mono text-xs font-medium ${isDark ? "text-[#38BDF8]" : "text-[#0071E3]"}`}>
                        {edu.period}
                      </p>
                      <h4 className={`mt-1 text-base font-semibold ${isDark ? "text-[#F8FAFC]" : "text-[#1D1D1F]"}`}>
                        {edu.degree}
                      </h4>
                      <p className={`mt-1 text-xs ${isDark ? "text-[#BFDBFE]" : "text-[#6E6E73]"}`}>{edu.school}</p>
                    </div>
                    <div
                      className={`shrink-0 rounded-2xl px-5 py-3 text-center ${
                        isDark ? "bg-white/[0.08]" : "bg-[#F5F7FC]"
                      }`}
                    >
                      {idx === 0 ? (
                        <>
                          <p className="text-3xl font-semibold tracking-tight text-[#38BDF8]">
                            <NumberTicker value={8.0} decimals={1} />
                          </p>
                          <p className={`text-[11px] font-medium ${isDark ? "text-[#BFDBFE]" : "text-[#6E6E73]"}`}>
                            CGPA / 10
                          </p>
                        </>
                      ) : (
                        <>
                          <p className="text-2xl font-semibold tracking-tight text-[#30D158]">
                            <NumberTicker value={80} suffix="%" />
                          </p>
                          <p className={`text-[11px] font-medium ${isDark ? "text-[#BFDBFE]" : "text-[#6E6E73]"}`}>
                            XII &amp; X
                          </p>
                        </>
                      )}
                    </div>
                  </HoverCard>
                ))}
              </div>
            )}
          </motion.div>
        </AnimatePresence>
      </div>

      <Dialog.Root open={Boolean(activeCert)} onOpenChange={(o) => !o && setActiveCert(null)}>
        <Dialog.Portal>
          <Dialog.Overlay className="no-print fixed inset-0 z-50 bg-black/50 backdrop-blur-sm" />
          <Dialog.Content
            className={`no-print fixed top-1/2 left-1/2 z-50 w-[min(460px,calc(100vw-2rem))] -translate-x-1/2 -translate-y-1/2 rounded-[28px] border p-7 shadow-2xl ${
              isDark
                ? "border-white/18 bg-[#123999] text-[#F8FAFC]"
                : "border-black/10 bg-white text-[#1D1D1F]"
            }`}
          >
            {activeCert && (
              <motion.div
                initial={{ opacity: 0, scale: 0.96, y: 8 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                transition={{ duration: 0.22 }}
              >
                <div className="flex items-start justify-between gap-3 pb-3">
                  <div>
                    <span
                      className={`rounded-full px-3 py-0.5 text-xs font-medium ${
                        isDark ? "bg-white/10 text-[#38BDF8]" : "bg-[#F5F7FC] text-[#0071E3]"
                      }`}
                    >
                      {activeCert.issuer}
                    </span>
                    <Dialog.Title className="mt-2.5 text-lg font-semibold">
                      {activeCert.name}
                    </Dialog.Title>
                  </div>
                  <Dialog.Close asChild>
                    <button
                      type="button"
                      aria-label="Close certification details"
                      className={`rounded-full p-2 ${
                        isDark
                          ? "bg-white/10 text-[#BFDBFE] hover:bg-white/20"
                          : "bg-[#F5F7FC] text-[#6E6E73] hover:bg-[#E8E8ED]"
                      }`}
                    >
                      <X className="h-4 w-4" />
                    </button>
                  </Dialog.Close>
                </div>
                <Dialog.Description className={`text-xs ${isDark ? "text-[#BFDBFE]" : "text-[#6E6E73]"}`}>
                  Core security competencies verified under this credential:
                </Dialog.Description>
                <ul className="mt-3 list-disc space-y-1.5 pl-5 text-sm">
                  {activeCert.topics.map((t) => (
                    <li key={t}>{t}</li>
                  ))}
                </ul>
              </motion.div>
            )}
          </Dialog.Content>
        </Dialog.Portal>
      </Dialog.Root>
    </section>
  );
}
