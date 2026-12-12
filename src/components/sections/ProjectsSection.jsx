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

const CARD_STYLES = [
  { bg: "bg-[#D3E3FD]/55", badge: "bg-white text-[#0B57D0]", icon: null },
  { bg: "bg-[#FFF0EB]", badge: "bg-white text-[#FF6D3F]", icon: VaptShieldSvg },
  { bg: "bg-[#F6F8FC]", badge: "bg-white text-[#0B57D0]", icon: ApiKeySvg },
  { bg: "bg-[#FFF0EB]/75", badge: "bg-white text-[#FF6D3F]", icon: PacketEyeSvg }
];

export default function ProjectsSection({ onOpenProject }) {
  return (
    <section id="projects" className="bg-white py-24 sm:py-28">
      <RevealInOut className="mx-auto w-full max-w-[1040px] px-6">
        <div className="mx-auto mb-14 max-w-2xl text-center">
          <span className="inline-block rounded-full bg-[#D3E3FD] px-3.5 py-1 text-xs font-semibold text-[#0B57D0]">
            Selected Work
          </span>
          <h2 className="mt-4 text-3xl font-semibold tracking-[-0.025em] text-[#111827] sm:text-4xl">
            Featured Security Projects
          </h2>
          <p className="mt-3 text-base text-[#4B5563]">
            Clean, evidence-driven assessments across cryptographic integrity, web apps, REST APIs, and packet forensics.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {PROJECTS.map((project, idx) => {
            const tone = CARD_STYLES[idx % CARD_STYLES.length];
            const Icon = tone.icon;

            return (
              <HoverCard
                key={project.id}
                delay={idx * 0.06}
                className={`flex flex-col justify-between rounded-[32px] p-8 ${tone.bg} ${
                  idx === 0 ? "md:col-span-2" : ""
                }`}
              >
                <div className={idx === 0 ? "grid grid-cols-1 items-center gap-8 lg:grid-cols-12" : ""}>
                  <div className={idx === 0 ? "lg:col-span-6" : ""}>
                    <div className="mb-4 flex items-center justify-between gap-3">
                      <span className={`rounded-full px-3 py-1 text-xs font-semibold ${tone.badge}`}>
                        {project.category}
                      </span>
                      {Icon && <Icon className="h-9 w-9" />}
                    </div>

                    <h3 className="text-xl font-semibold tracking-tight text-[#111827] sm:text-2xl">
                      {project.title}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-[#4B5563]">
                      {project.summary}
                    </p>
                  </div>

                  {idx === 0 && (
                    <div className="rounded-[24px] bg-white p-6 lg:col-span-6">
                      <ChainDiagramSvg />
                    </div>
                  )}
                </div>

                <div className="mt-7 flex flex-wrap items-center justify-between gap-4 pt-2">
                  <div className="flex flex-wrap gap-2">
                    {project.tags.map((tag) => (
                      <motion.span
                        key={tag}
                        whileHover={{ scale: 1.06 }}
                        className="rounded-full bg-white px-3 py-1 text-xs font-medium text-[#111827]"
                      >
                        {tag}
                      </motion.span>
                    ))}
                  </div>

                  <div className="flex items-center gap-4">
                    {project.hasSimulator && (
                      <motion.a
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.96 }}
                        href="#simulator"
                        className="rounded-full bg-[#0B57D0] px-4 py-2 text-xs font-medium text-white transition hover:bg-[#0842a0]"
                      >
                        Launch Live Lab
                      </motion.a>
                    )}
                    <motion.button
                      type="button"
                      whileHover={{ x: 3 }}
                      onClick={() => onOpenProject(project)}
                      className="inline-flex items-center gap-0.5 text-xs font-semibold text-[#0B57D0] hover:underline"
                    >
                      <span>View details</span>
                      <ChevronRight className="h-4 w-4" />
                    </motion.button>
                  </div>
                </div>
              </HoverCard>
            );
          })}
        </div>
      </RevealInOut>
    </section>
  );
}
