import { useState } from "react";
import * as Dialog from "@radix-ui/react-dialog";
import { motion } from "framer-motion";
import { ChevronRight, X } from "lucide-react";
import NumberTicker from "../magicui/NumberTicker";
import { CertSealSvg } from "../graphics/StudioGraphics";
import { HoverCard, RevealInOut } from "../ui/MotionPrimitives";
import { CERTIFICATIONS, EDUCATION, INTERNSHIPS } from "../../data/portfolioData";

export default function ExperienceCertsSection() {
  const [activeCert, setActiveCert] = useState(null);

  return (
    <section id="experience" className="bg-[#F6F8FC] py-24 sm:py-28">
      <div className="mx-auto w-full max-w-[1040px] px-6">
        <RevealInOut className="mx-auto mb-14 max-w-2xl text-center">
          <span className="inline-block rounded-full bg-[#D3E3FD] px-3.5 py-1 text-xs font-semibold text-[#0B57D0]">
            Experience &amp; Credentials
          </span>
          <h2 className="mt-4 text-3xl font-semibold tracking-[-0.025em] text-[#1D1D1F] sm:text-4xl">
            Internships, Certifications &amp; Education
          </h2>
        </RevealInOut>

        {/* Internship Cards */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {INTERNSHIPS.map((exp, idx) => (
            <HoverCard
              key={exp.company}
              delay={idx * 0.08}
              className="flex flex-col justify-between rounded-[32px] bg-white p-8 shadow-[0_4px_20px_-6px_rgba(11,87,208,0.06)]"
            >
              <div>
                <span
                  className={`inline-block rounded-full px-3 py-1 text-xs font-semibold ${
                    idx === 0 ? "bg-[#D3E3FD] text-[#0B57D0]" : "bg-[#FFF0EB] text-[#FF6D3F]"
                  }`}
                >
                  {exp.domain}
                </span>
                <h3 className="mt-4 text-2xl font-semibold tracking-tight text-[#1D1D1F]">
                  {exp.company}
                </h3>
                <p className="mt-0.5 text-sm font-medium text-[#0B57D0]">{exp.role}</p>
                <p className="mt-1 font-mono text-xs text-[#5F6368]">
                  {exp.period} · {exp.location}
                </p>

                <ul className="mt-5 list-disc space-y-2 pl-4 text-sm leading-relaxed text-[#5F6368]">
                  {exp.bullets.map((b) => (
                    <li key={b}>{b}</li>
                  ))}
                </ul>
              </div>

              <div className="mt-6 flex flex-wrap gap-2 pt-2">
                {exp.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full bg-[#F6F8FC] px-3 py-1 text-xs font-medium text-[#1D1D1F]"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </HoverCard>
          ))}
        </div>

        {/* Verified Certifications */}
        <div id="certifications" className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
          {CERTIFICATIONS.map((cert, idx) => (
            <HoverCard
              key={cert.name}
              delay={idx * 0.07}
              className="flex flex-col justify-between rounded-[28px] bg-white p-7 shadow-[0_4px_20px_-6px_rgba(11,87,208,0.06)]"
            >
              <div>
                <div className="flex items-center justify-between">
                  <CertSealSvg issuer={cert.issuer} className="h-11 w-11" />
                  <span className="rounded-full bg-[#FFF0EB] px-3 py-1 text-xs font-semibold text-[#FF6D3F]">
                    {cert.issuer}
                  </span>
                </div>
                <h4 className="mt-5 text-base font-semibold leading-snug text-[#1D1D1F]">
                  {cert.name}
                </h4>
              </div>

              <motion.button
                type="button"
                whileHover={{ x: 3 }}
                whileTap={{ scale: 0.96 }}
                onClick={() => setActiveCert(cert)}
                className="mt-6 inline-flex w-fit items-center gap-0.5 text-xs font-semibold text-[#0B57D0] hover:underline"
              >
                <span>Inspect topics</span>
                <ChevronRight className="h-3.5 w-3.5" />
              </motion.button>
            </HoverCard>
          ))}
        </div>

        {/* Academic Background */}
        <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2">
          {EDUCATION.map((edu, idx) => (
            <HoverCard
              key={edu.degree}
              delay={idx * 0.08}
              className="flex flex-col justify-between gap-4 rounded-[28px] bg-white p-7 sm:flex-row sm:items-center"
            >
              <div>
                <p className="font-mono text-xs font-medium text-[#0B57D0]">{edu.period}</p>
                <h4 className="mt-1 text-base font-semibold text-[#1D1D1F]">{edu.degree}</h4>
                <p className="mt-1 text-xs text-[#5F6368]">{edu.school}</p>
              </div>
              <div
                className={`shrink-0 rounded-2xl px-5 py-3 text-center ${
                  idx === 0 ? "bg-[#D3E3FD]/70" : "bg-[#FFF0EB]"
                }`}
              >
                {idx === 0 ? (
                  <>
                    <p className="text-3xl font-semibold tracking-tight text-[#0B57D0]">
                      <NumberTicker value={8.0} decimals={1} />
                    </p>
                    <p className="text-[11px] font-medium text-[#5F6368]">CGPA / 10</p>
                  </>
                ) : (
                  <>
                    <p className="text-2xl font-semibold tracking-tight text-[#FF6D3F]">
                      <NumberTicker value={80} suffix="%" />
                    </p>
                    <p className="text-[11px] font-medium text-[#5F6368]">XII &amp; X</p>
                  </>
                )}
              </div>
            </HoverCard>
          ))}
        </div>
      </div>

      <Dialog.Root open={Boolean(activeCert)} onOpenChange={(o) => !o && setActiveCert(null)}>
        <Dialog.Portal>
          <Dialog.Overlay className="no-print fixed inset-0 z-50 bg-black/35 backdrop-blur-sm" />
          <Dialog.Content className="no-print fixed top-1/2 left-1/2 z-50 w-[min(460px,calc(100vw-2rem))] -translate-x-1/2 -translate-y-1/2 rounded-[28px] bg-white p-7 text-[#1D1D1F] shadow-2xl">
            {activeCert && (
              <motion.div
                initial={{ opacity: 0, scale: 0.96, y: 8 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                transition={{ duration: 0.22 }}
              >
                <div className="flex items-start justify-between gap-3 pb-3">
                  <div>
                    <span className="rounded-full bg-[#FFF0EB] px-3 py-0.5 text-xs font-semibold text-[#FF6D3F]">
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
                      className="rounded-full bg-[#F6F8FC] p-2 text-[#5F6368] hover:bg-[#D3E3FD]"
                    >
                      <X className="h-4 w-4" />
                    </button>
                  </Dialog.Close>
                </div>
                <Dialog.Description className="text-xs text-[#5F6368]">
                  Core security competencies verified under this credential:
                </Dialog.Description>
                <ul className="mt-3 list-disc space-y-1.5 pl-5 text-sm text-[#1D1D1F]">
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
