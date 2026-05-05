"use client";

import { useRouter } from "next/navigation";
import { useEffect, useMemo, useState } from "react";
import { motion } from "framer-motion";
import { Sparkles, Brain, Target, Compass, RefreshCcw } from "lucide-react";
import { Button } from "@/components/Button";
import { Card } from "@/components/Card";
import { LoadingSpinner } from "@/components/LoadingSpinner";
import { ResultCard } from "@/components/ResultCard";
import { TraitChart } from "@/components/TraitChart";
import { RoadmapStepper } from "@/components/RoadmapStepper";
import { useAssessment } from "@/context/AssessmentContext";
import { fetchAssessmentResult, fetchCareerAdvice } from "@/lib/api";
import type { AdviceResponse, TraitState } from "@/lib/types";
import { ApiError } from "@/lib/types";

function explanationToBullets(text: string): string[] {
  const lines = text
    .split(/\n/)
    .map((l) => l.trim())
    .filter(Boolean);
  if (!lines.length) return [text];
  return lines.map((line) => line.replace(/^[-•*]\s*/, "").trim());
}

function weakTraits(state: TraitState, take = 3): { name: string; value: number }[] {
  const entries = Object.entries(state) as [keyof TraitState, number][];
  return [...entries]
    .sort((a, b) => a[1] - b[1])
    .slice(0, take)
    .map(([name, value]) => ({ name, value }));
}

// Stagger animation container
const containerVariants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.1 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } },
};

