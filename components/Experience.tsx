"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { motion } from "framer-motion";
import { Briefcase, Calendar, MapPin, CheckCircle2 } from "lucide-react";
import { EXPERIENCES } from "@/lib/constants";
import { fadeUp, VIEWPORT_CONFIG } from "@/lib/animations";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import GlassCard from "@/components/ui/GlassCard";
import SectionHeading from "@/components/ui/SectionHeading";

gsap.registerPlugin(ScrollTrigger);

const DOT_STYLES = {
  indigo: "bg-indigo-400 shadow-[0_0_16px_rgba(99,102,241,0.85)]",
  violet: "bg-violet-400 shadow-[0_0_16px_rgba(139,92,246,0.85)]",
  cyan: "bg-cyan-400 shadow-[0_0_16px_rgba(6,182,212,0.85)]",
};

export default function Experience() {
  const timelineRef = useRef<HTMLDivElement>(null);
  const progressLineRef = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();

  useEffect(() => {
    if (reduced || !timelineRef.current || !progressLineRef.current) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        progressLineRef.current,
        { scaleY: 0 },
        {
          scaleY: 1,
          ease: "none",
          scrollTrigger: {
            trigger: timelineRef.current,
            start: "top 75%",
            end: "bottom 65%",
            scrub: 0.6,
          },
        }
      );
    }, timelineRef);

    return () => ctx.revert();
  }, [reduced]);

  return (
    <section id="experience" className="relative py-20 sm:py-24 lg:py-28">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-24 top-1/3 h-[400px] w-[400px] rounded-full bg-indigo-600/12 blur-[120px]"
      />
      <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Experience"
          title="Professional"
          highlight="Timeline"
          description="Four internship roles across full-stack, Java backend, React frontend, and Python automation engineering."
        />

        <div ref={timelineRef} className="relative pl-6 sm:pl-10">
          {/* Background vertical rail */}
          <div
            aria-hidden="true"
            className="absolute bottom-2 left-[11px] top-2 w-[2px] rounded-full bg-white/[0.08] sm:left-[15px]"
          />
          {/* Animated gradient scroll progress rail */}
          <div
            ref={progressLineRef}
            aria-hidden="true"
            className="absolute bottom-2 left-[11px] top-2 w-[2px] origin-top rounded-full bg-gradient-to-b from-indigo-500 via-violet-500 to-cyan-400 sm:left-[15px]"
          />

          <div className="space-y-8 sm:space-y-10">
            {EXPERIENCES.map((exp, idx) => (
              <motion.article
                key={exp.id}
                variants={fadeUp}
                initial="hidden"
                whileInView="visible"
                viewport={VIEWPORT_CONFIG}
                transition={{ delay: idx * 0.05 }}
                className="relative"
              >
                {/* Timeline node dot */}
                <span
                  aria-hidden="true"
                  className={`absolute -left-[19px] top-7 h-3.5 w-3.5 rounded-full border-2 border-[#0B1120] sm:-left-[31px] ${DOT_STYLES[exp.accent]}`}
                />

                <GlassCard glowColor={exp.accent} className="p-6 sm:p-8">
                  <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                    <div>
                      <div className="mb-2 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.05] px-3 py-1 font-mono text-[11px] text-cyan-300">
                        <Briefcase className="h-3 w-3" aria-hidden="true" />
                        {exp.badge}
                      </div>
                      <h3 className="text-xl font-bold tracking-tight text-white sm:text-2xl">
                        {exp.role}
                      </h3>
                      <p className="mt-1 text-base font-semibold text-indigo-300">
                        {exp.company}
                      </p>
                    </div>

                    <div className="flex flex-col gap-1.5 text-xs text-slate-400 sm:items-end sm:text-sm">
                      <span className="inline-flex items-center gap-1.5 font-mono text-slate-300">
                        <Calendar className="h-3.5 w-3.5 text-violet-400" aria-hidden="true" />
                        {exp.period}
                      </span>
                      <span className="inline-flex items-center gap-1.5">
                        <MapPin className="h-3.5 w-3.5 text-cyan-400" aria-hidden="true" />
                        {exp.location}
                      </span>
                    </div>
                  </div>

                  <ul className="mt-5 space-y-2.5 text-sm leading-relaxed text-slate-300 sm:text-[15px]">
                    {exp.responsibilities.map((item, i) => (
                      <li key={i} className="flex items-start gap-2.5">
                        <CheckCircle2
                          className="mt-0.5 h-4 w-4 shrink-0 text-cyan-400/80"
                          aria-hidden="true"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-6 flex flex-wrap gap-2 border-t border-white/[0.08] pt-4">
                    {exp.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-lg border border-white/[0.08] bg-white/[0.03] px-2.5 py-1 font-mono text-[11px] font-medium text-slate-300"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </GlassCard>
              </motion.article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
