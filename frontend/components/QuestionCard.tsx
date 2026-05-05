"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

const LABELS: Record<number, string> = {
  1: "Strongly Disagree",
  2: "Disagree",
  3: "Neutral",
  4: "Agree",
  5: "Strongly Agree",
};

type QuestionCardProps = {
  questionText: string;
  questionKey: string;
  loading: boolean;
  selectedValue?: number | null;
  onSelect: (value: number) => void;
};

export function QuestionCard({
  questionText,
  loading,
  selectedValue,
  onSelect,
}: QuestionCardProps) {
  return (
    <div className="w-full max-w-2xl rounded-[2rem] border border-white/60 bg-white/40 p-6 sm:p-12 backdrop-blur-2xl shadow-[0_8px_40px_rgb(0,0,0,0.04)]">
      <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-slate-800 text-center mb-10 leading-snug">
        {questionText}
      </h2>
      
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-5 sm:gap-4">
        {([1, 2, 3, 4, 5] as const).map((n) => {
          const isSelected = selectedValue === n;
          return (
            <motion.button
              key={n}
              whileHover={!loading && !isSelected ? { scale: 1.05, y: -2 } : {}}
              whileTap={!loading ? { scale: 0.95 } : {}}
              disabled={loading}
              onClick={() => onSelect(n)}
              className={cn(
                "relative flex flex-col items-center justify-center gap-2 rounded-2xl border p-4 transition-all duration-200",
                isSelected
                  ? "border-indigo-500 bg-indigo-50/90 shadow-[0_0_20px_-3px_rgba(99,102,241,0.3)]"
                  : "border-slate-200/60 bg-white hover:border-indigo-300 hover:bg-indigo-50/30",
                loading && !isSelected ? "opacity-40 grayscale" : ""
              )}
            >
              <span className={cn(
                "text-2xl font-bold transition-colors",
                isSelected ? "text-indigo-600" : "text-slate-400"
              )}>
                {n}
              </span>
              <span className={cn(
                "text-[11px] font-semibold text-center uppercase tracking-wide transition-colors",
                isSelected ? "text-indigo-700" : "text-slate-400"
              )}>
                {LABELS[n]}
              </span>
            </motion.button>
          );
        })}
      </div>
    </div>
  );
}