export default function ResultPage() {
  const router = useRouter();
  const { result, sessionId, setResult, resetAssessment } = useAssessment();
  const [advice, setAdvice] = useState<AdviceResponse | null>(null);
  const [adviceError, setAdviceError] = useState<string | null>(null);
  const [adviceLoading, setAdviceLoading] = useState(false);
  const [restoreLoading, setRestoreLoading] = useState(false);

  useEffect(() => {
    if (result || !sessionId) return;
    let cancelled = false;
    setRestoreLoading(true);
    fetchAssessmentResult(sessionId)
      .then((serverResult) => {
        if (cancelled) return;
        setResult({
          best_match: serverResult.best_match,
          alternatives: serverResult.alternatives,
          confidence: serverResult.confidence,
          state: serverResult.state,
        });
      })
      .catch(() => {
        if (!cancelled) router.replace("/");
      })
      .finally(() => {
        if (!cancelled) setRestoreLoading(false);
      });
    return () => {
      cancelled = true;
    };
  }, [result, sessionId, setResult, router]);

  useEffect(() => {
    if (!result) return;
    const { state, best_match } = result;
    setAdviceLoading(true);
    setAdviceError(null);
    fetchCareerAdvice({
      analytical: state.analytical,
      creativity: state.creativity,
      social: state.social,
      risk: state.risk,
      discipline: state.discipline,
      career: best_match.role,
    })
      .then(setAdvice)
      .catch((e) => {
        const msg =
          e instanceof ApiError
            ? e.message
            : e instanceof Error
              ? e.message
              : "Could not load personalized advice.";
        setAdviceError(msg);
      })
      .finally(() => setAdviceLoading(false));
  }, [result]);

  const bullets = useMemo(
    () => (advice ? explanationToBullets(advice.explanation) : []),
    [advice]
  );

  const weakest = useMemo(
    () => (result ? weakTraits(result.state) : []),
    [result]
  );

  if (restoreLoading || !result) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-slate-50">
        <LoadingSpinner label="Restoring your results..." />
      </main>
    );
  }

  const altTwo = result.alternatives.slice(0, 2);

  return (
    <main className="min-h-screen bg-slate-50 px-4 py-10 sm:py-16">
      <div className="mx-auto max-w-5xl">
        <header className="mb-10 flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-slate-200 pb-6">
          <div>
            <h1 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
              Analysis Complete
            </h1>
            <p className="mt-2 text-slate-500 font-medium">
              We've processed your responses to find the optimal career alignment.
            </p>
          </div>
          <Button
            variant="secondary"
            onClick={() => {
              resetAssessment();
              router.push("/");
            }}
            className="flex items-center gap-2 rounded-lg"
          >
            <RefreshCcw className="h-4 w-4" />
            Start Over
          </Button>
        </header>

        <motion.div 
          variants={containerVariants}
          initial="hidden"
          animate="show"
          className="grid grid-cols-1 lg:grid-cols-3 gap-8"
        >
          {/* Main Column */}
          <div className="lg:col-span-2 flex flex-col gap-8">
            <motion.div variants={itemVariants}>
              <ResultCard match={result.best_match} highlight />
            </motion.div>

            <motion.div variants={itemVariants}>
              <h2 className="mb-4 flex items-center gap-2 text-lg font-bold tracking-tight text-slate-800">
                <Target className="h-5 w-5 text-indigo-500" />
                Why this matches you
              </h2>
              <Card glassmorphic>
                {adviceLoading ? (
                  <LoadingSpinner label="Synthesizing AI insights..." />
                ) : adviceError ? (
                  <p className="text-sm text-red-600 font-medium" role="alert">
                    {adviceError}
                  </p>
                ) : (
                  <ul className="space-y-4 text-slate-700">
                    {bullets.map((line, i) => (
                      <li key={i} className="flex gap-3 text-[15px] leading-relaxed">
                        <Sparkles className="h-5 w-5 shrink-0 text-indigo-400 mt-0.5" />
                        <span>{line}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </Card>
            </motion.div>

            <motion.div variants={itemVariants}>
              <h2 className="mb-4 flex items-center gap-2 text-lg font-bold tracking-tight text-slate-800">
                <Compass className="h-5 w-5 text-indigo-500" />
                Actionable Roadmap
              </h2>
              <Card>
                {adviceLoading ? (
                  <div className="py-8"><LoadingSpinner label="Generating your roadmap..." /></div>
                ) : adviceError ? null : (
                  <RoadmapStepper steps={advice?.roadmap || []} />
                )}
              </Card>
            </motion.div>
          </div>

          {/* Sidebar */}
          <div className="flex flex-col gap-8">
            <motion.div variants={itemVariants}>
              <h2 className="mb-4 flex items-center gap-2 text-lg font-bold tracking-tight text-slate-800">
                <Brain className="h-5 w-5 text-indigo-500" />
                Trait Profile
              </h2>
              <Card className="flex flex-col items-center">
                <p className="text-xs font-semibold uppercase tracking-wider text-slate-400 self-start mb-2">Cognitive Map</p>
                <TraitChart state={result.state} />
              </Card>
            </motion.div>

            <motion.div variants={itemVariants}>
              <h2 className="mb-4 text-sm font-bold uppercase tracking-wide text-slate-500">
                Strong Alternatives
              </h2>
              <div className="flex flex-col gap-3">
                {altTwo.length ? (
                  altTwo.map((m) => (
                    <ResultCard key={m.role} match={m} />
                  ))
                ) : (
                  <p className="text-sm text-slate-500">No alternatives found.</p>
                )}
              </div>
            </motion.div>

            <motion.div variants={itemVariants}>
              <h2 className="mb-4 text-sm font-bold uppercase tracking-wide text-slate-500">
                Skill Gap Focus
              </h2>
              <Card>
                <ul className="mb-5 flex flex-wrap gap-2">
                  {weakest.map(({ name, value }) => (
                    <li
                      key={name}
                      className="rounded-full bg-amber-50 px-3 py-1 text-xs font-bold uppercase tracking-wide text-amber-700 ring-1 ring-amber-200/60"
                    >
                      {name} <span className="opacity-75">({Math.round(value * 100)}%)</span>
                    </li>
                  ))}
                </ul>
                {advice?.skill_gap?.length ? (
                  <ul className="space-y-3 border-t border-slate-100 pt-5">
                    {advice.skill_gap.map((item, i) => (
                      <li
                        key={i}
                        className="flex gap-2 text-sm font-medium leading-relaxed text-slate-600 before:mt-2 before:h-1.5 before:w-1.5 before:shrink-0 before:rounded-full before:bg-amber-400 before:content-['']"
                      >
                        {item}
                      </li>
                    ))}
                  </ul>
                ) : !adviceLoading && !adviceError ? (
                  <p className="text-sm text-slate-500">No specific skill gaps identified.</p>
                ) : null}
              </Card>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </main>
  );
}
