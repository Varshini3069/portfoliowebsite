"use client";

import { motion } from "framer-motion";
import {
  AppWindow,
  Coffee,
  Code,
  Layers,
  Server,
  Database,
} from "lucide-react";
import { SERVICES, type ServiceItem } from "@/lib/constants";
import { fadeUp, staggerContainer, VIEWPORT_CONFIG } from "@/lib/animations";
import GlassCard from "@/components/ui/GlassCard";
import SectionHeading from "@/components/ui/SectionHeading";
import { cn } from "@/lib/utils";

const ICON_MAP: Record<ServiceItem["icon"], React.ReactNode> = {
  app: <AppWindow className="h-5 w-5" />,
  coffee: <Coffee className="h-5 w-5" />,
  code: <Code className="h-5 w-5" />,
  layers: <Layers className="h-5 w-5" />,
  server: <Server className="h-5 w-5" />,
  database: <Database className="h-5 w-5" />,
};

const ICON_TONE: Record<ServiceItem["accent"], string> = {
  indigo: "border-indigo-400/25 bg-indigo-500/15 text-indigo-300",
  violet: "border-violet-400/25 bg-violet-500/15 text-violet-300",
  cyan: "border-cyan-400/25 bg-cyan-500/15 text-cyan-300",
};

export default function Services() {
  return (
    <section id="interests" className="relative py-20 sm:py-24 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Capabilities & Interests"
          title="Areas I Can"
          highlight="Contribute To"
          description="Key software development areas and engineering interests where I bring hands-on internship and project exposure."
        />

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={VIEWPORT_CONFIG}
          className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3"
        >
          {SERVICES.map((service) => (
            <motion.div key={service.title} variants={fadeUp} className="flex">
              <GlassCard
                tilt
                glowColor={service.accent}
                className="flex w-full flex-col p-6 sm:p-7"
              >
                <div
                  className={cn(
                    "mb-5 flex h-12 w-12 items-center justify-center rounded-xl border",
                    ICON_TONE[service.accent]
                  )}
                  aria-hidden="true"
                >
                  {ICON_MAP[service.icon]}
                </div>
                <h3 className="text-lg font-semibold text-white">
                  {service.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-slate-400 sm:text-[15px]">
                  {service.description}
                </p>
              </GlassCard>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
