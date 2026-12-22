"use client";

import { useEffect, useState } from "react";
import dynamic from "next/dynamic";
import Image from "next/image";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { ArrowRight, Download, Mail, MapPin, Sparkles } from "lucide-react";
import { HERO_FLOATING_TECH, PROFILE } from "@/lib/constants";
import { EASE_PREMIUM } from "@/lib/animations";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { TechBadgeGlyph } from "@/components/ui/BrandIcons";

const AmbientCanvas = dynamic(() => import("@/components/ui/AmbientCanvas"), {
  ssr: false,
  loading: () => null,
});

function TypingTitle({ roles, reduced }: { roles: readonly string[]; reduced: boolean }) {
  const [roleIndex, setRoleIndex] = useState(0);
  const [text, setText] = useState<string>(roles[0]);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    if (reduced) {
      setText(roles[0]);
      return;
    }

    const current = roles[roleIndex];
    let timeout: ReturnType<typeof setTimeout>;

    if (!deleting && text === current) {
      timeout = setTimeout(() => setDeleting(true), 1900);
    } else if (deleting && text === "") {
      setDeleting(false);
      setRoleIndex((prev) => (prev + 1) % roles.length);
    } else {
      const nextLength = deleting ? text.length - 1 : text.length + 1;
      timeout = setTimeout(
        () => setText(current.slice(0, nextLength)),
        deleting ? 38 : 72
      );
    }

    return () => clearTimeout(timeout);
  }, [text, deleting, roleIndex, roles, reduced]);

  return (
    <span className="inline-flex min-h-[1.4em] items-center font-mono text-lg font-medium text-cyan-300 sm:text-xl lg:text-2xl">
      <span className="sr-only">{roles[0]}</span>
      <span aria-hidden="true">{text}</span>
      {!reduced ? (
        <span
          aria-hidden="true"
          className="ml-1 inline-block h-[1.1em] w-[2px] animate-blink-caret bg-cyan-400"
        />
      ) : null}
    </span>
  );
}

