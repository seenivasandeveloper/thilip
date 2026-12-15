import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowUp, FileText, Mail, MapPin, Phone } from "lucide-react";
import { IconBrandGithub, IconBrandLinkedin } from "@tabler/icons-react";
import { toast } from "sonner";
import CopyButton from "../originui/CopyButton";
import CobeGlobe from "../ui/CobeGlobe";
import { RevealInOut } from "../ui/MotionPrimitives";
import { useSectionDark } from "../../lib/ThemeContext";
import { INQUIRY_CATEGORIES, PROFILE } from "../../data/portfolioData";

export default function ContactFooterSection({ onOpenResume }) {
  const isDark = useSectionDark("light");
  const [category, setCategory] = useState(INQUIRY_CATEGORIES[0]);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");

  function handleSubmit(e) {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) {
      toast.error("Please fill in your name, email address, and message.");
      return;
    }
    const subject = encodeURIComponent(`[${category}] Portfolio inquiry from ${name.trim()}`);
    const body = encodeURIComponent(
      `Category: ${category}\nFrom: ${name.trim()} (${email.trim()})\n\n${message.trim()}`
    );
    toast.success("Opening your default email client with the inquiry pre-filled.");
    window.location.href = `mailto:${PROFILE.email}?subject=${subject}&body=${body}`;
  }

  return (
    <>
      <section
        id="contact"
        className={`py-24 transition-colors duration-300 sm:py-28 ${
          isDark ? "bg-[#0E328C] text-[#F8FAFC]" : "bg-white text-[#1D1D1F]"
        }`}
      >
        <div className="mx-auto w-full max-w-[1120px] px-6">
          <RevealInOut className="mb-12 max-w-2xl text-left">
            <span
              className={`inline-block rounded-full border px-3.5 py-1 text-xs font-medium ${
                isDark
                  ? "border-white/15 bg-[#123999] text-[#38BDF8]"
                  : "border-black/[0.08] bg-[#F5F7FC] text-[#0071E3]"
              }`}
            >
              Contact &amp; ATS Resume
            </span>
            <h2
              className={`mt-4 text-3xl font-semibold tracking-[-0.025em] sm:text-4xl ${
                isDark ? "text-[#F8FAFC]" : "text-[#1D1D1F]"
              }`}
            >
              Connect for VAPT &amp; AppSec Roles
            </h2>
          </RevealInOut>

          <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-12">
            <RevealInOut
              className={`rounded-[28px] p-7 lg:col-span-4 ${
                isDark ? "apple-bento-dark" : "apple-bento-light bg-[#F5F7FC]"
              }`}
              delay={0.05}
            >
              <CobeGlobe dark={isDark} />

              <div
                className={`mt-3 flex items-center justify-center gap-1.5 text-xs font-medium ${
                  isDark ? "text-[#2997FF]" : "text-[#0071E3]"
                }`}
              >
                <MapPin className="h-3.5 w-3.5" />
                <span>{PROFILE.location}</span>
              </div>

              <div
                className={`mt-6 space-y-3.5 border-t pt-5 text-sm ${
                  isDark ? "border-white/10" : "border-black/[0.08]"
                }`}
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <a
                    href={`mailto:${PROFILE.email}`}
                    className={`inline-flex items-center gap-2 font-mono text-xs font-medium hover:underline ${
                      isDark ? "text-[#2997FF]" : "text-[#0071E3]"
                    }`}
                  >
                    <Mail className="h-3.5 w-3.5" />
                    {PROFILE.email}
                  </a>
                  <CopyButton value={PROFILE.email} label="Copy" />
                </div>

                <div>
                  <a
                    href={`tel:${PROFILE.phone.replace(/\s+/g, "")}`}
                    className={`inline-flex items-center gap-2 font-mono text-xs ${
                      isDark ? "text-[#A1A1A6] hover:text-white" : "text-[#1D1D1F] hover:text-[#0071E3]"
                    }`}
                  >
                    <Phone className="h-3.5 w-3.5 opacity-70" />
                    {PROFILE.phone}
                  </a>
                </div>

                <div className="pt-2">
                  <motion.button
                    type="button"
                    whileHover={{ y: -1 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={onOpenResume}
                    className={`inline-flex w-full items-center justify-center gap-2 rounded-full px-4 py-2.5 text-xs font-medium transition ${
                      isDark
                        ? "bg-white/[0.08] text-[#2997FF] hover:bg-[#0071E3] hover:text-white"
                        : "bg-white text-[#0071E3] shadow-xs hover:bg-[#0071E3] hover:text-white"
                    }`}
                  >
                    <FileText className="h-4 w-4" />
                    View / Print ATS Resume
                  </motion.button>
                </div>
              </div>
            </RevealInOut>

            <RevealInOut className="lg:col-span-8" delay={0.1}>
              <form
                onSubmit={handleSubmit}
                noValidate
                className={`rounded-[28px] p-8 ${
                  isDark ? "apple-bento-dark" : "apple-bento-light bg-[#F5F5F7]"
                }`}
              >
                <h3 className={`text-lg font-semibold ${isDark ? "text-[#F5F5F7]" : "text-[#1D1D1F]"}`}>
                  Send an Inquiry
                </h3>

                <div className="mt-5 space-y-4">
                  <div>
                    <label
                      htmlFor="contact-cat"
                      className={`mb-1.5 block text-xs font-medium ${isDark ? "text-[#A1A1A6]" : "text-[#6E6E73]"}`}
                    >
                      Inquiry category
                    </label>
                    <select
                      id="contact-cat"
                      value={category}
                      onChange={(e) => setCategory(e.target.value)}
                      className={`select w-full rounded-2xl border text-sm focus:border-[#38BDF8] focus:outline-none ${
                        isDark
                          ? "border-white/15 bg-[#081D5C] text-[#F8FAFC]"
                          : "border-black/[0.08] bg-white text-[#1D1D1F]"
                      }`}
                    >
                      {INQUIRY_CATEGORIES.map((item) => (
                        <option key={item} value={item}>
                          {item}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="contact-name"
                        className={`mb-1.5 block text-xs font-medium ${isDark ? "text-[#A1A1A6]" : "text-[#6E6E73]"}`}
                      >
                        Your name
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Recruiter or security lead"
                        className={`input w-full rounded-2xl border text-sm focus:border-[#38BDF8] focus:outline-none ${
                          isDark
                            ? "border-white/15 bg-[#081D5C] text-[#F8FAFC] placeholder:text-[#93C5FD]/60"
                            : "border-black/[0.08] bg-white text-[#1D1D1F]"
                        }`}
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="contact-email"
                        className={`mb-1.5 block text-xs font-medium ${isDark ? "text-[#BFDBFE]" : "text-[#6E6E73]"}`}
                      >
                        Email address
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="name@company.com"
                        className={`input w-full rounded-2xl border text-sm focus:border-[#38BDF8] focus:outline-none ${
                          isDark
                            ? "border-white/15 bg-[#081D5C] text-[#F8FAFC] placeholder:text-[#93C5FD]/60"
                            : "border-black/[0.08] bg-white text-[#1D1D1F]"
                        }`}
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-msg"
                      className={`mb-1.5 block text-xs font-medium ${isDark ? "text-[#BFDBFE]" : "text-[#6E6E73]"}`}
                    >
                      Message
                    </label>
                    <textarea
                      id="contact-msg"
                      rows={4}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Role details, VAPT assessment scope, or interview availability"
                      className={`textarea w-full rounded-2xl border text-sm focus:border-[#38BDF8] focus:outline-none ${
                        isDark
                          ? "border-white/15 bg-[#081D5C] text-[#F8FAFC] placeholder:text-[#93C5FD]/60"
                          : "border-black/[0.08] bg-white text-[#1D1D1F]"
                      }`}
                    />
                  </div>

                  <motion.button
                    type="submit"
                    whileHover={{ y: -1 }}
                    whileTap={{ scale: 0.98 }}
                    className="rounded-full bg-[#0071E3] px-7 py-3 text-sm font-medium text-white transition hover:bg-[#0077ED]"
                  >
                    Compose Email
                  </motion.button>
                </div>
              </form>
            </RevealInOut>
          </div>
        </div>
      </section>

      <footer
        className={`no-print border-t py-8 transition-colors duration-300 ${
          isDark
            ? "border-white/15 bg-[#0A2472] text-[#BFDBFE]"
            : "border-black/[0.08] bg-[#F5F7FC] text-[#6E6E73]"
        }`}
      >
        <div className="mx-auto flex w-full max-w-[1040px] flex-wrap items-center justify-between gap-4 px-6 text-xs">
          <div>
            <p className={`font-semibold ${isDark ? "text-[#F5F5F7]" : "text-[#1D1D1F]"}`}>
              {PROFILE.displayName}
            </p>
            <p className="mt-0.5">
              {PROFILE.role} · {PROFILE.location}
            </p>
          </div>

          <div className="flex items-center gap-2.5">
            <motion.a
              href={PROFILE.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              whileHover={{ y: -2 }}
              className={`rounded-full p-2.5 transition ${
                isDark
                  ? "bg-[#1D1D1F] text-[#F5F5F7] hover:bg-white/15"
                  : "bg-white text-[#1D1D1F] shadow-xs hover:text-[#0071E3]"
              }`}
            >
              <IconBrandGithub className="h-4 w-4" />
            </motion.a>
            <motion.a
              href={PROFILE.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              whileHover={{ y: -2 }}
              className={`rounded-full p-2.5 transition ${
                isDark
                  ? "bg-[#1D1D1F] text-[#F5F5F7] hover:bg-white/15"
                  : "bg-white text-[#1D1D1F] shadow-xs hover:text-[#0071E3]"
              }`}
            >
              <IconBrandLinkedin className="h-4 w-4" />
            </motion.a>
            <motion.a
              href="#hero"
              whileHover={{ y: -2 }}
              className={`inline-flex items-center gap-1 rounded-full px-4 py-2 font-medium transition ${
                isDark
                  ? "bg-[#1D1D1F] text-[#F5F5F7] hover:bg-white/15"
                  : "bg-white text-[#1D1D1F] shadow-xs hover:text-[#0071E3]"
              }`}
            >
              <ArrowUp className="h-3.5 w-3.5" />
              Top
            </motion.a>
          </div>
        </div>
      </footer>
    </>
  );
}
