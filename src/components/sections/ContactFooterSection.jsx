import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowUp, FileText, Mail, MapPin, Phone } from "lucide-react";
import { IconBrandGithub, IconBrandLinkedin } from "@tabler/icons-react";
import { toast } from "sonner";
import CopyButton from "../originui/CopyButton";
import CobeGlobe from "../ui/CobeGlobe";
import { RevealInOut } from "../ui/MotionPrimitives";
import { INQUIRY_CATEGORIES, PROFILE } from "../../data/portfolioData";

export default function ContactFooterSection({ onOpenResume }) {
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
      <section id="contact" className="bg-white py-24 sm:py-28">
        <div className="mx-auto w-full max-w-[1040px] px-6">
          <RevealInOut className="mx-auto mb-14 max-w-2xl text-center">
            <span className="inline-block rounded-full bg-[#FFF0EB] px-3.5 py-1 text-xs font-semibold text-[#FF6D3F]">
              Contact &amp; ATS Resume
            </span>
            <h2 className="mt-4 text-3xl font-semibold tracking-[-0.025em] text-[#1D1D1F] sm:text-4xl">
              Connect for VAPT &amp; AppSec Roles
            </h2>
          </RevealInOut>

          <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-12">
            <RevealInOut className="rounded-[32px] bg-[#D3E3FD]/45 p-8 lg:col-span-5" delay={0.05}>
              <CobeGlobe />

              <div className="mt-3 flex items-center justify-center gap-1.5 text-xs font-semibold text-[#0B57D0]">
                <MapPin className="h-3.5 w-3.5 text-[#FF6D3F]" />
                <span>{PROFILE.location}</span>
              </div>

              <div className="mt-6 space-y-3.5 border-t border-[#0B57D0]/10 pt-5 text-sm">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <a
                    href={`mailto:${PROFILE.email}`}
                    className="inline-flex items-center gap-2 font-mono text-xs font-medium text-[#0B57D0] hover:underline"
                  >
                    <Mail className="h-3.5 w-3.5" />
                    {PROFILE.email}
                  </a>
                  <CopyButton value={PROFILE.email} label="Copy" />
                </div>

                <div>
                  <a
                    href={`tel:${PROFILE.phone.replace(/\s+/g, "")}`}
                    className="inline-flex items-center gap-2 font-mono text-xs text-[#1D1D1F] hover:text-[#0B57D0]"
                  >
                    <Phone className="h-3.5 w-3.5 text-[#5F6368]" />
                    {PROFILE.phone}
                  </a>
                </div>

                <div className="pt-2">
                  <motion.button
                    type="button"
                    whileHover={{ y: -2, scale: 1.02 }}
                    whileTap={{ scale: 0.97 }}
                    transition={{ type: "spring", stiffness: 400, damping: 24 }}
                    onClick={onOpenResume}
                    className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-white px-4 py-2.5 text-xs font-semibold text-[#0B57D0] shadow-xs transition hover:bg-[#0B57D0] hover:text-white"
                  >
                    <FileText className="h-4 w-4" />
                    View / Print ATS Resume
                  </motion.button>
                </div>
              </div>
            </RevealInOut>

            <RevealInOut className="lg:col-span-7" delay={0.1}>
              <form
                onSubmit={handleSubmit}
                noValidate
                className="rounded-[32px] bg-[#F6F8FC] p-8"
              >
                <h3 className="text-lg font-semibold text-[#1D1D1F]">Send an Inquiry</h3>

                <div className="mt-5 space-y-4">
                  <div>
                    <label htmlFor="contact-cat" className="mb-1.5 block text-xs font-medium text-[#5F6368]">
                      Inquiry category
                    </label>
                    <select
                      id="contact-cat"
                      value={category}
                      onChange={(e) => setCategory(e.target.value)}
                      className="select w-full rounded-2xl border-0 bg-white text-sm text-[#1D1D1F] focus:outline-2 focus:outline-[#0B57D0]"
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
                      <label htmlFor="contact-name" className="mb-1.5 block text-xs font-medium text-[#5F6368]">
                        Your name
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Recruiter or security lead"
                        className="input w-full rounded-2xl border-0 bg-white text-sm text-[#1D1D1F] focus:outline-2 focus:outline-[#0B57D0]"
                      />
                    </div>
                    <div>
                      <label htmlFor="contact-email" className="mb-1.5 block text-xs font-medium text-[#5F6368]">
                        Email address
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="name@company.com"
                        className="input w-full rounded-2xl border-0 bg-white text-sm text-[#1D1D1F] focus:outline-2 focus:outline-[#0B57D0]"
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="contact-msg" className="mb-1.5 block text-xs font-medium text-[#5F6368]">
                      Message
                    </label>
                    <textarea
                      id="contact-msg"
                      rows={4}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Role details, VAPT assessment scope, or interview availability"
                      className="textarea w-full rounded-2xl border-0 bg-white text-sm text-[#1D1D1F] focus:outline-2 focus:outline-[#0B57D0]"
                    />
                  </div>

                  <motion.button
                    type="submit"
                    whileHover={{ y: -2, scale: 1.03 }}
                    whileTap={{ scale: 0.96 }}
                    transition={{ type: "spring", stiffness: 420, damping: 22 }}
                    className="rounded-full bg-[#0B57D0] px-7 py-3 text-sm font-medium text-white shadow-sm transition hover:bg-[#0842A0]"
                  >
                    Compose Email
                  </motion.button>
                </div>
              </form>
            </RevealInOut>
          </div>
        </div>
      </section>

      <footer className="no-print bg-[#F6F8FC] py-10 text-[#5F6368]">
        <div className="mx-auto flex w-full max-w-[1040px] flex-wrap items-center justify-between gap-4 px-6 text-xs">
          <div>
            <p className="font-semibold text-[#1D1D1F]">{PROFILE.displayName}</p>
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
              whileHover={{ y: -3, scale: 1.08 }}
              whileTap={{ scale: 0.94 }}
              className="rounded-full bg-white p-2.5 text-[#1D1D1F] transition hover:bg-[#D3E3FD] hover:text-[#0B57D0]"
            >
              <IconBrandGithub className="h-4 w-4" />
            </motion.a>
            <motion.a
              href={PROFILE.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              whileHover={{ y: -3, scale: 1.08 }}
              whileTap={{ scale: 0.94 }}
              className="rounded-full bg-white p-2.5 text-[#1D1D1F] transition hover:bg-[#D3E3FD] hover:text-[#0B57D0]"
            >
              <IconBrandLinkedin className="h-4 w-4" />
            </motion.a>
            <motion.a
              href="#hero"
              whileHover={{ y: -3, scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="inline-flex items-center gap-1 rounded-full bg-white px-4 py-2 font-medium text-[#1D1D1F] transition hover:bg-[#FFF0EB] hover:text-[#FF6D3F]"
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
