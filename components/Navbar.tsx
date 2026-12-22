"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";
import { NAV_ITEMS, PROFILE } from "@/lib/constants";
import { useScrollProgress } from "@/hooks/useScrollProgress";
import { cn } from "@/lib/utils";

const SECTION_IDS = NAV_ITEMS.map((item) => item.id);

export default function Navbar() {
  const { progress, activeSection, scrolled } = useScrollProgress(SECTION_IDS);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onResize = () => {
      if (window.innerWidth >= 1024) setMobileOpen(false);
    };
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  const handleNavClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    href: string
  ) => {
    e.preventDefault();
    setMobileOpen(false);
    const id = href.replace("#", "");
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
      window.history.replaceState(null, "", href);
    }
  };

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-all duration-300",
        scrolled
          ? "border-b border-white/[0.1] bg-[#0B1120]/75 backdrop-blur-xl shadow-[0_8px_32px_rgba(0,0,0,0.35)]"
          : "border-b border-transparent bg-[#0B1120]/20 backdrop-blur-md"
      )}
    >
      {/* Subtle scroll progress bar */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-[1.5px] bg-white/[0.04]"
      >
        <div
          className="h-full origin-left bg-gradient-to-r from-indigo-500 via-violet-500 to-cyan-400 transition-transform duration-100"
          style={{ transform: `scaleX(${progress})` }}
        />
      </div>

      <nav
        aria-label="Primary navigation"
        className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:h-[72px] lg:px-8"
      >
        {/* Monogram Logo */}
        <a
          href="#home"
          onClick={(e) => handleNavClick(e, "#home")}
          className="group flex items-center gap-3 rounded-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
          aria-label="Varshini Sridhar Home"
        >
          <span className="relative flex h-9 w-9 items-center justify-center rounded-xl p-[1.5px]">
            <span
              aria-hidden="true"
              className="gradient-border-ring absolute inset-0 rounded-xl opacity-85 transition-opacity group-hover:opacity-100"
            />
            <span className="relative flex h-full w-full items-center justify-center rounded-[10.5px] bg-[#0B1120] font-mono text-xs font-bold tracking-wider text-white">
              {PROFILE.initials}
            </span>
          </span>
          <span className="hidden text-sm font-semibold tracking-tight text-white sm:inline-block">
            {PROFILE.fullName}
          </span>
        </a>

        {/* Desktop Links */}
        <ul className="hidden items-center gap-1 lg:flex">
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <li key={item.id}>
                <a
                  href={item.href}
                  onClick={(e) => handleNavClick(e, item.href)}
                  className={cn(
                    "relative px-3.5 py-2 text-sm font-medium transition-colors rounded-lg",
                    isActive
                      ? "text-white"
                      : "text-slate-400 hover:text-slate-100"
                  )}
                >
                  {item.label}
                  {isActive ? (
                    <motion.span
                      layoutId="nav-active-underline"
                      transition={{ type: "spring", stiffness: 380, damping: 32 }}
                      className="absolute inset-x-3.5 -bottom-0.5 h-[2px] rounded-full bg-gradient-to-r from-indigo-400 via-violet-400 to-cyan-400"
                    />
                  ) : null}
                </a>
              </li>
            );
          })}
        </ul>

        {/* Mobile Hamburger */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-controls="mobile-nav-drawer"
          aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
          className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/[0.05] text-slate-200 transition hover:border-white/25 hover:text-white lg:hidden"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </nav>

      {/* Mobile Menu Drawer */}
      <AnimatePresence>
        {mobileOpen ? (
          <motion.div
            id="mobile-nav-drawer"
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.22 }}
            className="fixed inset-x-0 top-16 bottom-0 z-40 overflow-y-auto border-t border-white/10 bg-[#0B1120]/95 px-6 py-8 backdrop-blur-2xl lg:hidden"
          >
            <ul className="space-y-2">
              {NAV_ITEMS.map((item, idx) => {
                const isActive = activeSection === item.id;
                return (
                  <motion.li
                    key={item.id}
                    initial={{ opacity: 0, x: -12 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: idx * 0.035 }}
                  >
                    <a
                      href={item.href}
                      onClick={(e) => handleNavClick(e, item.href)}
                      className={cn(
                        "flex items-center justify-between rounded-xl border px-4 py-3.5 text-base font-medium transition",
                        isActive
                          ? "border-indigo-400/40 bg-indigo-500/15 text-white"
                          : "border-white/[0.06] bg-white/[0.02] text-slate-300 hover:border-white/15 hover:text-white"
                      )}
                    >
                      <span>{item.label}</span>
                      <span className="font-mono text-xs text-slate-500">
                        0{idx + 1}
                      </span>
                    </a>
                  </motion.li>
                );
              })}
            </ul>
            <div className="mt-8 border-t border-white/10 pt-6">
              <a
                href={PROFILE.resumePath}
                download={PROFILE.resumeDownloadName}
                className="flex w-full items-center justify-center rounded-xl bg-gradient-to-r from-indigo-500 via-violet-500 to-cyan-500 px-5 py-3 text-sm font-semibold text-white shadow-glow-indigo"
              >
                Download Resume
              </a>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </header>
  );
}
