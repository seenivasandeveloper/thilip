import ProfileCard from "../reactbits/ProfileCard";
import { HoverCard, RevealInOut } from "../ui/MotionPrimitives";
import { ApiKeySvg, PacketEyeSvg, VaptShieldSvg } from "../graphics/StudioGraphics";
import { useSectionDark } from "../../lib/ThemeContext";
import { CERTIFICATIONS, PROFILE, VAPT_STACK_CARDS } from "../../data/portfolioData";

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
  const isDark = useSectionDark("light");

  return (
    <section
      id="about"
      className={`py-24 transition-colors duration-300 sm:py-28 ${
        isDark ? "bg-[#0E328C] text-[#F8FAFC]" : "bg-[#F5F7FC] text-[#1D1D1F]"
      }`}
    >
      <div className="mx-auto w-full max-w-[1120px] px-6">
        <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12">
          {/* Sticky Scrollytelling Left Column */}
          <div className="space-y-6 lg:sticky lg:top-20 lg:col-span-5">
            <div>
              <span
                className={`inline-block rounded-full border px-3.5 py-1 text-xs font-medium ${
                  isDark
                    ? "border-white/15 bg-white/[0.06] text-[#38BDF8]"
                    : "border-black/[0.08] bg-white text-[#0071E3]"
                }`}
              >
                About &amp; Practice
              </span>

              <h2
                className={`mt-4 text-3xl font-semibold leading-tight tracking-[-0.025em] sm:text-4xl ${
                  isDark ? "text-[#F8FAFC]" : "text-[#1D1D1F]"
                }`}
              >
                Security engineering built around clarity and developer remediation.
              </h2>

              <p className={`mt-3 text-sm leading-relaxed sm:text-base ${isDark ? "text-[#BFDBFE]" : "text-[#6E6E73]"}`}>
                I uncover exploitable flaws before attackers strike—translating manual testing into
                reproducible proof-of-concepts and verifiable fixes.
              </p>
            </div>

            <ProfileCard
              dark={isDark}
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

          {/* Scrolling Right Column: Core Pillars + VAPT Methodology Strip */}
          <div className="space-y-5 lg:col-span-7">
            <div className="space-y-4">
              {PILLARS.map((item, idx) => {
                const Icon = item.icon;
                return (
                  <HoverCard
                    key={item.title}
                    delay={idx * 0.06}
                    className={`flex items-start gap-4 rounded-[24px] p-6 ${
                      isDark ? "apple-bento-dark text-[#F8FAFC]" : "apple-bento-light text-[#1D1D1F]"
                    }`}
                  >
                    <Icon className="h-10 w-10 shrink-0" />
                    <div>
                      <h3 className={`text-base font-semibold ${isDark ? "text-[#F8FAFC]" : "text-[#1D1D1F]"}`}>
                        {item.title}
                      </h3>
                      <p className={`mt-1.5 text-sm leading-relaxed ${isDark ? "text-[#BFDBFE]" : "text-[#6E6E73]"}`}>
                        {item.desc}
                      </p>
                    </div>
                  </HoverCard>
                );
              })}
            </div>

            {/* 4-Step VAPT Methodology Bento Strip */}
            <RevealInOut delay={0.12}>
              <h3
                className={`mb-3 text-xs font-semibold tracking-wider uppercase ${
                  isDark ? "text-[#93C5FD]" : "text-[#6E6E73]"
                }`}
              >
                End-to-End Assessment Workflow
              </h3>
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                {VAPT_STACK_CARDS.map((card) => (
                  <div
                    key={card.step}
                    className={`rounded-[22px] p-5 ${
                      isDark ? "apple-bento-dark" : "apple-bento-light"
                    }`}
                  >
                    <span className={`font-mono text-[11px] font-semibold ${isDark ? "text-[#38BDF8]" : "text-[#0071E3]"}`}>
                      {card.step}
                    </span>
                    <h4 className={`mt-1.5 text-sm font-semibold ${isDark ? "text-white" : "text-[#1D1D1F]"}`}>
                      {card.title}
                    </h4>
                    <p className={`mt-1.5 text-xs leading-relaxed ${isDark ? "text-[#BFDBFE]" : "text-[#6E6E73]"}`}>
                      {card.summary}
                    </p>
                  </div>
                ))}
              </div>
            </RevealInOut>
          </div>
        </div>
      </div>
    </section>
  );
}
