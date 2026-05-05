"use client";

import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { LoadingSpinner } from "@/components/LoadingSpinner";
import { ProgressBar } from "@/components/ProgressBar";
import { QuestionCard } from "@/components/QuestionCard";
import { useAssessment } from "@/context/AssessmentContext";
import { startAssessment, submitAnswer } from "@/lib/api";
import { ApiError } from "@/lib/types";

export default function AssessmentPage() {
  const router = useRouter();
  const {
    sessionId,
    currentQuestion,
    answers,
    maxQuestions,
    result,
    setSessionFromStart,
    setNextQuestion,
    appendAnswer,
    setResult,
  } = useAssessment();

  const [initLoading, setInitLoading] = useState(false);
  const [submitLoading, setSubmitLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [selectedValue, setSelectedValue] = useState<number | null>(null);

  useEffect(() => {
    if (result) {
      router.replace("/result");
      return;
    }
    if (sessionId && currentQuestion) return;

    let cancelled = false;
    setError(null);
    setInitLoading(true);
    startAssessment()
      .then((data) => {
        if (!cancelled) {
          setSessionFromStart(data.session_id, data.question);
        }
      })
      .catch((e) => {
        if (!cancelled) {
          const msg =
            e instanceof ApiError
              ? e.message
              : e instanceof Error
                ? e.message
                : "Could not start assessment.";
          setError(msg);
        }
      })
      .finally(() => {
        if (!cancelled) setInitLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, [result, sessionId, currentQuestion, router, setSessionFromStart]);

  async function handleSelect(answer: number) {
    if (!sessionId || !currentQuestion || submitLoading) return;
    setError(null);
    setSelectedValue(answer);
    setSubmitLoading(true);
    
    // Add artificial delay for "AI processing" effect to make it feel premium
    await new Promise(r => setTimeout(r, 600));

    try {
      const res = await submitAnswer(sessionId, answer);
      appendAnswer(currentQuestion.id, answer);

      if (res.result) {
        setResult(res.result);
        router.push("/result");
        return;
      }

      if (res.question) {
        setNextQuestion(res.question);
        setSelectedValue(null);
      } else {
        setError("Unexpected response: no question or result.");
      }
    } catch (e) {
      const msg =
        e instanceof ApiError
          ? e.message
          : e instanceof Error
            ? e.message
            : "Request failed.";
      setError(msg);
    } finally {
      setSubmitLoading(false);
    }
  }

  const answeredCount = answers.length;
  const progressDenominator = maxQuestions;

  return (
    <main className="relative min-h-screen bg-slate-50 overflow-hidden flex flex-col items-center py-10 sm:py-16">
      {/* Background Gradients */}
      <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
        <div className="absolute top-[10%] left-[20%] h-[40%] w-[40%] rounded-full bg-indigo-300/10 blur-[100px]" />
      </div>

      <div className="z-10 w-full max-w-4xl px-4 flex flex-col items-center">
        <div className="w-full max-w-2xl mb-12">
          <ProgressBar value={answeredCount} max={progressDenominator} />
        </div>

        {error && (
          <motion.p
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="w-full max-w-2xl mb-8 rounded-xl border border-red-200 bg-red-50/80 backdrop-blur-sm px-4 py-3 text-center text-sm text-red-800 shadow-sm"
            role="alert"
          >
            {error}
          </motion.p>
        )}

        <div className="w-full relative flex justify-center min-h-[400px]">
          <AnimatePresence mode="wait">
            {initLoading && !currentQuestion ? (
              <motion.div
                key="loading-init"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                className="absolute inset-0 flex items-center justify-center"
              >
                <LoadingSpinner label="Preparing your adaptive assessment…" />
              </motion.div>
            ) : currentQuestion && submitLoading ? (
              <motion.div
                key="loading-submit"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                className="absolute inset-0 flex items-center justify-center"
              >
                <LoadingSpinner label="AI is analyzing your response..." />
              </motion.div>
            ) : currentQuestion ? (
              <motion.div
                key={currentQuestion.id}
                initial={{ opacity: 0, x: 20, filter: "blur(4px)" }}
                animate={{ opacity: 1, x: 0, filter: "blur(0px)" }}
                exit={{ opacity: 0, x: -20, filter: "blur(4px)" }}
                transition={{ duration: 0.4, ease: "easeInOut" }}
                className="w-full flex justify-center"
              >
                <QuestionCard
                  questionKey={currentQuestion.id}
                  questionText={currentQuestion.text}
                  loading={submitLoading}
                  selectedValue={selectedValue}
                  onSelect={handleSelect}
                />
              </motion.div>
            ) : null}
          </AnimatePresence>
        </div>
      </div>
    </main>
  );
}