export default function Hero() {
  const reduced = useReducedMotion();
  const [canvasReady, setCanvasReady] = useState(false);

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const smoothX = useSpring(mouseX, { stiffness: 120, damping: 24 });
  const smoothY = useSpring(mouseY, { stiffness: 120, damping: 24 });

  const frameX = useTransform(smoothX, [-0.5, 0.5], [-10, 10]);
  const frameY = useTransform(smoothY, [-0.5, 0.5], [-10, 10]);
  const badgeX = useTransform(smoothX, [-0.5, 0.5], [14, -14]);
  const badgeY = useTransform(smoothY, [-0.5, 0.5], [14, -14]);

  useEffect(() => {
    if (reduced) return;
    // Defer 3D background mount until after initial paint for fast LCP
    const id = requestAnimationFrame(() => setCanvasReady(true));
    return () => cancelAnimationFrame(id);
  }, [reduced]);

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    if (reduced) return;
    const rect = e.currentTarget.getBoundingClientRect();
    mouseX.set((e.clientX - rect.left) / rect.width - 0.5);
    mouseY.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  return (
    <section
      id="home"
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative flex min-h-[100svh] items-center overflow-hidden pt-24 pb-16 lg:pt-28 lg:pb-20"
    >
      {/* Background aurora gradient mesh + grid */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="absolute inset-0 bg-grid-pattern bg-[size:56px_56px] opacity-[0.35] [mask-image:radial-gradient(ellipse_75%_65%_at_50%_30%,#000_55%,transparent_100%)]" />
        <div className="absolute -left-24 top-12 h-[420px] w-[420px] animate-aurora-drift rounded-full bg-indigo-600/25 blur-[110px]" />
        <div className="absolute right-0 top-1/4 h-[380px] w-[380px] animate-aurora-drift-slow rounded-full bg-violet-600/22 blur-[120px]" />
        <div className="absolute bottom-0 left-1/3 h-[340px] w-[460px] animate-aurora-drift rounded-full bg-cyan-500/15 blur-[120px]" />
      </div>

      {/* Subtle React Three Fiber starfield */}
      {canvasReady && !reduced ? <AmbientCanvas /> : null}

      <div className="relative z-10 mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* LEFT SIDE — Text & CTAs */}
          <div className="order-2 flex flex-col items-start lg:order-1 lg:col-span-7">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, ease: EASE_PREMIUM }}
              className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.05] px-4 py-1.5 backdrop-blur-md"
            >
              <Sparkles className="h-3.5 w-3.5 text-cyan-400" aria-hidden="true" />
              <span className="font-mono text-xs font-medium tracking-[0.2em] text-slate-200 uppercase">
                {PROFILE.heroIntro}
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.08, ease: EASE_PREMIUM }}
              className="text-4xl font-extrabold tracking-tight text-white sm:text-5xl md:text-6xl lg:text-[4.25rem] lg:leading-[1.06]"
            >
              <span className="gradient-text">{PROFILE.fullName}</span>
            </motion.h1>

            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.16, ease: EASE_PREMIUM }}
              className="mt-4 flex items-center gap-2"
            >
              <span className="font-mono text-base text-slate-500 sm:text-lg" aria-hidden="true">
                &gt;_
              </span>
              <TypingTitle roles={PROFILE.heroRoles} reduced={reduced} />
            </motion.div>

            <motion.p
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.24, ease: EASE_PREMIUM }}
              className="mt-6 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg"
            >
              {PROFILE.heroDescription}
            </motion.p>

            {/* Quick metadata line */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.3, ease: EASE_PREMIUM }}
              className="mt-6 flex flex-wrap items-center gap-3 text-xs text-slate-400 sm:text-sm"
            >
              <span className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.04] px-3 py-1">
                <MapPin className="h-3.5 w-3.5 text-cyan-400" aria-hidden="true" />
                {PROFILE.location}
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-indigo-400/25 bg-indigo-500/10 px-3 py-1 font-mono text-indigo-200">
                B.Tech CSE · CGPA {PROFILE.cgpa}
              </span>
            </motion.div>

            {/* Action Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.36, ease: EASE_PREMIUM }}
              className="mt-8 flex w-full flex-col gap-3 sm:w-auto sm:flex-row sm:flex-wrap"
            >
              <a
                href="#projects"
                className="group inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-indigo-500 via-violet-500 to-cyan-500 px-6 py-3.5 text-sm font-semibold text-white shadow-glow-indigo transition duration-300 hover:scale-[1.02] hover:shadow-[0_0_48px_-8px_rgba(99,102,241,0.75)]"
              >
                Explore My Work
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
              </a>
              <a
                href={PROFILE.resumePath}
                download={PROFILE.resumeDownloadName}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/15 bg-white/[0.06] px-6 py-3.5 text-sm font-semibold text-white backdrop-blur-md transition duration-300 hover:border-cyan-400/45 hover:bg-white/[0.1]"
              >
                <Download className="h-4 w-4 text-cyan-300" aria-hidden="true" />
                Download Resume
              </a>
              <a
                href="#contact"
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/12 bg-transparent px-6 py-3.5 text-sm font-semibold text-slate-200 transition duration-300 hover:border-white/30 hover:bg-white/[0.05] hover:text-white"
              >
                <Mail className="h-4 w-4 text-violet-300" aria-hidden="true" />
                Let&apos;s Connect
              </a>
            </motion.div>

            {/* Subtle code accent */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.7, delay: 0.5 }}
              aria-hidden="true"
              className="mt-10 hidden items-center gap-3 rounded-xl border border-white/[0.07] bg-white/[0.025] px-4 py-2 font-mono text-xs text-slate-400 sm:inline-flex"
            >
              <span className="h-2 w-2 rounded-full bg-emerald-400 shadow-[0_0_8px_#34D399]" />
              <span>
                <span className="text-violet-300">const</span> stack ={" "}
                <span className="text-cyan-300">
                  [&quot;Java&quot;, &quot;Python&quot;, &quot;React&quot;, &quot;Django&quot;, &quot;Spring Boot&quot;]
                </span>
                ;
              </span>
            </motion.div>
          </div>

          {/* RIGHT SIDE — Actual Professional Photograph */}
          <div className="order-1 flex items-center justify-center lg:order-2 lg:col-span-5">
            <motion.div
              initial={{ opacity: 0, scale: 0.92, y: 18 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.15, ease: EASE_PREMIUM }}
              style={reduced ? undefined : { x: frameX, y: frameY }}
              className="relative mx-auto w-full max-w-[300px] sm:max-w-[350px] lg:max-w-[390px]"
            >
              {/* Soft outer indigo/violet/cyan neon glow */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -inset-5 animate-pulse-glow rounded-[2.6rem] bg-gradient-to-tr from-indigo-500/35 via-violet-500/30 to-cyan-400/30 blur-2xl"
              />

              {/* Glassmorphism outer frame with rotating gradient border */}
              <div className="relative rounded-[2.2rem] bg-white/[0.06] p-3 backdrop-blur-xl shadow-[0_24px_80px_rgba(0,0,0,0.55)] border border-white/15">
                <div className="relative overflow-hidden rounded-[1.7rem] p-[3px]">
                  <div
                    aria-hidden="true"
                    className="gradient-border-ring absolute inset-[-40%] animate-gradient-spin opacity-95"
                  />
                  {/* Natural portrait surface — preserves original facial features, skin tone, and hairstyle */}
                  <div className="relative aspect-[4/5] w-full overflow-hidden rounded-[1.52rem] bg-white">
                    <Image
                      src={PROFILE.profileImage}
                      alt={PROFILE.profileImageAlt}
                      fill
                      priority
                      sizes="(max-width: 640px) 280px, (max-width: 1024px) 340px, 380px"
                      className="object-cover object-top scale-[1.03]"
                    />
                  </div>
                </div>

                {/* Subtle identity caption bar inside glass frame */}
                <div className="mt-3 flex items-center justify-between rounded-xl border border-white/10 bg-[#0B1120]/70 px-3.5 py-2.5 backdrop-blur-md">
                  <div>
                    <p className="text-xs font-semibold text-white">
                      {PROFILE.fullName}
                    </p>
                    <p className="font-mono text-[10px] text-slate-400">
                      {PROFILE.title} · Chennai
                    </p>
                  </div>
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/15 px-2.5 py-1 font-mono text-[10px] font-medium text-emerald-300 border border-emerald-400/25">
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" aria-hidden="true" />
                    2025 Grad
                  </span>
                </div>
              </div>

              {/* Floating technology icon badges (hidden on tiny 320px edges for zero overflow) */}
              <motion.div
                style={reduced ? undefined : { x: badgeX, y: badgeY }}
                aria-hidden="true"
                className="pointer-events-none hidden sm:block"
              >
                {HERO_FLOATING_TECH.map((tech) => (
                  <motion.div
                    key={tech.name}
                    animate={
                      reduced
                        ? undefined
                        : { y: [0, -7, 0] }
                    }
                    transition={{
                      duration: 4.5,
                      delay: tech.delay,
                      repeat: Infinity,
                      ease: "easeInOut",
                    }}
                    className={`absolute ${tech.position} z-20 flex items-center gap-1.5 rounded-xl border border-white/15 bg-[#0B1120]/85 px-2.5 py-1.5 shadow-[0_8px_24px_rgba(0,0,0,0.45)] backdrop-blur-lg`}
                  >
                    <TechBadgeGlyph name={tech.name} />
                    <span className="text-[11px] font-medium text-slate-200 whitespace-nowrap">
                      {tech.name}
                    </span>
                  </motion.div>
                ))}
              </motion.div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
