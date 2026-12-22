"use client";

import { useState } from "react";
import {
  Sparkles,
  FileText,
  Volume2,
  BarChart3,
  TrainFront,
  PlusCircle,
  CheckCircle2,
} from "lucide-react";
import type { ProjectItem } from "@/lib/constants";

function AiLearningPreview() {
  const [mode, setMode] = useState<"notes" | "quiz" | "braille">("notes");
  return (
    <div className="relative flex h-full w-full flex-col justify-between overflow-hidden rounded-xl border border-white/10 bg-[#080E1E] p-4 font-mono text-xs">
      <div className="pointer-events-none absolute -right-12 -top-12 h-36 w-36 rounded-full bg-indigo-500/20 blur-2xl" />
      <div className="pointer-events-none absolute -bottom-12 -left-8 h-32 w-32 rounded-full bg-cyan-500/15 blur-2xl" />

      <div className="relative flex items-center justify-between border-b border-white/10 pb-2.5">
        <div className="flex items-center gap-2 text-indigo-300">
          <Sparkles className="h-3.5 w-3.5 text-cyan-400" />
          <span className="text-[11px] font-medium">T5 Transformer · HF</span>
        </div>
        <div className="flex gap-1">
          {(["notes", "quiz", "braille"] as const).map((tab) => (
            <button
              key={tab}
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                setMode(tab);
              }}
              className={`rounded-md px-2 py-0.5 text-[10px] capitalize transition ${
                mode === tab
                  ? "bg-indigo-500/30 text-white border border-indigo-400/40"
                  : "text-slate-400 hover:text-white"
              }`}
              aria-label={`Preview ${tab} mode`}
            >
              {tab}
            </button>
          ))}
        </div>
      </div>

      <div className="relative my-3 space-y-2.5">
        {mode === "notes" && (
          <>
            <div className="flex items-center gap-2 text-[11px] text-slate-300">
              <FileText className="h-3.5 w-3.5 text-violet-400" />
              <span>AI Summary Output</span>
            </div>
            <div className="space-y-1.5 rounded-lg border border-white/10 bg-white/[0.03] p-2.5 text-[11px] leading-relaxed text-slate-300">
              <p className="text-cyan-300">&gt; Summarizing lecture input...</p>
              <p className="text-slate-300">
                Concise structured notes generated for screen readers and tactile print.
              </p>
            </div>
          </>
        )}
        {mode === "quiz" && (
          <div className="space-y-2 rounded-lg border border-white/10 bg-white/[0.03] p-2.5 text-[11px] text-slate-300">
            <p className="text-violet-300">Q1. Auto-generated Quiz Prompt</p>
            <div className="grid grid-cols-2 gap-1.5 text-[10px]">
              <span className="rounded bg-emerald-500/15 px-2 py-1 text-emerald-300 border border-emerald-400/25">
                A. Transfer Learning
              </span>
              <span className="rounded bg-white/5 px-2 py-1 text-slate-400">
                B. Static Parsing
              </span>
            </div>
          </div>
        )}
        {mode === "braille" && (
          <div className="space-y-2 rounded-lg border border-white/10 bg-white/[0.03] p-2.5">
            <div className="flex items-center justify-between text-[10px] text-cyan-300">
              <span className="flex items-center gap-1.5">
                <Volume2 className="h-3 w-3" /> Braille Print Ready
              </span>
              <span className="text-emerald-400">Accessible</span>
            </div>
            <p className="tracking-[0.28em] text-base text-white/90" aria-label="Braille tactile sample dots">
              ⠇⠑⠁⠗⠝ · ⠁⠊
            </p>
          </div>
        )}
      </div>

      <div className="relative flex items-center justify-between text-[10px] text-slate-400">
        <span>NLP Query Pipeline</span>
        <span className="rounded-full bg-indigo-500/20 px-2 py-0.5 text-indigo-300">
          Accessible UI
        </span>
      </div>
    </div>
  );
}

