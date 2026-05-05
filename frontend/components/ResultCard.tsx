"use client";

import { motion } from "framer-motion";
import { Sparkles, ArrowRight } from "lucide-react";
import type { CareerMatch } from "@/lib/types";
import { Card } from "./Card";
import { cn } from "@/lib/utils";

type ResultCardProps = {
  match: CareerMatch;
  highlight?: boolean;
  className?: string;
};

export function ResultCard({ match, highlight = false, className }: ResultCardProps) {
  const scorePct = Math.round(match.score * 100);

  if (highlight) {
    return (
      <Card
        glassmorphic
        className={cn(
          "relative overflow-hidden border-indigo-100 bg-gradient-to-br from-white/90 to-indigo-50/50 p-8 sm:p-10",
          className
        )}
      >
        <div className="absolute -right-32 -top-32 h-96 w-96 rounded-full bg-indigo-400/10 blur-3xl pointer-events-none" />
        <div className="relative z-10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-8">
          <div className="flex-1">
            <div className="mb-4 flex items-center gap-2 rounded-full bg-indigo-100/80 px-3 py-1 w-fit border border-indigo-200/50">
              <Sparkles className="h-4 w-4 text-indigo-600" />
              <span className="text-xs font-bold tracking-wide text-indigo-700 uppercase">Primary Match</span>
            </div>
            <h2 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-slate-900 bg-gradient-to-br from-slate-900 to-slate-700 bg-clip-text text-transparent">
              {match.role}
            </h2>
          </div>
          <div className="flex flex-col items-center justify-center shrink-0">
            <div className="relative flex h-32 w-32 items-center justify-center rounded-full bg-white shadow-xl shadow-indigo-900/5">
              <svg className="absolute inset-0 h-full w-full -rotate-90">
                <circle cx="64" cy="64" r="56" fill="none" className="stroke-slate-100" strokeWidth="8" />
                <motion.circle
                  cx="64" cy="64" r="56" fill="none"
                  className="stroke-indigo-500" strokeWidth="8"
                  strokeLinecap="round"
                  initial={{ strokeDasharray: "0 400" }}
                  animate={{ strokeDasharray: `${(scorePct / 100) * 351.8} 400` }}
                  transition={{ duration: 1.5, ease: "easeOut", delay: 0.2 }}
                />
              </svg>
              <span className="text-3xl font-bold text-slate-800 tabular-nums">{scorePct}%</span>
            </div>
            <span className="mt-4 text-[11px] font-bold uppercase tracking-widest text-slate-400">Match Score</span>
          </div>
        </div>
      </Card>
    );
  }

  return (
    <Card className={cn("group relative overflow-hidden transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-indigo-900/5 border-slate-200/60 p-6 cursor-default", className)}>
      <div className="flex items-center justify-between">
        <div className="flex-1 pr-4">
          <h3 className="text-lg font-bold tracking-tight text-slate-800 group-hover:text-indigo-600 transition-colors">{match.role}</h3>
          <div className="mt-3 flex items-center gap-3">
            <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-slate-100">
              <motion.div
                className="h-full bg-gradient-to-r from-indigo-400 to-violet-400"
                initial={{ width: 0 }}
                animate={{ width: `${scorePct}%` }}
                transition={{ duration: 1, delay: 0.4 }}
              />
            </div>
            <span className="text-sm font-bold text-slate-500 tabular-nums w-10 text-right">{scorePct}%</span>
          </div>
        </div>
      </div>
    </Card>
  );
}
