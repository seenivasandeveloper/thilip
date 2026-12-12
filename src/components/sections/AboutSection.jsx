import ProfileCard from "../reactbits/ProfileCard";
import { HoverCard, RevealInOut } from "../ui/MotionPrimitives";
import { ApiKeySvg, PacketEyeSvg, VaptShieldSvg } from "../graphics/StudioGraphics";
import { CERTIFICATIONS, PROFILE } from "../../data/portfolioData";

const PILLARS = [
  {
    icon: VaptShieldSvg,
    title: "Web Application VAPT",
    desc: "Black-box and grey-box penetration testing for OWASP Top 10 flaws (SQLi, XSS, Broken Access Control) with CVSS v3.1 reporting."
  },
  {
    icon: ApiKeySvg,
    title: "REST API & Auth Auditing",
    desc: "Automated fuzzing and manual endpoint testing in Postman and Burp Intruder targeting BOLA/IDOR, JWT flaws, and rate limiting."
  },
  {
    icon: PacketEyeSvg,
    title: "Network & Cryptographic Integrity",
    desc: "Dissecting live PCAP streams in Wireshark alongside building SHA-256 + Blockchain tamper-evident verification workflows."
  }
];

export default function AboutSection() {
  return (
    <section id="about" className="bg-[#F6F8FC] py-24 sm:py-28">
      <RevealInOut className="mx-auto w-full max-w-[1040px] px-6">
        <div className="grid grid-cols-1 items-center gap-14 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <ProfileCard
              avatarSrc={PROFILE.avatarImage}
              name={PROFILE.displayName}
              title={PROFILE.role}
              location={PROFILE.location}
              status="Open to AppSec"
              backDetails={{
                education: "B.E. CSE (Cyber Security) — CGPA: 8.0 / 10",
                internships: "CodeSpade (VAPT) · Novitech (Security Analysis)",
                certs: CERTIFICATIONS.map((c) => c.name)
              }}
            />
          </div>

          <div className="lg:col-span-7">
            <span className="inline-block rounded-full bg-[#D3E3FD] px-3.5 py-1 text-xs font-semibold text-[#0B57D0]">
              About &amp; Practice
            </span>

            <h2 className="mt-4 text-3xl font-semibold leading-tight tracking-[-0.025em] text-[#111827] sm:text-4xl">
              Security engineering built around clarity and developer remediation.
            </h2>

            <p className="mt-4 text-base leading-relaxed text-[#4B5563]">
              I uncover exploitable flaws before attackers strike—translating manual testing into
              reproducible proof-of-concepts and verifiable fixes.
            </p>

            <div className="mt-8 space-y-4">
              {PILLARS.map((item, idx) => {
                const Icon = item.icon;
                return (
                  <HoverCard
                    key={item.title}
                    delay={idx * 0.08}
                    className="flex items-start gap-4 rounded-[24px] bg-white p-5 shadow-[0_4px_16px_-6px_rgba(11,87,208,0.08)]"
                  >
                    <Icon className="h-10 w-10 shrink-0" />
                    <div>
                      <h3 className="text-base font-semibold text-[#111827]">{item.title}</h3>
                      <p className="mt-1 text-sm leading-relaxed text-[#4B5563]">{item.desc}</p>
                    </div>
                  </HoverCard>
                );
              })}
            </div>
          </div>
        </div>
      </RevealInOut>
    </section>
  );
}
