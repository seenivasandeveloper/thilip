import { useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  Activity,
  ChevronDown,
  ChevronRight,
  Download,
  FileCheck2,
  KeyRound,
  Link2,
  Mail,
  MessageSquarePlus,
  ShieldAlert,
  Terminal
} from "lucide-react";
import { IconBrandGithub, IconBrandLinkedin } from "@tabler/icons-react";
import { toast } from "sonner";
import TechText from "../reactbits/TechText";
import RotatingText from "../reactbits/RotatingText";
import ShimmerButton from "../magicui/ShimmerButton";
import NumberTicker from "../magicui/NumberTicker";
import CopyButton from "../originui/CopyButton";
import { useSectionDark } from "../../lib/ThemeContext";
import { INQUIRY_CATEGORIES, PROFILE, ROTATING_ROLES } from "../../data/portfolioData";

const SECURITY_CHIPS = [
  {
    icon: ShieldAlert,
    label: "OWASP Top 10",
    cmd: "burpsuite --audit owasp-top10 --target app.scope",
    detail: "Black/grey-box VAPT for SQLi, XSS & Broken Auth via Burp Suite & OWASP ZAP"
  },
  {
    icon: KeyRound,
    label: "API Auth",
    cmd: "postman-fuzz --check bola,idor,jwt-alg-none",
    detail: "REST API auditing for BOLA/IDOR, JWT flaws & fuzzing via Postman & Burp Intruder"
  },
  {
    icon: Activity,
    label: "Wireshark",
    cmd: "tshark -r capture.pcap -Y 'tcp.flags.syn==1 || dns'",
    detail: "PCAP stream dissection & Nmap NSE enumeration across TCP, UDP, ARP & DNS"
  },
  {
    icon: Link2,
    label: "SHA-256",
    cmd: "shasum -a 256 payload-config.txt --anchor ledger",
    detail: "Tamper-evident file integrity hashing anchored to immutable ledger blocks"
  },
  {
    icon: FileCheck2,
    label: "CVSS v3.1",
    cmd: "cvss-score --vector AV:N/AC:L/PR:N/UI:N --verify-patch",
    detail: "Actionable PoC reporting, severity scoring & developer patch verification"
  }
];

