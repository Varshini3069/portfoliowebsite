"use client";

import { ArrowUp, Mail, Phone } from "lucide-react";
import { NAV_ITEMS, PROFILE } from "@/lib/constants";
import { GitHubIcon, LinkedInIcon, LeetCodeIcon } from "@/components/ui/BrandIcons";

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="relative border-t border-white/[0.08] bg-[#070B16]/80 backdrop-blur-xl">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-14">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          {/* Identity */}
          <div className="md:col-span-4">
            <div className="flex items-center gap-3">
              <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-indigo-400/40 bg-indigo-500/15 font-mono text-xs font-bold text-white">
                {PROFILE.initials}
              </span>
              <div>
                <p className="text-base font-bold text-white">{PROFILE.fullName}</p>
                <p className="font-mono text-xs text-slate-400">{PROFILE.title}</p>
              </div>
            </div>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-slate-400">
              {PROFILE.location} · Building thoughtful software applications with Java, Python, and modern full-stack technologies.
            </p>
          </div>

          {/* Quick Navigation */}
          <div className="md:col-span-4">
            <h2 className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-slate-400">
              Quick Links
            </h2>
            <ul className="mt-4 grid grid-cols-2 gap-x-6 gap-y-2.5 text-sm">
              {NAV_ITEMS.map((item) => (
                <li key={item.id}>
                  <a
                    href={item.href}
                    className="text-slate-300 transition hover:text-cyan-300"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* All 4 Contact Methods */}
          <div className="md:col-span-4">
            <h2 className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-slate-400">
              Contact & Profiles
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <a
                  href={PROFILE.emailHref}
                  className="inline-flex items-center gap-2.5 break-all text-slate-300 transition hover:text-cyan-300"
                >
                  <Mail className="h-4 w-4 shrink-0 text-indigo-400" aria-hidden="true" />
                  <span>{PROFILE.email}</span>
                </a>
              </li>
              <li>
                <a
                  href={PROFILE.phoneHref}
                  className="inline-flex items-center gap-2.5 text-slate-300 transition hover:text-cyan-300"
                >
                  <Phone className="h-4 w-4 shrink-0 text-cyan-400" aria-hidden="true" />
                  <span>{PROFILE.phoneDisplay}</span>
                </a>
              </li>
              <li>
                <a
                  href={PROFILE.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2.5 text-slate-300 transition hover:text-cyan-300"
                >
                  <LinkedInIcon className="h-4 w-4 shrink-0 text-violet-400" />
                  <span>linkedin.com/in/{PROFILE.linkedinHandle}</span>
                </a>
              </li>
              <li>
                <a
                  href={PROFILE.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2.5 text-slate-300 transition hover:text-cyan-300"
                >
                  <GitHubIcon className="h-4 w-4 shrink-0 text-slate-200" />
                  <span>github.com/{PROFILE.githubHandle}</span>
                </a>
              </li>
              <li>
                <a
                  href={PROFILE.leetcodeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2.5 text-slate-300 transition hover:text-cyan-300"
                >
                  <LeetCodeIcon className="h-4 w-4 shrink-0 text-amber-300" />
                  <span>leetcode.com/u/{PROFILE.leetcodeHandle}</span>
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-10 flex flex-col items-center justify-between gap-4 border-t border-white/[0.08] pt-6 sm:flex-row">
          <p className="text-center text-xs text-slate-400 sm:text-left">
            © 2026 {PROFILE.fullName}. All Rights Reserved.
          </p>

          <button
            type="button"
            onClick={scrollToTop}
            aria-label="Back to top"
            className="inline-flex items-center gap-2 rounded-xl border border-white/12 bg-white/[0.05] px-4 py-2 text-xs font-medium text-slate-200 transition hover:border-cyan-400/45 hover:bg-white/[0.1] hover:text-white"
          >
            <span>Back to top</span>
            <ArrowUp className="h-3.5 w-3.5 text-cyan-300" aria-hidden="true" />
          </button>
        </div>
      </div>
    </footer>
  );
}
