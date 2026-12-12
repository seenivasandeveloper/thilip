import { useRef, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import {
  Activity,
  ChevronRight,
  Download,
  FileCheck2,
  KeyRound,
  Link2,
  Mail,
  MessageSquarePlus,
  ShieldAlert
} from "lucide-react";
import { IconBrandGithub, IconBrandLinkedin } from "@tabler/icons-react";
import { toast } from "sonner";
import CircuitFlash from "../reactbits/CircuitFlash";
import TechText from "../reactbits/TechText";
import RotatingText from "../reactbits/RotatingText";
import ShimmerButton from "../magicui/ShimmerButton";
import OrbitingCircles from "../magicui/OrbitingCircles";
import NumberTicker from "../magicui/NumberTicker";
import CopyButton from "../originui/CopyButton";
import { INQUIRY_CATEGORIES, PROFILE, ROTATING_ROLES } from "../../data/portfolioData";

const FLOATING_RESPONSIBILITIES = [
  {
    icon: ShieldAlert,
    label: "VAPT",
    tip: "OWASP Top 10 & Manual VAPT",
    pos: "top-6 -left-2 sm:left-0",
    tone: "bg-white text-[#0B57D0] border-[#D3E3FD]",
    dur: "4.2s",
    delay: "0s"
  },
  {
    icon: KeyRound,
    label: "API Auth",
    tip: "REST API Security & BOLA/JWT",
    pos: "top-10 -right-2 sm:right-0",
    tone: "bg-white text-[#FF6D3F] border-[#FFF0EB]",
    dur: "4.8s",
    delay: "-1.1s"
  },
  {
    icon: Activity,
    label: "Wireshark",
    tip: "Wireshark Packet & ARP Analysis",
    pos: "top-1/2 -left-4 sm:-left-6",
    tone: "bg-[#D3E3FD] text-[#0B57D0] border-white",
    dur: "5.2s",
    delay: "-2.2s"
  },
  {
    icon: Link2,
    label: "SHA-256",
    tip: "SHA-256 & Blockchain Integrity",
    pos: "top-1/2 -right-4 sm:-right-6",
    tone: "bg-[#FFF0EB] text-[#FF6D3F] border-white",
    dur: "4.6s",
    delay: "-0.7s"
  },
  {
    icon: FileCheck2,
    label: "CVSS v3.1",
    tip: "CVSS v3.1 & Patch Retesting",
    pos: "-bottom-3 left-1/2 -translate-x-1/2",
    tone: "bg-white text-[#111827] border-[#D3E3FD]",
    dur: "5.5s",
    delay: "-1.6s"
  }
];

export default function HeroSection({ onOpenResume }) {
  const enquiryDialogRef = useRef(null);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });
  const [inqCategory, setInqCategory] = useState(INQUIRY_CATEGORIES[0]);
  const [inqName, setInqName] = useState("");
  const [inqEmail, setInqEmail] = useState("");
  const [inqMsg, setInqMsg] = useState("");
  const prefersReduced = useReducedMotion();

  function handleStageMove(e) {
    if (prefersReduced) return;
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const rx = (0.5 - (e.clientY - rect.top) / rect.height) * 6;
    const ry = ((e.clientX - rect.left) / rect.width - 0.5) * 6;
    setTilt({ rx, ry });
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
      className="relative overflow-hidden bg-white pt-12 pb-24 sm:pt-18 sm:pb-28"
    >
      {/* React Bits Pro CircuitFlash Background */}
      <CircuitFlash className="z-0 opacity-80" />

      <div className="relative z-10 mx-auto w-full max-w-[1120px] px-6">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
          {/* LEFT COLUMN */}
          <motion.div
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-6"
          >
            <motion.div
              whileHover={{ scale: 1.03 }}
              className="badge h-auto gap-2 rounded-full border border-[#FF6D3F]/20 bg-[#FFF0EB] px-4 py-1.5 text-[11px] font-semibold tracking-wide text-[#FF6D3F]"
            >
              <span className="h-2 w-2 animate-pulse rounded-full bg-[#FF6D3F]" aria-hidden="true" />
              <span>STATUS: OPEN TO VAPT &amp; APPSEC ROLES · {PROFILE.shortLocation}</span>
            </motion.div>

            {/* React Bits TechText */}
            <div className="mt-5">
              <TechText
                text={PROFILE.name}
                className="text-4xl leading-[1.04] sm:text-5xl lg:text-[3.35rem]"
              />
            </div>

            {/* React Bits RotatingText + DaisyUI Badge */}
            <div className="mt-4 flex flex-wrap items-center gap-2.5 text-base font-medium sm:text-lg">
              <span className="text-[#4B5563]">Role Focus:</span>
              <span className="badge h-auto rounded-full border-0 bg-[#D3E3FD] px-4 py-1.5 text-sm font-semibold text-[#0B57D0]">
                <RotatingText texts={ROTATING_ROLES} />
              </span>
            </div>

            {/* Headline & Subheadline */}
            <h2 className="mt-5 text-xl font-semibold tracking-tight text-[#111827] sm:text-2xl">
              Securing Modern Applications{" "}
              <span className="text-[#0B57D0]">Before Attackers Strike.</span>
            </h2>

            <p className="mt-3 max-w-xl text-sm leading-relaxed text-[#4B5563] sm:text-base">
              Cybersecurity &amp; Application Security Engineer (
              <strong className="font-semibold text-[#111827]">
                B.E. CSE Cyber Security, 2022–2026
              </strong>
              ) specializing in <strong className="font-semibold text-[#111827]">VAPT</strong>,{" "}
              <strong className="font-semibold text-[#111827]">OWASP Top 10</strong> remediation,{" "}
              <strong className="font-semibold text-[#111827]">REST API Security</strong>, and{" "}
              <strong className="font-semibold text-[#111827]">SHA-256 Blockchain Integrity</strong>{" "}
              systems.
            </p>

            {/* Key Metrics Strip */}
            <div className="mt-6 grid max-w-md grid-cols-3 gap-3">
              <div className="rounded-2xl border border-[#0B57D0]/12 bg-[#F6F8FC] px-3.5 py-2.5">
                <p className="text-xl font-bold text-[#0B57D0]">
                  <NumberTicker value={8.0} decimals={1} />
                </p>
                <p className="text-[11px] font-medium text-[#4B5563]">B.E. CyberSec CGPA</p>
              </div>
              <div className="rounded-2xl border border-[#0B57D0]/12 bg-[#F6F8FC] px-3.5 py-2.5">
                <p className="text-xl font-bold text-[#111827]">
                  <NumberTicker value={2} />
                </p>
                <p className="text-[11px] font-medium text-[#4B5563]">Security Internships</p>
              </div>
              <div className="rounded-2xl border border-[#FF6D3F]/15 bg-[#FFF0EB]/65 px-3.5 py-2.5">
                <p className="text-xl font-bold text-[#FF6D3F]">
                  <NumberTicker value={3} suffix="+" />
                </p>
                <p className="text-[11px] font-medium text-[#4B5563]">IBM &amp; Oracle Certs</p>
              </div>
            </div>

            {/* 3D Actions: Magic UI ShimmerButton + DaisyUI btn + Modal */}
            <div className="mt-7 flex flex-wrap items-center gap-3.5">
              <ShimmerButton
                type="button"
                onClick={onOpenResume}
                className="rounded-full bg-[#0B57D0] px-6 py-3 text-sm font-semibold text-white shadow-[0_5px_0_#0842A0,0_12px_24px_-8px_rgba(11,87,208,0.45)] active:translate-y-1 active:shadow-none"
              >
                <Download className="h-4 w-4" />
                Download CV
              </ShimmerButton>

              <button
                type="button"
                onClick={() => enquiryDialogRef.current?.showModal()}
                className="btn h-auto rounded-full border border-[#FF6D3F]/30 bg-[#FFF0EB] px-6 py-3 text-sm font-semibold text-[#FF6D3F] shadow-[0_4px_0_rgba(255,109,63,0.28)] transition-all hover:-translate-y-0.5 hover:bg-[#FF6D3F] hover:text-white active:translate-y-1 active:shadow-none"
              >
                <MessageSquarePlus className="h-4 w-4" />
                Enquiry
              </button>

              <motion.a
                href="#projects"
                whileHover={{ x: 3 }}
                className="inline-flex items-center gap-1 px-2 py-2 text-sm font-semibold text-[#0B57D0] hover:underline"
              >
                <span>Inspect Projects</span>
                <ChevronRight className="h-4 w-4" />
              </motion.a>
            </div>

            {/* Social Links: DaisyUI join + tooltips + CopyButton */}
            <div className="mt-7 flex flex-wrap items-center gap-3">
              <div className="join rounded-full border border-[#0B57D0]/15 bg-[#F6F8FC] p-1 shadow-xs">
                <a
                  href={PROFILE.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub"
                  data-tip="GitHub Profile"
                  className="btn btn-sm join-item tooltip rounded-full border-0 bg-transparent text-[#111827] hover:bg-white hover:text-[#0B57D0]"
                >
                  <IconBrandGithub className="h-4 w-4" />
                  <span className="hidden text-xs sm:inline">GitHub</span>
                </a>
                <a
                  href={PROFILE.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn"
                  data-tip="LinkedIn Profile"
                  className="btn btn-sm join-item tooltip rounded-full border-0 bg-transparent text-[#111827] hover:bg-white hover:text-[#0B57D0]"
                >
                  <IconBrandLinkedin className="h-4 w-4" />
                  <span className="hidden text-xs sm:inline">LinkedIn</span>
                </a>
                <a
                  href={`mailto:${PROFILE.email}`}
                  data-tip="Send Email"
                  className="btn btn-sm join-item tooltip rounded-full border-0 bg-transparent font-mono text-xs text-[#111827] hover:bg-white hover:text-[#FF6D3F]"
                >
                  <Mail className="h-3.5 w-3.5" />
                  <span className="hidden md:inline">{PROFILE.email}</span>
                </a>
              </div>
              <CopyButton value={PROFILE.email} label="Copy" />
            </div>
          </motion.div>

          {/* RIGHT COLUMN: 3D Layered Stage (OrbitingCircles + Solid Unshaped Blob + Transparent Portrait + 5 Floating Role Chips) */}
          <motion.div
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="perspective-1200 relative mx-auto flex w-full max-w-[440px] items-center justify-center lg:col-span-6"
            onMouseMove={handleStageMove}
            onMouseLeave={() => setTilt({ rx: 0, ry: 0 })}
          >
            <div
              className="preserve-3d relative flex h-[400px] w-full items-end justify-center transition-transform duration-200 ease-out sm:h-[440px]"
              style={
                !prefersReduced
                  ? { transform: `rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)` }
                  : undefined
              }
            >
              {/* Outer OrbitingCircles */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 flex items-center justify-center"
              >
                <div className="h-[340px] w-[340px] rounded-full border border-dashed border-[#0B57D0]/20 sm:h-[380px] sm:w-[380px]" />
                <OrbitingCircles radius={175} duration={24} delay={0}>
                  <ShieldAlert className="h-4 w-4 text-[#0B57D0]" />
                </OrbitingCircles>
                <OrbitingCircles radius={175} duration={24} delay={12} reverse>
                  <KeyRound className="h-4 w-4 text-[#FF6D3F]" />
                </OrbitingCircles>
              </div>

              {/* Layer 1: Solid Unshaped 3D Blob (translateZ(20px)) */}
              <div
                aria-hidden="true"
                style={{
                  transform: "translateZ(20px)",
                  borderRadius: "62% 38% 46% 54% / 60% 44% 56% 40%",
                  background: "linear-gradient(135deg, #0B57D0 0%, #3B82F6 62%, #FF6D3F 100%)"
                }}
                className="absolute bottom-2 h-[290px] w-[300px] shadow-[0_24px_48px_-14px_rgba(11,87,208,0.42)] sm:h-[330px] sm:w-[345px]"
              />

              {/* Layer 2: Transparent Cutout Portrait Overlapping Top Edge (translateZ(50px)) */}
              <img
                src={PROFILE.heroImage}
                alt={`${PROFILE.displayName} — Application Security and VAPT Engineer`}
                width="400"
                height="335"
                loading="eager"
                fetchPriority="high"
                style={{ transform: "translateZ(50px)" }}
                className="relative z-10 max-h-[375px] w-auto object-contain drop-shadow-[0_20px_26px_rgba(17,24,39,0.2)] sm:max-h-[420px]"
              />

              {/* Layer 3: 5 Floating 3D Responsibility Chips (translateZ(80px)) */}
              {FLOATING_RESPONSIBILITIES.map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.label}
                    data-tip={item.tip}
                    style={{
                      transform: "translateZ(80px)",
                      "--float-dur": item.dur,
                      "--float-delay": item.delay
                    }}
                    tabIndex={0}
                    className={`animate-float-3d tooltip tooltip-top badge absolute z-20 h-auto cursor-pointer gap-1.5 rounded-full border px-3 py-1.5 text-xs font-semibold shadow-[0_10px_24px_-6px_rgba(17,24,39,0.16)] transition-transform duration-200 hover:scale-108 focus:scale-108 ${item.pos} ${item.tone}`}
                  >
                    <Icon className="h-3.5 w-3.5 shrink-0" />
                    <span>{item.label}</span>
                  </div>
                );
              })}
            </div>
          </motion.div>
        </div>
      </div>

      {/* DaisyUI Enquiry Modal */}
      <dialog ref={enquiryDialogRef} className="modal">
        <div className="modal-box rounded-[28px] bg-white p-8 text-[#111827] shadow-2xl">
          <h3 className="text-xl font-semibold tracking-tight">Send an Enquiry</h3>
          <p className="mt-1 text-xs text-[#4B5563]">
            Reach out for VAPT, Application Security, or project collaboration.
          </p>

          <form onSubmit={submitEnquiry} className="mt-5 space-y-4" noValidate>
            <div>
              <label className="mb-1.5 block text-xs font-medium text-[#4B5563]" htmlFor="hero-inq-cat">
                Inquiry category
              </label>
              <select
                id="hero-inq-cat"
                value={inqCategory}
                onChange={(e) => setInqCategory(e.target.value)}
                className="select w-full rounded-2xl border-0 bg-[#F6F8FC] text-sm text-[#111827] focus:outline-2 focus:outline-[#0B57D0]"
              >
                {INQUIRY_CATEGORIES.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="mb-1.5 block text-xs font-medium text-[#4B5563]" htmlFor="hero-inq-name">
                Your name
              </label>
              <input
                id="hero-inq-name"
                type="text"
                value={inqName}
                onChange={(e) => setInqName(e.target.value)}
                placeholder="Hiring manager or team lead"
                className="input w-full rounded-2xl border-0 bg-[#F6F8FC] text-sm text-[#111827] focus:outline-2 focus:outline-[#0B57D0]"
              />
            </div>

            <div>
              <label className="mb-1.5 block text-xs font-medium text-[#4B5563]" htmlFor="hero-inq-email">
                Email address
              </label>
              <input
                id="hero-inq-email"
                type="email"
                value={inqEmail}
                onChange={(e) => setInqEmail(e.target.value)}
                placeholder="name@company.com"
                className="input w-full rounded-2xl border-0 bg-[#F6F8FC] text-sm text-[#111827] focus:outline-2 focus:outline-[#0B57D0]"
              />
            </div>

            <div>
              <label className="mb-1.5 block text-xs font-medium text-[#4B5563]" htmlFor="hero-inq-msg">
                Message
              </label>
              <textarea
                id="hero-inq-msg"
                rows={3}
                value={inqMsg}
                onChange={(e) => setInqMsg(e.target.value)}
                placeholder="Role details or assessment scope"
                className="textarea w-full rounded-2xl border-0 bg-[#F6F8FC] text-sm text-[#111827] focus:outline-2 focus:outline-[#0B57D0]"
              />
            </div>

            <div className="modal-action">
              <button
                type="button"
                onClick={() => enquiryDialogRef.current?.close()}
                className="rounded-full px-5 py-2.5 text-xs font-medium text-[#4B5563] hover:bg-[#F6F8FC]"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="rounded-full bg-[#0B57D0] px-6 py-2.5 text-xs font-medium text-white hover:bg-[#0842a0]"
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
