import { lazy, Suspense, useCallback, useState } from "react";
import { MotionConfig } from "framer-motion";
import { Toaster, toast } from "sonner";
import Navbar from "./components/sections/Navbar";
import HeroSection from "./components/sections/HeroSection";
import CommandPalette from "./components/ui/CommandPalette";
import ProjectModal from "./components/modals/ProjectModal";
import AtsResumeModal from "./components/modals/AtsResumeModal";
import SecurityLoader from "./components/ui/SecurityLoader";
import { ScrollProgressBar } from "./components/ui/MotionPrimitives";
import { ThemeProvider, useThemeMode } from "./lib/ThemeContext";
import { PROFILE } from "./data/portfolioData";

// Adjust minimum preloader display duration (in milliseconds)
const MIN_LOADER_DURATION_MS = 1400;

const AboutSection = lazy(() => import("./components/sections/AboutSection"));
const ProjectsSection = lazy(() => import("./components/sections/ProjectsSection"));
const Sha256Lab = lazy(() => import("./components/sections/Sha256Lab"));
const SkillsSection = lazy(() => import("./components/sections/SkillsSection"));
const ExperienceCertsSection = lazy(() => import("./components/sections/ExperienceCertsSection"));
const ContactFooterSection = lazy(() => import("./components/sections/ContactFooterSection"));

function SectionFallback() {
  return (
    <div className="mx-auto w-full max-w-[1040px] px-6 py-16">
      <div className="h-40 w-full rounded-[28px] border border-white/15 bg-[#0E328C]" />
    </div>
  );
}

function AppShell() {
  const [isLoading, setIsLoading] = useState(true);
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [selectedProject, setSelectedProject] = useState(null);
  const [resumeOpen, setResumeOpen] = useState(false);
  const { themeMode } = useThemeMode();

  const handleCopyEmail = useCallback(async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      toast.success(`Copied ${PROFILE.email}`);
    } catch {
      window.location.href = `mailto:${PROFILE.email}`;
    }
  }, []);

  const isLightRoot = themeMode === "light";

  return (
    <MotionConfig reducedMotion="user">
      <SecurityLoader
        isLoading={isLoading}
        minDurationMs={MIN_LOADER_DURATION_MS}
        onComplete={() => setIsLoading(false)}
      />
      <div
        className={`min-h-screen transition-colors duration-300 ${
          isLightRoot ? "bg-[#F5F7FC] text-[#1D1D1F]" : "bg-[#0A2472] text-[#F8FAFC]"
        }`}
      >
        <ScrollProgressBar />
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:rounded-full focus:bg-[#0071E3] focus:px-4 focus:py-2 focus:text-xs focus:font-medium focus:text-white"
        >
          Skip to main content
        </a>

        <Navbar
          onOpenPalette={() => setPaletteOpen(true)}
          onOpenResume={() => setResumeOpen(true)}
        />

        <main id="main-content" className="no-print">
          <HeroSection onOpenResume={() => setResumeOpen(true)} />

          <Suspense fallback={<SectionFallback />}>
            <AboutSection />
            <ProjectsSection onOpenProject={(p) => setSelectedProject(p)} />
            <Sha256Lab />
            <SkillsSection />
            <ExperienceCertsSection />
            <ContactFooterSection onOpenResume={() => setResumeOpen(true)} />
          </Suspense>
        </main>

        <CommandPalette
          open={paletteOpen}
          onOpenChange={setPaletteOpen}
          onSelectProject={(p) => setSelectedProject(p)}
          onOpenResume={() => setResumeOpen(true)}
          onCopyEmail={handleCopyEmail}
        />

        <ProjectModal
          project={selectedProject}
          onClose={() => setSelectedProject(null)}
        />

        <AtsResumeModal
          open={resumeOpen}
          onClose={() => setResumeOpen(false)}
        />

        <Toaster theme={isLightRoot ? "light" : "dark"} position="bottom-right" richColors />
      </div>
    </MotionConfig>
  );
}

export default function App() {
  return (
    <ThemeProvider>
      <AppShell />
    </ThemeProvider>
  );
}
