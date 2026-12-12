import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, Search, X } from "lucide-react";
import GooeyNav from "../reactbits/GooeyNav";
import { BrandLogoSvg } from "../graphics/StudioGraphics";
import { PROFILE } from "../../data/portfolioData";

const NAV_ITEMS = [
  { href: "#about", label: "About" },
  { href: "#projects", label: "Projects" },
  { href: "#simulator", label: "SHA-256 Lab" },
  { href: "#skills", label: "Skills" },
  { href: "#experience", label: "Experience" },
  { href: "#contact", label: "Contact" }
];

export default function Navbar({ onOpenPalette, onOpenResume }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeId, setActiveId] = useState("#about");

  useEffect(() => {
    const sections = Array.from(document.querySelectorAll("main section[id]"));
    if (!("IntersectionObserver" in window) || !sections.length) return;
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && entry.target.id !== "hero") {
            setActiveId(`#${entry.target.id}`);
          }
        });
      },
      { rootMargin: "-28% 0px -60% 0px", threshold: 0.05 }
    );
    sections.forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, []);

  return (
    <header className="no-print sticky top-0 z-40 border-b border-black/[0.06] bg-white/85 backdrop-blur-xl">
      <div className="navbar mx-auto min-h-16 w-full max-w-[1120px] justify-between gap-4 px-6">
        <a
          href="#hero"
          className="inline-flex items-center gap-2.5 text-sm font-semibold tracking-tight text-[#111827]"
        >
          <BrandLogoSvg />
          <span>{PROFILE.displayName}</span>
        </a>

        {/* React Bits GooeyNav + Scroll-Spy */}
        <nav className="hidden lg:flex" aria-label="Primary navigation">
          <GooeyNav
            items={NAV_ITEMS}
            activeHref={activeId}
            onSelect={(href) => setActiveId(href)}
          />
        </nav>

        <div className="flex items-center gap-2.5">
          <motion.button
            type="button"
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.96 }}
            onClick={onOpenPalette}
            aria-label="Open quick jump search"
            className="btn btn-sm h-9 rounded-full border border-[#0B57D0]/15 bg-[#F6F8FC] px-3.5 text-xs font-medium text-[#111827] hover:border-[#0B57D0]/30 hover:bg-[#D3E3FD]"
          >
            <Search className="h-3.5 w-3.5 text-[#0B57D0]" />
            <span className="hidden sm:inline">Search</span>
            <kbd className="kbd kbd-xs border-0 bg-white font-mono text-[10px] text-[#4B5563]">⌘K</kbd>
          </motion.button>

          <motion.button
            type="button"
            whileHover={{ y: -1 }}
            whileTap={{ y: 2 }}
            onClick={onOpenResume}
            className="btn btn-sm hidden h-9 rounded-full border-0 bg-[#0B57D0] px-4 text-xs font-semibold text-white shadow-[0_3px_0_#0842A0] transition-all hover:bg-[#0842A0] active:translate-y-0.5 active:shadow-none sm:inline-flex"
          >
            ATS Resume
          </motion.button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="btn btn-sm btn-circle border-0 bg-[#F6F8FC] text-[#111827] lg:hidden"
            aria-expanded={mobileOpen}
            aria-label="Toggle mobile navigation"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.nav
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.22 }}
            aria-label="Mobile navigation"
            className="overflow-hidden border-t border-black/[0.06] bg-white px-6 py-4 lg:hidden"
          >
            <ul className="divide-y divide-black/[0.06]">
              {NAV_ITEMS.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    onClick={() => {
                      setActiveId(item.href);
                      setMobileOpen(false);
                    }}
                    className={`block py-3 text-sm font-medium transition-colors ${
                      activeId === item.href
                        ? "text-[#0B57D0]"
                        : "text-[#111827] hover:text-[#0B57D0]"
                    }`}
                  >
                    {item.label}
                  </a>
                </li>
              ))}
              <li className="pt-3">
                <button
                  type="button"
                  onClick={() => {
                    setMobileOpen(false);
                    onOpenResume();
                  }}
                  className="btn btn-primary w-full rounded-full text-xs font-semibold"
                >
                  View / Print ATS Resume
                </button>
              </li>
            </ul>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
