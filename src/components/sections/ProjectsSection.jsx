import { motion } from "framer-motion";
import { ChevronRight } from "lucide-react";
import { HoverCard, RevealInOut } from "../ui/MotionPrimitives";
import {
  ApiKeySvg,
  ChainDiagramSvg,
  PacketEyeSvg,
  VaptShieldSvg
} from "../graphics/StudioGraphics";
import { PROJECTS } from "../../data/portfolioData";
import { useSectionDark } from "../../lib/ThemeContext";

function ProjectCard({ project, icon: Icon, isDark, onOpenProject, className = "", horizontal = false, showDiagram = false }) {
  return (
    <HoverCard
      className={`flex flex-col justify-between rounded-[28px] p-7 sm:p-8 ${
        isDark ? "apple-bento-dark" : "apple-bento-light"
      } ${className}`}
    >
      <div className={horizontal ? "grid grid-cols-1 items-center gap-6 lg:grid-cols-12" : ""}>
        <div className={horizontal ? "lg:col-span-7" : ""}>
          <div className="mb-4 flex items-center justify-between gap-3">
            <span
              className={`rounded-full px-3 py-1 text-xs font-medium ${
                isDark ? "bg-white/[0.08] text-[#38BDF8]" : "bg-[#F5F7FC] text-[#0071E3]"
              }`}
            >
              {project.category}
            </span>
            {Icon && !horizontal && <Icon className="h-9 w-9" />}
          </div>

          <h3 className={`text-xl font-semibold tracking-tight sm:text-2xl ${isDark ? "text-[#F8FAFC]" : "text-[#1D1D1F]"}`}>
            {project.title}
          </h3>
          <p className={`mt-2.5 text-sm leading-relaxed ${isDark ? "text-[#BFDBFE]" : "text-[#6E6E73]"}`}>
            {project.summary}
          </p>

          {showDiagram && (
            <div
              className={`mt-6 rounded-[20px] border p-5 ${
                isDark ? "border-white/15 bg-[#0A2472]" : "border-black/[0.06] bg-[#F5F7FC]"
              }`}
            >
              <ChainDiagramSvg />
            </div>
          )}
        </div>

        {horizontal && Icon && (
          <div className="flex items-center justify-start lg:col-span-5 lg:justify-end">
            <div
              className={`flex items-center gap-4 rounded-2xl border px-5 py-4 ${
                isDark ? "border-white/12 bg-[#0A2472]" : "border-black/[0.06] bg-[#F5F7FC]"
              }`}
            >
              <Icon className="h-12 w-12 shrink-0" />
              <div className="text-xs">
                <p className={`font-semibold ${isDark ? "text-white" : "text-[#1D1D1F]"}`}>PCAP Stream Forensics</p>
                <p className={isDark ? "text-[#93C5FD]" : "text-[#6E6E73]"}>TCP · UDP · ARP · DNS</p>
              </div>
            </div>
          </div>
        )}
      </div>

      <div className="mt-6 flex flex-wrap items-center justify-between gap-4 pt-2">
        <div className="flex flex-wrap gap-2">
          {project.tags.map((tag) => (
            <motion.span
              key={tag}
              whileHover={{ scale: 1.04 }}
              className={`rounded-full px-3 py-1 text-xs font-medium ${
                isDark ? "bg-white/[0.08] text-[#BFDBFE]" : "bg-[#F5F7FC] text-[#1D1D1F]"
              }`}
            >
              {tag}
            </motion.span>
          ))}
        </div>

        <div className="flex items-center gap-4">
          {project.hasSimulator && (
            <motion.a
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              href="#simulator"
              className="rounded-full bg-[#0071E3] px-4 py-2 text-xs font-medium text-white transition hover:bg-[#0077ED]"
            >
              Launch Live Lab
            </motion.a>
          )}
          <motion.button
            type="button"
            whileHover={{ x: 2 }}
            onClick={() => onOpenProject(project)}
            className={`inline-flex items-center gap-0.5 text-xs font-medium hover:underline ${
              isDark ? "text-[#38BDF8]" : "text-[#0071E3]"
            }`}
          >
            <span>View details</span>
            <ChevronRight className="h-4 w-4" />
          </motion.button>
        </div>
      </div>
    </HoverCard>
  );
}

export default function ProjectsSection({ onOpenProject }) {
  const isDark = useSectionDark("light");
  const [featured, second, third, fourth] = PROJECTS;

  return (
    <section
      id="projects"
      className={`py-24 transition-colors duration-300 sm:py-28 ${
        isDark ? "bg-[#0A2472] text-[#F8FAFC]" : "bg-white text-[#1D1D1F]"
      }`}
    >
      <RevealInOut className="mx-auto w-full max-w-[1120px] px-6">
        <div className="mb-12 max-w-2xl text-left">
          <span
            className={`inline-block rounded-full border px-3.5 py-1 text-xs font-medium ${
              isDark
                ? "border-white/15 bg-[#123999] text-[#38BDF8]"
                : "border-black/[0.08] bg-[#F5F7FC] text-[#0071E3]"
            }`}
          >
            Selected Work
          </span>
          <h2
            className={`mt-4 text-3xl font-semibold tracking-[-0.025em] sm:text-4xl ${
              isDark ? "text-[#F8FAFC]" : "text-[#1D1D1F]"
            }`}
          >
            Featured Security Projects
          </h2>
          <p className={`mt-3 text-base ${isDark ? "text-[#BFDBFE]" : "text-[#6E6E73]"}`}>
            Clean, evidence-driven assessments across cryptographic integrity, web apps, REST APIs, and packet forensics.
          </p>
        </div>

        {/* Asymmetric 12-Column Apple Bento Mosaic */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          {featured && (
            <ProjectCard
              project={featured}
              isDark={isDark}
              onOpenProject={onOpenProject}
              showDiagram
              className="lg:col-span-7"
            />
          )}

          <div className="flex flex-col gap-6 lg:col-span-5">
            {second && (
              <ProjectCard
                project={second}
                icon={VaptShieldSvg}
                isDark={isDark}
                onOpenProject={onOpenProject}
                className="flex-1"
              />
            )}
            {third && (
              <ProjectCard
                project={third}
                icon={ApiKeySvg}
                isDark={isDark}
                onOpenProject={onOpenProject}
                className="flex-1"
              />
            )}
          </div>

          {fourth && (
            <ProjectCard
              project={fourth}
              icon={PacketEyeSvg}
              isDark={isDark}
              onOpenProject={onOpenProject}
              horizontal
              className="lg:col-span-12"
            />
          )}
        </div>
      </RevealInOut>
    </section>
  );
}
