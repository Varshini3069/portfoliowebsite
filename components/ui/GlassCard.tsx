"use client";

import React, { useRef, useState } from "react";
import { cn } from "@/lib/utils";
import { useReducedMotion } from "@/hooks/useReducedMotion";

interface GlassCardProps {
  children: React.ReactNode;
  className?: string;
  tilt?: boolean;
  glowColor?: "indigo" | "violet" | "cyan";
}

const GLOW_MAP = {
  indigo: "rgba(99, 102, 241, 0.22)",
  violet: "rgba(139, 92, 246, 0.22)",
  cyan: "rgba(6, 182, 212, 0.22)",
};

export default function GlassCard({
  children,
  className,
  tilt = false,
  glowColor = "indigo",
}: GlassCardProps) {
  const ref = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotion();
  const [coords, setCoords] = useState({ x: 50, y: 50, active: false });
  const [transform, setTransform] = useState(
    "perspective(1000px) rotateX(0deg) rotateY(0deg)"
  );

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    setCoords({ x: px * 100, y: py * 100, active: true });

    if (tilt && !reducedMotion) {
      const rotateY = (px - 0.5) * 7;
      const rotateX = (0.5 - py) * 7;
      setTransform(
        `perspective(1000px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg)`
      );
    }
  };

  const handleMouseLeave = () => {
    setCoords((prev) => ({ ...prev, active: false }));
    if (tilt) {
      setTransform("perspective(1000px) rotateX(0deg) rotateY(0deg)");
    }
  };

  return (
    <div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        transform: tilt && !reducedMotion ? transform : undefined,
        transition: coords.active
          ? "transform 140ms ease-out, border-color 250ms ease, box-shadow 250ms ease"
          : "transform 420ms cubic-bezier(0.22, 1, 0.36, 1), border-color 250ms ease, box-shadow 250ms ease",
      }}
      className={cn(
        "group relative overflow-hidden rounded-2xl border border-white/[0.11] bg-white/[0.045] backdrop-blur-xl shadow-glass",
        "hover:border-white/[0.22]",
        className
      )}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 transition-opacity duration-300"
        style={{
          opacity: coords.active ? 1 : 0,
          background: `radial-gradient(420px circle at ${coords.x}% ${coords.y}%, ${GLOW_MAP[glowColor]}, transparent 65%)`,
        }}
      />
      <div className="relative z-10 h-full">{children}</div>
    </div>
  );
}