export default function HeroSection({ onOpenResume }) {
  const isDark = useSectionDark("dark");
  const enquiryDialogRef = useRef(null);
  const [activeChip, setActiveChip] = useState(SECURITY_CHIPS[0]);
  const [hudTilt, setHudTilt] = useState({ yaw: 0, pitch: 0 });
  const [inqCategory, setInqCategory] = useState(INQUIRY_CATEGORIES[0]);
  const [inqName, setInqName] = useState("");
  const [inqEmail, setInqEmail] = useState("");
  const [inqMsg, setInqMsg] = useState("");
  const prefersReduced = useReducedMotion();

  function handleHudMove(e) {
    if (prefersReduced) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    setHudTilt({ yaw: Math.round(nx * 24), pitch: Math.round(-ny * 24) });
  }

  function submitEnquiry(e) {
    e.preventDefault();
    if (!inqName.trim() || !inqEmail.trim() || !inqMsg.trim()) {
      toast.error("Please fill in your name, email, and message.");
      return;
    }
    const subject = encodeURIComponent(`[${inqCategory}] Portfolio enquiry from ${inqName.trim()}`);
    const body = encodeURIComponent(
      `Category: ${inqCategory}\nFrom: ${inqName.trim()} (${inqEmail.trim()})\n\n${inqMsg.trim()}`
    );
    enquiryDialogRef.current?.close();
    toast.success("Opening your default email client with the enquiry pre-filled.");
    window.location.href = `mailto:${PROFILE.email}?subject=${subject}&body=${body}`;
  }

  return (
    <section
      id="hero"
      className={`relative flex min-h-[calc(100vh-3rem)] flex-col justify-center overflow-hidden pt-14 pb-16 transition-colors duration-300 sm:pt-16 sm:pb-20 ${
        isDark ? "bg-[#0A2472] text-[#F8FAFC]" : "bg-white text-[#1D1D1F]"
      }`}
    >
      {/* Subtle Apple Keynote Radial Spotlight */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 left-1/3 h-[440px] w-[760px] -translate-x-1/2 rounded-full blur-[120px]"
        style={{
          background: isDark
            ? "radial-gradient(ellipse at center, rgba(56, 189, 248, 0.22) 0%, rgba(37, 99, 235, 0.14) 55%, transparent 78%)"
            : "radial-gradient(ellipse at center, rgba(0, 113, 227, 0.08) 0%, transparent 72%)"
        }}
      />

      <div className="relative z-10 mx-auto w-full max-w-[1120px] px-6">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
          {/* Left Column: Editorial Headline, Bio, CTAs & Social Dock */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-col items-start text-left lg:col-span-7"
          >
            <div
              className={`inline-flex items-center gap-2 rounded-full border px-3.5 py-1 text-[11px] font-medium tracking-wide ${
                isDark
                  ? "border-white/18 bg-[#123999] text-[#BFDBFE]"
                  : "border-black/10 bg-[#F5F7FC] text-[#6E6E73]"
              }`}
            >
              <span className="h-2 w-2 rounded-full bg-[#30D158]" aria-hidden="true" />
              <span>OPEN TO VAPT &amp; APPSEC ROLES · {PROFILE.shortLocation}</span>
            </div>

            <div className="mt-5">
              <TechText
                text={PROFILE.name}
                dark={isDark}
                className="justify-start text-4xl leading-[1.03] sm:text-5xl xl:text-[4rem]"
              />
            </div>

            <div className="mt-4 flex flex-wrap items-center gap-2 text-sm font-medium sm:text-base">
              <span className={isDark ? "text-[#BFDBFE]" : "text-[#6E6E73]"}>Specializing in</span>
              <span
                className={`rounded-full border px-3.5 py-1 text-xs font-semibold sm:text-sm ${
                  isDark
                    ? "border-[#38BDF8]/35 bg-[#123999] text-[#38BDF8]"
                    : "border-[#0071E3]/20 bg-[#0071E3]/10 text-[#0071E3]"
                }`}
              >
                <RotatingText texts={ROTATING_ROLES} />
              </span>
            </div>

            <h2
              className={`mt-5 max-w-xl text-2xl font-semibold tracking-[-0.025em] sm:text-3xl sm:leading-tight ${
                isDark ? "text-[#F8FAFC]" : "text-[#1D1D1F]"
              }`}
            >
              Securing modern applications{" "}
              <span
                className={
                  isDark
                    ? "bg-gradient-to-r from-[#38BDF8] via-[#93C5FD] to-[#FF9F0A] bg-clip-text text-transparent"
                    : "bg-gradient-to-r from-[#0071E3] to-[#5E5CE6] bg-clip-text text-transparent"
                }
              >
                before attackers strike.
              </span>
            </h2>

            <p
              className={`mt-4 max-w-[54ch] text-sm leading-relaxed sm:text-base ${
                isDark ? "text-[#BFDBFE]" : "text-[#6E6E73]"
              }`}
            >
              Cybersecurity &amp; Application Security Engineer (
              <strong className={isDark ? "font-semibold text-white" : "font-semibold text-[#1D1D1F]"}>
                B.E. CSE Cyber Security, 2022–2026
              </strong>
              ) focused on{" "}
              <strong className={isDark ? "font-semibold text-white" : "font-semibold text-[#1D1D1F]"}>
                VAPT
              </strong>
              ,{" "}
              <strong className={isDark ? "font-semibold text-white" : "font-semibold text-[#1D1D1F]"}>
                OWASP Top 10
              </strong>{" "}
              remediation,{" "}
              <strong className={isDark ? "font-semibold text-white" : "font-semibold text-[#1D1D1F]"}>
                REST API Security
              </strong>
              , and{" "}
              <strong className={isDark ? "font-semibold text-white" : "font-semibold text-[#1D1D1F]"}>
                SHA-256 Blockchain Integrity
              </strong>
              .
            </p>

            {/* Apple HIG Pill Actions */}
            <div className="mt-7 flex flex-wrap items-center gap-3.5">
              <ShimmerButton
                type="button"
                onClick={onOpenResume}
                className="rounded-full bg-[#0071E3] px-7 py-3 text-sm font-medium text-white transition hover:bg-[#0077ED]"
              >
                <Download className="h-4 w-4" />
                Download CV
              </ShimmerButton>

              <button
                type="button"
                onClick={() => enquiryDialogRef.current?.showModal()}
                className={`inline-flex items-center gap-2 rounded-full border px-6 py-3 text-sm font-medium transition ${
                  isDark
                    ? "border-white/20 text-[#38BDF8] hover:border-[#38BDF8] hover:bg-[#38BDF8]/10"
                    : "border-[#0071E3]/30 text-[#0071E3] hover:bg-[#0071E3]/8"
                }`}
              >
                <MessageSquarePlus className="h-4 w-4" />
                Enquiry
              </button>

              <motion.a
                href="#projects"
                whileHover={{ x: 2 }}
                className={`inline-flex items-center gap-0.5 px-1 py-2 text-sm font-medium hover:underline ${
                  isDark ? "text-[#38BDF8]" : "text-[#0071E3]"
                }`}
              >
                <span>Inspect Projects</span>
                <ChevronRight className="h-4 w-4" />
              </motion.a>
            </div>

            {/* Social Links & 1-Click Copy */}
            <div className="mt-6 flex flex-wrap items-center gap-2.5">
              <div
                className={`inline-flex items-center rounded-full border p-1 ${
                  isDark
                    ? "border-white/15 bg-[#0E328C]"
                    : "border-black/[0.08] bg-[#F5F7FC]"
                }`}
              >
                <a
                  href={PROFILE.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub"
                  className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-medium transition ${
                    isDark ? "text-[#F8FAFC] hover:bg-white/10" : "text-[#1D1D1F] hover:bg-white"
                  }`}
                >
                  <IconBrandGithub className="h-3.5 w-3.5" />
                  <span className="hidden sm:inline">GitHub</span>
                </a>
                <a
                  href={PROFILE.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn"
                  className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-medium transition ${
                    isDark ? "text-[#F8FAFC] hover:bg-white/10" : "text-[#1D1D1F] hover:bg-white"
                  }`}
                >
                  <IconBrandLinkedin className="h-3.5 w-3.5" />
                  <span className="hidden sm:inline">LinkedIn</span>
                </a>
                <a
                  href={`mailto:${PROFILE.email}`}
                  className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 font-mono text-xs transition ${
                    isDark
                      ? "text-[#BFDBFE] hover:bg-white/10 hover:text-white"
                      : "text-[#6E6E73] hover:bg-white hover:text-[#1D1D1F]"
                  }`}
                >
                  <Mail className="h-3.5 w-3.5" />
                  <span className="hidden md:inline">{PROFILE.email}</span>
                </a>
              </div>
              <CopyButton value={PROFILE.email} label="Copy" />
            </div>
          </motion.div>

          {/* Right Column: Spatial Security HUD + Xcode Inspector + Bento Metrics */}
          <motion.div
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="space-y-4 lg:col-span-5"
          >
            {/* Interactive AR/VR Spatial Security HUD */}
            <div
              onPointerMove={handleHudMove}
              onPointerLeave={() => setHudTilt({ yaw: 0, pitch: 0 })}
              className={`perspective-1200 relative flex h-44 items-center justify-center overflow-hidden rounded-[24px] border p-5 ${
                isDark ? "border-white/18 bg-[#0E328C]" : "border-black/[0.08] bg-[#F5F7FC]"
              }`}
            >
              <div
                className="pointer-events-none absolute h-36 w-36 rounded-full border border-dashed border-[#38BDF8]/40 transition-transform duration-100"
                style={{
                  transform: `translate3d(${hudTilt.yaw * 0.6}px, ${-hudTilt.pitch * 0.6}px, 0) rotateX(${hudTilt.pitch}deg) rotateY(${hudTilt.yaw}deg)`
                }}
              />
              <div
                className={`pointer-events-none relative flex w-full max-w-[260px] flex-col items-center rounded-2xl border px-5 py-4 text-center backdrop-blur-md transition-transform duration-100 ${
                  isDark ? "border-white/20 bg-[#123999]/90" : "border-black/10 bg-white/90 shadow-sm"
                }`}
                style={{
                  transform: `translate3d(${hudTilt.yaw}px, ${-hudTilt.pitch}px, 0) rotateX(${hudTilt.pitch * 0.5}deg) rotateY(${hudTilt.yaw * 0.5}deg)`
                }}
              >
                <span className="inline-flex items-center gap-1.5 font-mono text-[11px] font-semibold text-[#30D158]">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#30D158]" />
                  APPSEC SPATIAL HUD
                </span>
                <p className={`mt-1 text-xs font-medium ${isDark ? "text-white" : "text-[#1D1D1F]"}`}>
                  VAPT · API Auth · SHA-256
                </p>
                <span className={`mt-1 font-mono text-[10px] ${isDark ? "text-[#93C5FD]" : "text-[#6E6E73]"}`}>
                  YAW {hudTilt.yaw}° · PITCH {hudTilt.pitch}°
                </span>
              </div>
            </div>

            {/* Xcode / macOS Quick Security Inspector */}
            <div
              className={`overflow-hidden rounded-[22px] text-left ${
                isDark ? "macos-window-dark" : "macos-window-light"
              }`}
            >
              <div
                className={`flex flex-wrap items-center justify-between gap-2 border-b px-4 py-2.5 ${
                  isDark ? "border-white/15 bg-[#123999]" : "border-black/[0.06] bg-[#F5F7FC]"
                }`}
              >
                <div className="flex items-center gap-1.5" aria-hidden="true">
                  <span className="h-2.5 w-2.5 rounded-full bg-[#FF5F57]" />
                  <span className="h-2.5 w-2.5 rounded-full bg-[#FEBC2E]" />
                  <span className="h-2.5 w-2.5 rounded-full bg-[#28C840]" />
                </div>

                <div className="flex flex-wrap justify-end gap-1">
                  {SECURITY_CHIPS.map((chip) => {
                    const Icon = chip.icon;
                    const active = activeChip.label === chip.label;
                    return (
                      <button
                        key={chip.label}
                        type="button"
                        onClick={() => setActiveChip(chip)}
                        className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[10px] font-medium transition ${
                          active
                            ? "bg-[#38BDF8] text-[#0A2472]"
                            : isDark
                              ? "text-[#BFDBFE] hover:bg-white/10 hover:text-white"
                              : "text-[#6E6E73] hover:bg-black/[0.06] hover:text-[#1D1D1F]"
                        }`}
                      >
                        <Icon className="h-3 w-3 shrink-0" />
                        <span>{chip.label}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="px-4 py-3.5">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeChip.label}
                    initial={{ opacity: 0, y: 4 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -4 }}
                    transition={{ duration: 0.16 }}
                    className="space-y-1.5"
                  >
                    <div className="flex items-center gap-2 font-mono text-[11px] text-[#30D158]">
                      <Terminal className="h-3.5 w-3.5 shrink-0" />
                      <span className="truncate">$ {activeChip.cmd}</span>
                    </div>
                    <p className={`text-xs leading-relaxed ${isDark ? "text-[#BFDBFE]" : "text-[#6E6E73]"}`}>
                      <strong className={isDark ? "font-medium text-white" : "font-medium text-[#1D1D1F]"}>
                        {activeChip.label}:
                      </strong>{" "}
                      {activeChip.detail}
                    </p>
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>

            {/* 3-Tile Bento Metrics */}
            <div className="grid grid-cols-3 gap-3 text-center">
              <div className={`${isDark ? "apple-bento-dark" : "apple-bento-light"} rounded-2xl px-3 py-3`}>
                <p className="text-xl font-semibold tracking-tight text-[#38BDF8]">
                  <NumberTicker value={8.0} decimals={1} />
                </p>
                <p className={`text-[10px] font-medium ${isDark ? "text-[#BFDBFE]" : "text-[#6E6E73]"}`}>
                  CyberSec CGPA
                </p>
              </div>
              <div className={`${isDark ? "apple-bento-dark" : "apple-bento-light"} rounded-2xl px-3 py-3`}>
                <p className={`text-xl font-semibold tracking-tight ${isDark ? "text-white" : "text-[#1D1D1F]"}`}>
                  <NumberTicker value={2} />
                </p>
                <p className={`text-[10px] font-medium ${isDark ? "text-[#BFDBFE]" : "text-[#6E6E73]"}`}>
                  Internships
                </p>
              </div>
              <div className={`${isDark ? "apple-bento-dark" : "apple-bento-light"} rounded-2xl px-3 py-3`}>
                <p className="text-xl font-semibold tracking-tight text-[#30D158]">
                  <NumberTicker value={3} suffix="+" />
                </p>
                <p className={`text-[10px] font-medium ${isDark ? "text-[#BFDBFE]" : "text-[#6E6E73]"}`}>
                  IBM &amp; Oracle
                </p>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Scroll-Down Cue */}
        <div className="mt-10 flex justify-center lg:justify-start">
          <motion.a
            href="#about"
            animate={prefersReduced ? undefined : { y: [0, 4, 0] }}
            transition={{ duration: 2.4, repeat: Infinity, ease: "easeInOut" }}
            className={`inline-flex items-center gap-1 text-xs font-medium transition ${
              isDark ? "text-[#93C5FD] hover:text-white" : "text-[#6E6E73] hover:text-[#1D1D1F]"
            }`}
          >
            <span>Explore Portfolio</span>
            <ChevronDown className="h-3.5 w-3.5" />
          </motion.a>
        </div>
      </div>

      {/* Apple Sheet Enquiry Modal */}
      <dialog ref={enquiryDialogRef} className="modal backdrop-blur-sm">
        <div
          className={`modal-box rounded-[28px] border p-8 shadow-2xl ${
            isDark
              ? "border-white/18 bg-[#123999] text-[#F8FAFC]"
              : "border-black/10 bg-white text-[#1D1D1F]"
          }`}
        >
          <h3 className="text-xl font-semibold tracking-tight">Send an Enquiry</h3>
          <p className={`mt-1 text-xs ${isDark ? "text-[#BFDBFE]" : "text-[#6E6E73]"}`}>
            Reach out for VAPT, Application Security, or project collaboration.
          </p>

          <form onSubmit={submitEnquiry} className="mt-5 space-y-4" noValidate>
            <div>
              <label
                className={`mb-1.5 block text-xs font-medium ${isDark ? "text-[#BFDBFE]" : "text-[#6E6E73]"}`}
                htmlFor="hero-inq-cat"
              >
                Inquiry category
              </label>
              <select
                id="hero-inq-cat"
                value={inqCategory}
                onChange={(e) => setInqCategory(e.target.value)}
                className={`select w-full rounded-2xl border text-sm focus:border-[#38BDF8] focus:outline-none ${
                  isDark
                    ? "border-white/15 bg-[#0A2472] text-[#F8FAFC]"
                    : "border-black/10 bg-[#F5F7FC] text-[#1D1D1F]"
                }`}
              >
                {INQUIRY_CATEGORIES.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label
                className={`mb-1.5 block text-xs font-medium ${isDark ? "text-[#BFDBFE]" : "text-[#6E6E73]"}`}
                htmlFor="hero-inq-name"
              >
                Your name
              </label>
              <input
                id="hero-inq-name"
                type="text"
                value={inqName}
                onChange={(e) => setInqName(e.target.value)}
                placeholder="Hiring manager or team lead"
                className={`input w-full rounded-2xl border text-sm focus:border-[#38BDF8] focus:outline-none ${
                  isDark
                    ? "border-white/15 bg-[#0A2472] text-[#F8FAFC] placeholder:text-[#93C5FD]/60"
                    : "border-black/10 bg-[#F5F7FC] text-[#1D1D1F]"
                }`}
              />
            </div>

            <div>
              <label
                className={`mb-1.5 block text-xs font-medium ${isDark ? "text-[#BFDBFE]" : "text-[#6E6E73]"}`}
                htmlFor="hero-inq-email"
              >
                Email address
              </label>
              <input
                id="hero-inq-email"
                type="email"
                value={inqEmail}
                onChange={(e) => setInqEmail(e.target.value)}
                placeholder="name@company.com"
                className={`input w-full rounded-2xl border text-sm focus:border-[#38BDF8] focus:outline-none ${
                  isDark
                    ? "border-white/15 bg-[#0A2472] text-[#F8FAFC] placeholder:text-[#93C5FD]/60"
                    : "border-black/10 bg-[#F5F7FC] text-[#1D1D1F]"
                }`}
              />
            </div>

            <div>
              <label
                className={`mb-1.5 block text-xs font-medium ${isDark ? "text-[#BFDBFE]" : "text-[#6E6E73]"}`}
                htmlFor="hero-inq-msg"
              >
                Message
              </label>
              <textarea
                id="hero-inq-msg"
                rows={3}
                value={inqMsg}
                onChange={(e) => setInqMsg(e.target.value)}
                placeholder="Role details or assessment scope"
                className={`textarea w-full rounded-2xl border text-sm focus:border-[#38BDF8] focus:outline-none ${
                  isDark
                    ? "border-white/15 bg-[#0A2472] text-[#F8FAFC] placeholder:text-[#93C5FD]/60"
                    : "border-black/10 bg-[#F5F7FC] text-[#1D1D1F]"
                }`}
              />
            </div>

            <div className="modal-action">
              <button
                type="button"
                onClick={() => enquiryDialogRef.current?.close()}
                className={`rounded-full px-5 py-2.5 text-xs font-medium ${
                  isDark ? "text-[#A1A1A6] hover:bg-white/10" : "text-[#6E6E73] hover:bg-[#F5F5F7]"
                }`}
              >
                Cancel
              </button>
              <button
                type="submit"
                className="rounded-full bg-[#0071E3] px-6 py-2.5 text-xs font-medium text-white hover:bg-[#0077ED]"
              >
                Compose Email
              </button>
            </div>
          </form>
        </div>
        <form method="dialog" className="modal-backdrop">
          <button type="submit">close</button>
        </form>
      </dialog>
    </section>
  );
}
