import * as Dialog from "@radix-ui/react-dialog";
import { Printer, X } from "lucide-react";
import {
  CERTIFICATIONS,
  CORE_STRENGTHS,
  EDUCATION,
  INTERNSHIPS,
  PROFILE,
  PROJECTS,
  SKILL_GROUPS
} from "../../data/portfolioData";

export default function AtsResumeModal({ open, onClose }) {
  return (
    <Dialog.Root open={open} onOpenChange={(o) => !o && onClose()}>
      <Dialog.Portal>
        <Dialog.Overlay className="no-print fixed inset-0 z-50 bg-black/35 backdrop-blur-sm" />
        <Dialog.Content className="print-only-sheet fixed top-1/2 left-1/2 z-50 max-h-[88vh] w-[min(880px,calc(100vw-2rem))] -translate-x-1/2 -translate-y-1/2 overflow-y-auto rounded-3xl border border-black/10 bg-[#f5f5f7] p-6 text-[#1d1d1f] shadow-2xl">
          <div className="no-print flex flex-wrap items-center justify-between gap-4 border-b border-black/[0.08] pb-4">
            <div>
              <span className="rounded-full bg-[#e8f0fe] px-2.5 py-0.5 text-xs font-medium text-[#0b57d0]">
                ATS-Friendly Format
              </span>
              <Dialog.Title className="mt-1.5 text-lg font-semibold">
                {PROFILE.displayName} — Resume Preview
              </Dialog.Title>
              <Dialog.Description className="text-xs text-[#5f6368]">
                Print or Save as PDF for an ATS-compatible single-column layout.
              </Dialog.Description>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => window.print()}
                className="inline-flex items-center gap-1.5 rounded-full bg-[#0071e3] px-4 py-2 text-xs font-medium text-white hover:bg-[#0077ed]"
              >
                <Printer className="h-4 w-4" />
                Print / Save PDF
              </button>
              <Dialog.Close asChild>
                <button
                  type="button"
                  aria-label="Close ATS resume preview"
                  className="rounded-full bg-white p-2 text-[#5f6368] hover:bg-[#e8eaed]"
                >
                  <X className="h-4 w-4" />
                </button>
              </Dialog.Close>
            </div>
          </div>

          <article className="mt-5 rounded-2xl border border-black/[0.06] bg-white p-8 text-sm leading-relaxed text-gray-900 print:mt-0 print:border-0 print:p-0">
            <header className="border-b-2 border-gray-900 pb-3">
              <h1 className="text-2xl font-bold tracking-wide text-gray-950">{PROFILE.name}</h1>
              <p className="mt-1 text-xs text-gray-700">
                {PROFILE.location} | {PROFILE.phone} | {PROFILE.email} | linkedin.com/in/thiliphaaran | github.com/thiliphaaran
              </p>
            </header>

            <section className="mt-4">
              <h2 className="border-b border-gray-300 pb-1 text-xs font-bold tracking-wider text-gray-900">
                PROFESSIONAL SUMMARY
              </h2>
              <p className="mt-1.5 text-xs leading-relaxed text-gray-800">
                Cybersecurity &amp; Application Security Engineer ({PROFILE.degreeLine}) specializing in Vulnerability
                Assessment &amp; Penetration Testing (VAPT), OWASP Top 10 remediation, REST API Security, and SHA-256
                Blockchain Integrity systems.
              </p>
            </section>

            <section className="mt-4">
              <h2 className="border-b border-gray-300 pb-1 text-xs font-bold tracking-wider text-gray-900">
                TECHNICAL SKILLS
              </h2>
              <div className="mt-1.5 space-y-1 text-xs text-gray-800">
                {SKILL_GROUPS.map((group) => (
                  <p key={group.key}>
                    <strong>{group.title}:</strong> {group.items.map((i) => i.name).join(", ")}
                  </p>
                ))}
                <p>
                  <strong>Core Strengths:</strong> {CORE_STRENGTHS.map((s) => s.name).join(", ")}
                </p>
              </div>
            </section>

            <section className="mt-4">
              <h2 className="border-b border-gray-300 pb-1 text-xs font-bold tracking-wider text-gray-900">
                INTERNSHIP EXPERIENCE
              </h2>
              <div className="mt-2 space-y-3 text-xs text-gray-800">
                {INTERNSHIPS.map((exp) => (
                  <div key={exp.company}>
                    <div className="flex flex-wrap justify-between gap-2 font-semibold text-gray-950">
                      <span>
                        {exp.role} — {exp.company}
                      </span>
                      <span className="font-normal text-gray-600">
                        {exp.period} | {exp.location}
                      </span>
                    </div>
                    <ul className="mt-1 list-disc space-y-0.5 pl-5">
                      {exp.bullets.map((bullet) => (
                        <li key={bullet}>{bullet}</li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </section>

            <section className="mt-4">
              <h2 className="border-b border-gray-300 pb-1 text-xs font-bold tracking-wider text-gray-900">
                FEATURED SECURITY PROJECTS
              </h2>
              <div className="mt-2 space-y-2.5 text-xs text-gray-800">
                {PROJECTS.map((proj) => (
                  <div key={proj.id}>
                    <div className="flex flex-wrap justify-between gap-2 font-semibold text-gray-950">
                      <span>{proj.title}</span>
                      <span className="font-normal text-gray-600">{proj.tags.join(", ")}</span>
                    </div>
                    <ul className="mt-1 list-disc space-y-0.5 pl-5">
                      <li>{proj.summary}</li>
                      {proj.highlights.map((h) => (
                        <li key={h}>{h}</li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </section>

            <section className="mt-4">
              <h2 className="border-b border-gray-300 pb-1 text-xs font-bold tracking-wider text-gray-900">
                EDUCATION
              </h2>
              <div className="mt-1.5 space-y-1 text-xs text-gray-800">
                {EDUCATION.map((edu) => (
                  <div key={edu.degree} className="flex flex-wrap justify-between gap-2">
                    <span>
                      <strong>{edu.degree}</strong> — {edu.school}
                    </span>
                    <span className="text-gray-600">
                      {edu.period} | {edu.score}
                    </span>
                  </div>
                ))}
              </div>
            </section>

            <section className="mt-4">
              <h2 className="border-b border-gray-300 pb-1 text-xs font-bold tracking-wider text-gray-900">
                CERTIFICATIONS
              </h2>
              <ul className="mt-1.5 list-disc space-y-0.5 pl-5 text-xs text-gray-800">
                {CERTIFICATIONS.map((cert) => (
                  <li key={cert.name}>
                    {cert.name} — {cert.issuer}
                  </li>
                ))}
              </ul>
            </section>
          </article>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
