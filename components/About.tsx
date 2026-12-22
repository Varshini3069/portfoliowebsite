"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { ABOUT_STATS, PROFILE, type StatItem } from "@/lib/constants";
import { fadeUp, staggerContainer, VIEWPORT_CONFIG } from "@/lib/animations";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import GlassCard from "@/components/ui/GlassCard";
import SectionHeading from "@/components/ui/SectionHeading";

function AnimatedStatNumber({ item }: { item: StatItem }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: "some" });
  const reduced = useReducedMotion();
  const [display, setDisplay] = useState<string>(
    item.decimals ? item.value.toFixed(item.decimals) : String(item.value)
  );

  useEffect(() => {
    if (!inView || reduced) {
      setDisplay(
        item.decimals ? item.value.toFixed(item.decimals) : String(item.value)
      );
      return;
    }

    const duration = 1100;
    const startTime = performance.now();
    const startValue = item.value > 100 ? item.value - 25 : 0;

    let rafId = 0;
    const tick = (now: number) => {
      const progress = Math.min(1, (now - startTime) / duration);
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = startValue + (item.value - startValue) * eased;
      setDisplay(
        item.decimals
          ? current.toFixed(item.decimals)
          : String(Math.round(current))
      );
      if (progress < 1) {
        rafId = requestAnimationFrame(tick);
      }
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [inView, reduced, item.value, item.decimals]);

  return (
    <span ref={ref} className="gradient-text text-3xl font-extrabold tracking-tight sm:text-4xl">
      {display}
      {item.suffix ?? ""}
    </span>
  );
}

export default function About() {
  return (
    <section id="about" className="relative py-20 sm:py-24 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Left Column — Narrative */}
          <div className="lg:col-span-6">
            <SectionHeading
              eyebrow="About Me"
              title="Building Ideas Into"
              highlight="Digital Solutions"
              align="left"
              className="mb-8"
            />

            <motion.div
              variants={staggerContainer}
              initial="hidden"
              whileInView="visible"
              viewport={VIEWPORT_CONFIG}
              className="space-y-4 text-base leading-relaxed text-slate-300 sm:text-lg"
            >
              {PROFILE.aboutParagraphs.map((paragraph, idx) => (
                <motion.p key={idx} variants={fadeUp}>
                  {paragraph}
                </motion.p>
              ))}
            </motion.div>

            {/* Skill pills */}
            <motion.div
              variants={staggerContainer}
              initial="hidden"
              whileInView="visible"
              viewport={VIEWPORT_CONFIG}
              className="mt-8 flex flex-wrap gap-2.5"
              aria-label="Core technologies"
            >
              {PROFILE.skillPills.map((pill) => (
                <motion.span
                  key={pill}
                  variants={fadeUp}
                  className="inline-flex items-center rounded-full border border-indigo-400/25 bg-indigo-500/[0.08] px-3.5 py-1.5 font-mono text-xs font-medium text-indigo-200 transition hover:border-cyan-400/40 hover:bg-cyan-500/10 hover:text-white"
                >
                  {pill}
                </motion.span>
              ))}
            </motion.div>
          </div>

          {/* Right Column — Animated Statistics Cards */}
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={VIEWPORT_CONFIG}
            className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-6 lg:pt-8"
          >
            {ABOUT_STATS.map((stat, idx) => (
              <motion.div key={stat.label} variants={fadeUp}>
                <GlassCard
                  tilt
                  glowColor={idx % 3 === 0 ? "indigo" : idx % 3 === 1 ? "violet" : "cyan"}
                  className="h-full p-6 sm:p-7"
                >
                  <div className="flex h-full flex-col justify-between">
                    <div className="mb-3 flex items-center justify-between">
                      <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-slate-500">
                        0{idx + 1}
                      </span>
                      <span
                        aria-hidden="true"
                        className="h-2 w-2 rounded-full bg-gradient-to-r from-indigo-400 to-cyan-400"
                      />
                    </div>
                    <AnimatedStatNumber item={stat} />
                    <h3 className="mt-2 text-base font-semibold text-white">
                      {stat.label}
                    </h3>
                    <p className="mt-1 text-sm text-slate-400">{stat.detail}</p>
                  </div>
                </GlassCard>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
