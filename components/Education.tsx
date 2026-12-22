"use client";

import { motion } from "framer-motion";
import { GraduationCap, Calendar, MapPin } from "lucide-react";
import { EDUCATION } from "@/lib/constants";
import { fadeUp, staggerContainer, VIEWPORT_CONFIG } from "@/lib/animations";
import GlassCard from "@/components/ui/GlassCard";
import SectionHeading from "@/components/ui/SectionHeading";

export default function Education() {
  return (
    <section id="education" className="relative py-20 sm:py-24 lg:py-28">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Education"
          title="Academic"
          highlight="Journey"
          description="Strong computer science foundation highlighted by an 8.89 CGPA at Hindustan Institute of Technology and Science."
        />

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={VIEWPORT_CONFIG}
          className="relative pl-6 sm:pl-10"
        >
          <div
            aria-hidden="true"
            className="absolute bottom-2 left-[11px] top-2 w-[2px] rounded-full bg-gradient-to-b from-indigo-500 via-violet-500/70 to-cyan-400/40 sm:left-[15px]"
          />

          <div className="space-y-6">
            {EDUCATION.map((edu) => (
              <motion.div key={`${edu.institution}-${edu.period}`} variants={fadeUp} className="relative">
                <span
                  aria-hidden="true"
                  className={`absolute -left-[19px] top-7 h-3.5 w-3.5 rounded-full border-2 border-[#0B1120] sm:-left-[31px] ${
                    edu.highlight
                      ? "bg-cyan-400 shadow-[0_0_16px_rgba(6,182,212,0.9)]"
                      : "bg-indigo-400/70"
                  }`}
                />

                <GlassCard
                  glowColor={edu.highlight ? "cyan" : "indigo"}
                  className={`p-6 sm:p-7 ${
                    edu.highlight ? "border-indigo-400/35 bg-indigo-500/[0.06]" : ""
                  }`}
                >
                  <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                    <div className="flex items-start gap-4">
                      <div
                        className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border ${
                          edu.highlight
                            ? "border-cyan-400/35 bg-cyan-500/15 text-cyan-300"
                            : "border-white/10 bg-white/[0.05] text-indigo-300"
                        }`}
                        aria-hidden="true"
                      >
                        <GraduationCap className="h-5 w-5" />
                      </div>
                      <div>
                        <h3 className="text-lg font-bold text-white sm:text-xl">
                          {edu.institution}
                        </h3>
                        <p className="mt-1 text-sm font-medium text-indigo-200 sm:text-base">
                          {edu.degree}
                        </p>
                        <div className="mt-2 flex flex-wrap items-center gap-3 text-xs text-slate-400 sm:text-sm">
                          <span className="inline-flex items-center gap-1.5">
                            <Calendar className="h-3.5 w-3.5 text-violet-400" aria-hidden="true" />
                            {edu.period}
                          </span>
                          <span className="inline-flex items-center gap-1.5">
                            <MapPin className="h-3.5 w-3.5 text-cyan-400" aria-hidden="true" />
                            {edu.location}
                          </span>
                        </div>
                      </div>
                    </div>

                    <div className="shrink-0 sm:text-right">
                      <span className="block font-mono text-[11px] uppercase tracking-[0.16em] text-slate-400">
                        {edu.metricLabel}
                      </span>
                      <span
                        className={`text-2xl font-extrabold tracking-tight sm:text-3xl ${
                          edu.highlight ? "gradient-text" : "text-white"
                        }`}
                      >
                        {edu.metricValue}
                      </span>
                    </div>
                  </div>
                </GlassCard>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
