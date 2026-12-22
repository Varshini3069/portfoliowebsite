"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  Code2,
  Layout,
  Server,
  Database,
  Wrench,
  Cpu,
} from "lucide-react";
import { SKILL_CATEGORIES, type SkillCategory } from "@/lib/constants";
import { fadeUp, staggerContainer, VIEWPORT_CONFIG } from "@/lib/animations";
import GlassCard from "@/components/ui/GlassCard";
import SectionHeading from "@/components/ui/SectionHeading";
import { cn } from "@/lib/utils";

const CATEGORY_ICONS: Record<SkillCategory["id"], React.ReactNode> = {
  languages: <Code2 className="h-5 w-5" />,
  frontend: <Layout className="h-5 w-5" />,
  backend: <Server className="h-5 w-5" />,
  databases: <Database className="h-5 w-5" />,
  tools: <Wrench className="h-5 w-5" />,
  additional: <Cpu className="h-5 w-5" />,
};

const ACCENT_STYLES: Record<SkillCategory["accent"], string> = {
  indigo: "bg-indigo-500/15 text-indigo-300 border-indigo-400/25",
  violet: "bg-violet-500/15 text-violet-300 border-violet-400/25",
  cyan: "bg-cyan-500/15 text-cyan-300 border-cyan-400/25",
};

export default function Skills() {
  const [activeTooltip, setActiveTooltip] = useState<string | null>(null);

  return (
    <section id="skills" className="relative py-20 sm:py-24 lg:py-28">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-0 top-1/2 h-[380px] w-[380px] -translate-y-1/2 rounded-full bg-violet-600/10 blur-[120px]"
      />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Technical Skills"
          title="Tools & Technologies"
          highlight="I Work With"
          description="Grounded in hands-on internships, academic coursework, and full-stack software projects — organized cleanly by domain."
        />

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={VIEWPORT_CONFIG}
          className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3"
        >
          {SKILL_CATEGORIES.map((category) => (
            <motion.div key={category.id} variants={fadeUp} className="flex">
              <GlassCard
                glowColor={category.accent}
                className="flex w-full flex-col p-6 sm:p-7"
              >
                <div className="flex items-start gap-4">
                  <div
                    className={cn(
                      "flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border",
                      ACCENT_STYLES[category.accent]
                    )}
                    aria-hidden="true"
                  >
                    {CATEGORY_ICONS[category.id]}
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-white">
                      {category.title}
                    </h3>
                    <p className="mt-1 text-sm leading-relaxed text-slate-400">
                      {category.description}
                    </p>
                  </div>
                </div>

                <div className="mt-6 flex flex-wrap gap-2">
                  {category.skills.map((skill) => {
                    const key = `${category.id}-${skill.name}`;
                    const isOpen = activeTooltip === key;
                    return (
                      <div
                        key={key}
                        className="relative"
                        onMouseEnter={() => setActiveTooltip(key)}
                        onMouseLeave={() => setActiveTooltip(null)}
                      >
                        <button
                          type="button"
                          onFocus={() => setActiveTooltip(key)}
                          onBlur={() => setActiveTooltip(null)}
                          onClick={() =>
                            setActiveTooltip((prev) => (prev === key ? null : key))
                          }
                          aria-describedby={isOpen ? `tip-${key}` : undefined}
                          className="rounded-lg border border-white/[0.1] bg-white/[0.04] px-3 py-1.5 text-xs font-medium text-slate-200 transition hover:border-cyan-400/40 hover:bg-white/[0.09] hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
                        >
                          {skill.name}
                        </button>

                        {isOpen ? (
                          <div
                            id={`tip-${key}`}
                            role="tooltip"
                            className="pointer-events-none absolute bottom-full left-1/2 z-30 mb-2 w-56 -translate-x-1/2 rounded-xl border border-white/15 bg-[#0F172A]/95 px-3 py-2 text-center text-[11px] leading-snug text-slate-200 shadow-2xl backdrop-blur-xl"
                          >
                            {skill.tooltip}
                            <span
                              aria-hidden="true"
                              className="absolute left-1/2 top-full -translate-x-1/2 border-4 border-transparent border-t-[#0F172A]/95"
                            />
                          </div>
                        ) : null}
                      </div>
                    );
                  })}
                </div>
              </GlassCard>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
