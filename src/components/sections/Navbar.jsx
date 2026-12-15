import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Contrast, Menu, Moon, Search, Sun, X } from "lucide-react";
import { BrandLogoSvg } from "../graphics/StudioGraphics";
import { useThemeMode } from "../../lib/ThemeContext";
import { PROFILE } from "../../data/portfolioData";

const NAV_ITEMS = [
  { href: "#about", label: "About" },
  { href: "#projects", label: "Projects" },
  { href: "#simulator", label: "SHA-256 Lab" },
  { href: "#skills", label: "Skills" },
  { href: "#experience", label: "Experience" },
  { href: "#contact", label: "Contact" }
];

const THEME_LABELS = {
  keynote: { label: "Keynote", icon: Contrast },
  dark: { label: "Dark", icon: Moon },
  light: { label: "Light", icon: Sun }
};

export default function Navbar({ onOpenPalette, onOpenResume }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeId, setActiveId] = useState("#about");
  const { themeMode, cycleTheme } = useThemeMode();
  const isLight = themeMode === "light";
  const ThemeIcon = THEME_LABELS[themeMode]?.icon ?? Contrast;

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
    <header
      className={`no-print sticky top-0 z-40 border-b backdrop-blur-xl backdrop-saturate-[180%] transition-colors duration-300 ${
        isLight
          ? "border-black/[0.08] bg-white/85 text-[#1D1D1F]"
          : "border-white/[0.14] bg-[#0A2472]/88 text-[#F8FAFC]"
      }`}
    >
      <div className="mx-auto flex h-12 w-full max-w-[1080px] items-center justify-between gap-4 px-5">
        <a
          href="#hero"
          className="inline-flex items-center gap-2 text-[13px] font-semibold tracking-tight"
        >
          <BrandLogoSvg />
          <span>{PROFILE.displayName}</span>
        </a>

        {/* Clean Apple Global Nav Links */}
        <nav className="hidden items-center gap-1 lg:flex" aria-label="Primary navigation">
          {NAV_ITEMS.map((item) => {
            const active = activeId === item.href;
            return (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setActiveId(item.href)}
                className={`relative rounded-full px-3 py-1 text-xs font-normal tracking-tight transition-colors ${
                  active
                    ? isLight
                      ? "font-medium text-[#1D1D1F]"
                      : "font-medium text-white"
                    : isLight
                      ? "text-[#6E6E73] hover:text-[#1D1D1F]"
                      : "text-[#BFDBFE] hover:text-white"
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="apple-nav-pill"
                    transition={{ type: "spring", stiffness: 420, damping: 34 }}
                    className={`absolute inset-0 -z-10 rounded-full ${
                      isLight ? "bg-black/[0.06]" : "bg-white/[0.1]"
                    }`}
                  />
                )}
                {item.label}
              </a>
            );
          })}
        </nav>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={cycleTheme}
            title={`Theme: ${THEME_LABELS[themeMode].label} (click to switch)`}
            aria-label={`Switch theme mode, current: ${THEME_LABELS[themeMode].label}`}
            className={`inline-flex h-7 items-center gap-1.5 rounded-full border px-2.5 text-[11px] font-medium transition ${
              isLight
                ? "border-black/10 bg-[#F5F5F7] text-[#1D1D1F] hover:bg-[#E8E8ED]"
                : "border-white/15 bg-white/[0.07] text-[#F5F5F7] hover:bg-white/[0.14]"
            }`}
          >
            <ThemeIcon className="h-3 w-3 text-[#2997FF]" />
            <span className="hidden sm:inline">{THEME_LABELS[themeMode].label}</span>
          </button>

          <button
            type="button"
            onClick={onOpenPalette}
            aria-label="Open Spotlight search"
            className={`inline-flex h-7 items-center gap-1.5 rounded-full border px-2.5 text-[11px] font-medium transition ${
              isLight
                ? "border-black/10 bg-[#F5F5F7] text-[#1D1D1F] hover:bg-[#E8E8ED]"
                : "border-white/15 bg-white/[0.07] text-[#F5F5F7] hover:bg-white/[0.14]"
            }`}
          >
            <Search className="h-3 w-3 opacity-75" />
            <kbd className="font-mono text-[10px] opacity-70">⌘K</kbd>
          </button>

          <button
            type="button"
            onClick={onOpenResume}
            className="hidden h-7 items-center rounded-full bg-[#0071E3] px-3.5 text-[11px] font-medium text-white transition hover:bg-[#0077ED] sm:inline-flex"
          >
            ATS Resume
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className={`inline-flex h-7 w-7 items-center justify-center rounded-full lg:hidden ${
              isLight ? "bg-[#F5F5F7] text-[#1D1D1F]" : "bg-white/10 text-white"
            }`}
            aria-expanded={mobileOpen}
            aria-label="Toggle mobile navigation"
          >
            {mobileOpen ? <X className="h-3.5 w-3.5" /> : <Menu className="h-3.5 w-3.5" />}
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
            className={`overflow-hidden border-t px-6 py-4 lg:hidden ${
              isLight
                ? "border-black/[0.08] bg-white/95 text-[#1D1D1F]"
                : "border-white/15 bg-[#0A2472]/95 text-[#F8FAFC]"
            }`}
          >
            <ul className={`divide-y ${isLight ? "divide-black/[0.08]" : "divide-white/10"}`}>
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
                        ? "text-[#0071E3]"
                        : isLight
                          ? "text-[#1D1D1F]"
                          : "text-[#F5F5F7]"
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
                  className="w-full rounded-full bg-[#0071E3] py-2.5 text-xs font-medium text-white"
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
