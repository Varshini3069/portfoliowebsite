"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowUpRight,
  CheckCircle2,
  ExternalLink,
  X,
  Clock,
} from "lucide-react";
import { PROJECTS, type ProjectItem } from "@/lib/constants";
import { fadeUp, staggerContainer, VIEWPORT_CONFIG } from "@/lib/animations";
import GlassCard from "@/components/ui/GlassCard";
import SectionHeading from "@/components/ui/SectionHeading";
import ProjectPreview from "@/components/ui/ProjectPreviews";
import { GitHubIcon } from "@/components/ui/BrandIcons";

export default function Projects() {
  const [selected, setSelected] = useState<ProjectItem | null>(null);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelected(null);
    };
    if (selected) {
      document.body.style.overflow = "hidden";
      window.addEventListener("keydown", onKeyDown);
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [selected]);

  return (
    <section id="projects" className="relative py-20 sm:py-24 lg:py-28">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-10 top-1/3 h-[420px] w-[420px] rounded-full bg-cyan-500/10 blur-[130px]"
      />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Featured Projects"
          title="Crafted Software"
          highlight="Projects"
          description="Three completed projects spanning AI/NLP accessibility, responsive API dashboards, and Java OOP systems — plus one slot reserved for upcoming work."
        />

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={VIEWPORT_CONFIG}
          className="grid grid-cols-1 gap-6 lg:grid-cols-2"
        >
          {PROJECTS.map((project, idx) => (
            <motion.article key={project.id} variants={fadeUp} className="flex">
              <GlassCard
                tilt={!project.isReserved}
                glowColor={
                  idx === 0 ? "indigo" : idx === 1 ? "cyan" : idx === 2 ? "violet" : "indigo"
                }
                className={`flex w-full flex-col p-5 sm:p-6 ${
                  project.isReserved ? "border-dashed border-white/20 bg-white/[0.025]" : ""
                }`}
              >
                {/* Interactive visual mockup preview */}
                <div className="h-52 w-full sm:h-56">
                  <ProjectPreview variant={project.variant} />
                </div>

                {/* Metadata & Content */}
                <div className="mt-5 flex flex-1 flex-col">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-xs font-medium tracking-[0.14em] text-indigo-300 uppercase">
                      Project {project.number}
                    </span>
                    <span className="rounded-full border border-white/10 bg-white/[0.04] px-2.5 py-0.5 text-[11px] text-slate-300">
                      {project.category}
                    </span>
                  </div>

                  <h3 className="mt-3 text-xl font-bold leading-snug text-white">
                    {project.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-slate-400 sm:text-[15px]">
                    {project.description}
                  </p>

                  {/* Key feature highlights (concise preview on card) */}
                  <ul className="mt-4 space-y-1.5 text-xs text-slate-300 sm:text-sm">
                    {project.features.slice(0, 3).map((feat) => (
                      <li key={feat} className="flex items-center gap-2">
                        <CheckCircle2
                          className={`h-3.5 w-3.5 shrink-0 ${
                            project.isReserved ? "text-slate-500" : "text-cyan-400"
                          }`}
                          aria-hidden="true"
                        />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>

                  {/* Tech badges */}
                  <div className="mt-5 flex flex-wrap gap-1.5">
                    {project.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-lg border border-indigo-400/20 bg-indigo-500/[0.08] px-2.5 py-1 font-mono text-[11px] font-medium text-indigo-200"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  {/* Action footer */}
                  <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-white/[0.08] pt-4">
                    {project.isReserved ? (
                      <span className="inline-flex items-center gap-1.5 font-mono text-xs text-slate-400">
                        <Clock className="h-3.5 w-3.5 text-indigo-300" aria-hidden="true" />
                        Reserved for future release
                      </span>
                    ) : (
                      <button
                        type="button"
                        onClick={() => setSelected(project)}
                        className="inline-flex items-center gap-1.5 text-sm font-semibold text-cyan-300 transition hover:text-white"
                      >
                        View Key Features
                        <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                      </button>
                    )}

                    <div className="flex items-center gap-2">
                      {project.githubUrl ? (
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 rounded-lg border border-white/15 bg-white/[0.05] px-3 py-1.5 text-xs font-medium text-slate-200 transition hover:border-white/30 hover:text-white"
                        >
                          <GitHubIcon className="h-3.5 w-3.5" />
                          GitHub
                        </a>
                      ) : null}
                      {project.liveDemoUrl ? (
                        <a
                          href={project.liveDemoUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 rounded-lg border border-cyan-400/30 bg-cyan-500/10 px-3 py-1.5 text-xs font-medium text-cyan-200 transition hover:bg-cyan-500/20"
                        >
                          <ExternalLink className="h-3.5 w-3.5" />
                          Live Demo
                        </a>
                      ) : null}
                      {!project.isReserved && !project.githubUrl && !project.liveDemoUrl ? (
                        <span className="font-mono text-[11px] text-slate-500">
                          {project.features.length} features
                        </span>
                      ) : null}
                    </div>
                  </div>
                </div>
              </GlassCard>
            </motion.article>
          ))}
        </motion.div>
      </div>

      {/* Project Detail Modal */}
      <AnimatePresence>
        {selected ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelected(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-md"
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-modal-title"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94, y: 16 }}
              transition={{ duration: 0.25 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-h-[88vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-white/15 bg-[#0F172A]/95 p-6 shadow-2xl sm:p-8"
            >
              <button
                type="button"
                onClick={() => setSelected(null)}
                aria-label="Close project details"
                className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-xl border border-white/10 bg-white/[0.05] text-slate-300 transition hover:border-white/25 hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>

              <span className="font-mono text-xs font-medium tracking-[0.16em] text-cyan-300 uppercase">
                Project {selected.number} · {selected.category}
              </span>
              <h3
                id="project-modal-title"
                className="mt-2 pr-8 text-2xl font-bold text-white"
              >
                {selected.title}
              </h3>

              <div className="mt-5 h-52 w-full">
                <ProjectPreview variant={selected.variant} />
              </div>

              <p className="mt-5 text-sm leading-relaxed text-slate-300 sm:text-base">
                {selected.description}
              </p>

              <h4 className="mt-6 text-xs font-semibold uppercase tracking-[0.16em] text-slate-400 font-mono">
                Key Features
              </h4>
              <ul className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-2">
                {selected.features.map((feat) => (
                  <li
                    key={feat}
                    className="flex items-start gap-2 rounded-xl border border-white/[0.07] bg-white/[0.03] px-3 py-2 text-sm text-slate-200"
                  >
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-cyan-400" />
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>

              <h4 className="mt-6 text-xs font-semibold uppercase tracking-[0.16em] text-slate-400 font-mono">
                Technology Stack
              </h4>
              <div className="mt-3 flex flex-wrap gap-2">
                {selected.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-lg border border-indigo-400/25 bg-indigo-500/10 px-3 py-1 font-mono text-xs text-indigo-200"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </motion.div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </section>
  );
}
