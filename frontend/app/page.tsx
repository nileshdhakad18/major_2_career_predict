"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight, Sparkles } from "lucide-react";
import { Button } from "@/components/Button";
import { useAssessment } from "@/context/AssessmentContext";
import { startAssessment } from "@/lib/api";
import { ApiError } from "@/lib/types";

export default function HomePage() {
  const router = useRouter();
  const { setSessionFromStart } = useAssessment();
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  async function handleStart() {
    setError(null);
    setLoading(true);
    try {
      const data = await startAssessment();
      setSessionFromStart(data.session_id, data.question);
      router.push("/assessment");
    } catch (e) {
      const msg =
        e instanceof ApiError
          ? e.message
          : e instanceof Error
            ? e.message
            : "Something went wrong.";
      setError(msg);
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden bg-slate-50 px-4 py-16">
      {/* Background Gradients */}
      <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-[20%] -left-[10%] h-[50%] w-[50%] rounded-full bg-indigo-300/20 blur-[120px]" />
        <div className="absolute top-[20%] -right-[10%] h-[60%] w-[40%] rounded-full bg-violet-300/20 blur-[120px]" />
      </div>

      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="z-10 mx-auto max-w-2xl text-center"
      >
        <motion.div 
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ delay: 0.2, duration: 0.5 }}
          className="mx-auto mb-8 flex w-fit items-center gap-2 rounded-full border border-indigo-200/50 bg-white/60 px-4 py-1.5 text-sm font-semibold tracking-wide text-indigo-700 shadow-sm backdrop-blur-md"
        >
          <Sparkles className="h-4 w-4" />
          <span>AI-Powered Insights</span>
        </motion.div>

        <h1 className="text-5xl sm:text-7xl font-extrabold tracking-tight text-slate-900 leading-[1.1]">
          Discover your optimal <span className="bg-gradient-to-r from-indigo-600 to-violet-500 bg-clip-text text-transparent">career path</span>
        </h1>
        
        <p className="mt-6 text-lg sm:text-xl text-slate-600 font-medium leading-relaxed max-w-xl mx-auto">
          Our adaptive AI evaluates your unique traits and skills to recommend careers where you will truly thrive.
        </p>

        <div className="mt-10 flex flex-col items-center gap-4">
          <Button
            onClick={handleStart}
            disabled={loading}
            className="group relative overflow-hidden rounded-full px-8 py-4 text-lg"
          >
            <span className="relative z-10 flex items-center gap-2">
              {loading ? "Starting Assessment..." : "Start Assessment"}
              {!loading && <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />}
            </span>
            {/* Shimmer effect */}
            <div className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/20 to-transparent transition-transform duration-1000 group-hover:translate-x-full" />
          </Button>

          <p className="text-sm font-medium text-slate-400">Takes only 2 minutes</p>
        </div>

        {error && (
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="mt-6 mx-auto max-w-md rounded-xl border border-red-200 bg-red-50/80 backdrop-blur-sm px-4 py-3 text-sm text-red-800 shadow-sm"
            role="alert"
          >
            {error}
          </motion.p>
        )}
      </motion.div>
    </main>
  );
}
