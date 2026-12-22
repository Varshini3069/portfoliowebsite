"use client";

import { motion } from "framer-motion";
import { BookMarked } from "lucide-react";
import { COURSEWORK } from "@/lib/constants";
import { fadeUp, staggerContainer, VIEWPORT_CONFIG } from "@/lib/animations";
import GlassCard from "@/components/ui/GlassCard";
import SectionHeading from "@/components/ui/SectionHeading";

export default function Coursework() {
  return (
    <section id="coursework" className="relative py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Coursework"
          title="Core Academic"
          highlight="Foundation"
          description="Undergraduate coursework shaping problem-solving, software design, and full-stack engineering fundamentals."
          className="mb-10"
        />

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={VIEWPORT_CONFIG}
          className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3"
        >
          {COURSEWORK.map((course, idx) => (
            <motion.div key={course.name} variants={fadeUp}>
              <GlassCard
                glowColor={idx % 3 === 0 ? "indigo" : idx % 3 === 1 ? "violet" : "cyan"}
                className="flex items-center gap-3.5 p-4 sm:p-5"
              >
                <div
                  className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-indigo-400/20 bg-indigo-500/10 text-indigo-300"
                  aria-hidden="true"
                >
                  <BookMarked className="h-4 w-4" />
                </div>
                <div>
                  <span className="block font-mono text-[10px] uppercase tracking-[0.16em] text-cyan-300/80">
                    {course.code}
                  </span>
                  <h3 className="text-sm font-semibold text-white sm:text-[15px]">
                    {course.name}
                  </h3>
                </div>
              </GlassCard>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
