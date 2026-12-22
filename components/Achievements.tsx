"use client";

import { motion } from "framer-motion";
import { Award, BookOpen, Cloud, Sparkles, Trophy } from "lucide-react";
import { ACHIEVEMENTS, type AchievementItem } from "@/lib/constants";
import { fadeUp, staggerContainer, VIEWPORT_CONFIG } from "@/lib/animations";
import GlassCard from "@/components/ui/GlassCard";
import SectionHeading from "@/components/ui/SectionHeading";

const ICON_MAP: Record<AchievementItem["icon"], React.ReactNode> = {
  trophy: <Trophy className="h-5 w-5 text-amber-300" />,
  book: <BookOpen className="h-5 w-5 text-violet-300" />,
  sparkles: <Sparkles className="h-5 w-5 text-cyan-300" />,
  cloud: <Cloud className="h-5 w-5 text-sky-300" />,
  award: <Award className="h-5 w-5 text-indigo-300" />,
};

export default function Achievements() {
  const academic = ACHIEVEMENTS.filter((a) => a.category === "academic");
  const technical = ACHIEVEMENTS.filter((a) => a.category === "technical");

  return (
    <section id="achievements" className="relative py-20 sm:py-24 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Achievements & Leadership"
          title="Recognition &"
          highlight="Impact"
          description="Academic honors, student leadership roles, cloud certification, and technical competition awards."
        />

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
          {/* Academic Achievements */}
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={VIEWPORT_CONFIG}
          >
            <h3 className="mb-4 flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-[0.18em] text-indigo-300">
              <span className="h-1.5 w-1.5 rounded-full bg-indigo-400" aria-hidden="true" />
              Academic Achievements
            </h3>
            <div className="space-y-4">
              {academic.map((item) => (
                <motion.div key={item.title} variants={fadeUp}>
                  <GlassCard glowColor="violet" className="p-5 sm:p-6">
                    <div className="flex items-start gap-4">
                      <div
                        className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-white/[0.06]"
                        aria-hidden="true"
                      >
                        {ICON_MAP[item.icon]}
                      </div>
                      <div className="flex-1">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <h4 className="text-base font-semibold text-white">
                            {item.title}
                          </h4>
                          {item.year ? (
                            <span className="rounded-full border border-white/10 bg-white/[0.04] px-2.5 py-0.5 font-mono text-[11px] text-slate-300">
                              {item.year}
                            </span>
                          ) : null}
                        </div>
                        <p className="mt-1.5 text-sm leading-relaxed text-slate-400">
                          {item.subtitle}
                        </p>
                      </div>
                    </div>
                  </GlassCard>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Technical Achievements */}
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={VIEWPORT_CONFIG}
          >
            <h3 className="mb-4 flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-[0.18em] text-cyan-300">
              <span className="h-1.5 w-1.5 rounded-full bg-cyan-400" aria-hidden="true" />
              Technical Achievements
            </h3>
            <div className="space-y-4">
              {technical.map((item) => (
                <motion.div key={item.title} variants={fadeUp}>
                  <GlassCard glowColor="cyan" className="p-5 sm:p-6">
                    <div className="flex items-start gap-4">
                      <div
                        className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-white/[0.06]"
                        aria-hidden="true"
                      >
                        {ICON_MAP[item.icon]}
                      </div>
                      <div className="flex-1">
                        <h4 className="text-base font-semibold text-white">
                          {item.title}
                        </h4>
                        <p className="mt-1.5 text-sm leading-relaxed text-slate-400">
                          {item.subtitle}
                        </p>
                      </div>
                    </div>
                  </GlassCard>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