function DashboardPreview() {
  const [filter, setFilter] = useState<"all" | "q1">("all");
  const bars =
    filter === "all" ? [42, 64, 53, 78, 69, 91, 84] : [58, 49, 72, 66, 85, 76, 94];

  return (
    <div className="relative flex h-full w-full flex-col justify-between overflow-hidden rounded-xl border border-white/10 bg-[#080E1E] p-4 font-mono text-xs">
      <div className="pointer-events-none absolute -right-10 -top-10 h-32 w-32 rounded-full bg-cyan-500/20 blur-2xl" />

      <div className="relative flex items-center justify-between border-b border-white/10 pb-2.5">
        <div className="flex items-center gap-2 text-cyan-300">
          <BarChart3 className="h-3.5 w-3.5" />
          <span className="text-[11px] font-medium">Analytics Preview</span>
        </div>
        <div className="flex gap-1">
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              setFilter("all");
            }}
            className={`rounded-md px-2 py-0.5 text-[10px] transition ${
              filter === "all"
                ? "bg-cyan-500/25 text-white border border-cyan-400/35"
                : "text-slate-400 hover:text-white"
            }`}
          >
            Revenue
          </button>
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              setFilter("q1");
            }}
            className={`rounded-md px-2 py-0.5 text-[10px] transition ${
              filter === "q1"
                ? "bg-cyan-500/25 text-white border border-cyan-400/35"
                : "text-slate-400 hover:text-white"
            }`}
          >
            Users
          </button>
        </div>
      </div>

      <div className="relative my-3 flex h-20 items-end gap-2 px-1">
        {bars.map((height, idx) => (
          <div
            key={idx}
            className="group/bar flex flex-1 flex-col items-center gap-1"
          >
            <div
              style={{ height: `${height}%` }}
              className="w-full rounded-t-md bg-gradient-to-t from-indigo-500/70 via-violet-400/80 to-cyan-300 transition-all duration-500"
            />
          </div>
        ))}
      </div>

      <div className="relative grid grid-cols-2 gap-2 text-[10px]">
        <div className="rounded-lg border border-white/10 bg-white/[0.03] px-2.5 py-1.5 text-slate-300">
          <span className="text-slate-500">Data Source</span>
          <p className="font-medium text-white">fetch() REST API</p>
        </div>
        <div className="rounded-lg border border-white/10 bg-white/[0.03] px-2.5 py-1.5 text-slate-300">
          <span className="text-slate-500">Components</span>
          <p className="font-medium text-cyan-300">Filterable Table</p>
        </div>
      </div>
    </div>
  );
}

function RailwayPreview() {
  return (
    <div className="relative flex h-full w-full flex-col justify-between overflow-hidden rounded-xl border border-white/10 bg-[#080E1E] p-4 font-mono text-[11px]">
      <div className="pointer-events-none absolute -bottom-10 -right-10 h-32 w-32 rounded-full bg-violet-500/20 blur-2xl" />

      <div className="relative flex items-center justify-between border-b border-white/10 pb-2.5">
        <div className="flex items-center gap-1.5">
          <span className="h-2 w-2 rounded-full bg-rose-400/80" />
          <span className="h-2 w-2 rounded-full bg-amber-400/80" />
          <span className="h-2 w-2 rounded-full bg-emerald-400/80" />
        </div>
        <div className="flex items-center gap-1.5 text-[10px] text-violet-300">
          <TrainFront className="h-3.5 w-3.5" />
          <span>Reservation.java</span>
        </div>
      </div>

      <div className="relative my-3 space-y-1.5 text-[10.5px] leading-relaxed">
        <p className="text-slate-400">
          <span className="text-violet-400">public class</span>{" "}
          <span className="text-cyan-300">BookingService</span> &#123;
        </p>
        <p className="pl-3 text-slate-300">
          <span className="text-indigo-300">1.</span> bookTicket(passenger)
        </p>
        <p className="pl-3 text-slate-300">
          <span className="text-indigo-300">2.</span> cancelTicket(pnr)
        </p>
        <p className="pl-3 text-slate-300">
          <span className="text-indigo-300">3.</span> manageRecords() <span className="text-slate-500">{"// CRUD"}</span>
        </p>
        <p className="text-slate-400">&#125;</p>
      </div>

      <div className="relative flex items-center justify-between rounded-lg border border-emerald-400/20 bg-emerald-500/10 px-2.5 py-1.5 text-[10px] text-emerald-300">
        <span className="flex items-center gap-1.5">
          <CheckCircle2 className="h-3 w-3" /> SQL Record Sync
        </span>
        <span>OOP Modular</span>
      </div>
    </div>
  );
}

function FutureSlotPreview() {
  return (
    <div className="relative flex h-full w-full flex-col items-center justify-center overflow-hidden rounded-xl border border-dashed border-white/20 bg-[#080E1E]/70 p-4 text-center">
      <div className="pointer-events-none absolute inset-0 bg-grid-pattern bg-[size:20px_20px] opacity-40" />
      <div className="relative flex h-12 w-12 items-center justify-center rounded-2xl border border-indigo-400/30 bg-indigo-500/10 text-indigo-300">
        <PlusCircle className="h-6 w-6" />
      </div>
      <p className="relative mt-3 font-mono text-xs uppercase tracking-[0.18em] text-indigo-300">
        Slot 04 · Reserved
      </p>
      <p className="relative mt-1 max-w-[210px] text-xs text-slate-400">
        Ready for the next completed software project.
      </p>
    </div>
  );
}

export default function ProjectPreview({ variant }: { variant: ProjectItem["variant"] }) {
  switch (variant) {
    case "ai":
      return <AiLearningPreview />;
    case "dashboard":
      return <DashboardPreview />;
    case "railway":
      return <RailwayPreview />;
    case "future":
      return <FutureSlotPreview />;
  }
}
