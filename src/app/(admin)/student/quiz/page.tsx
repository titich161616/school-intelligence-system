"use client";
import { useState, useEffect, useCallback } from "react";
import Link from "next/link";
import { PageHeader, SectionCard, ProgressBar, Pill } from "@/components/school/ui";

type Q = { q: string; options: string[]; correct: number; topic: string };
const QUESTIONS: Q[] = [
  { q: "What is 3/4 + 1/8?", options: ["7/8", "4/12", "1/2", "5/8"], correct: 0, topic: "Fractions" },
  { q: "Convert 0.25 to a fraction in lowest terms.", options: ["1/5", "1/4", "2/5", "1/2"], correct: 1, topic: "Decimals" },
  { q: "Which fraction is the largest?", options: ["2/3", "3/5", "5/8", "7/12"], correct: 0, topic: "Fractions" },
  { q: "Simplify 6/9 to its lowest terms.", options: ["2/3", "3/4", "1/2", "4/6"], correct: 0, topic: "Fractions" },
  { q: "What is 1/2 of 3/5?", options: ["3/10", "2/5", "3/7", "1/5"], correct: 0, topic: "Ratios" },
];
const DURATION = 8 * 60; // 8 minutes

export default function StudentQuizAttempt() {
  const [started, setStarted] = useState(false);
  const [idx, setIdx] = useState(0);
  const [answers, setAnswers] = useState<(number | null)[]>(Array(QUESTIONS.length).fill(null));
  const [submitted, setSubmitted] = useState(false);
  const [left, setLeft] = useState(DURATION);

  const submit = useCallback(() => setSubmitted(true), []);

  useEffect(() => {
    if (!started || submitted) return;
    if (left <= 0) { submit(); return; }
    const t = setInterval(() => setLeft((s) => s - 1), 1000);
    return () => clearInterval(t);
  }, [started, submitted, left, submit]);

  const mm = String(Math.floor(left / 60)).padStart(2, "0");
  const ss = String(left % 60).padStart(2, "0");
  const answered = answers.filter((a) => a !== null).length;
  const score = answers.reduce<number>((acc, a, i) => acc + (a === QUESTIONS[i].correct ? 1 : 0), 0);
  const pct = Math.round((score / QUESTIONS.length) * 100);
  const pick = (oi: number) => setAnswers((p) => p.map((a, i) => (i === idx ? oi : a)));

  /* ---- Start screen ---- */
  if (!started) {
    return (
      <div>
        <PageHeader title="Weekly Quiz — Fractions & Decimals" subtitle="Grade 6 Math · Ms. Ayesha" badge={<Pill tone="brand">Ready</Pill>} />
        <SectionCard>
          <div className="mx-auto max-w-md py-6 text-center">
            <div className="mx-auto mb-4 flex size-16 items-center justify-center rounded-2xl bg-brand-50 text-3xl dark:bg-brand-500/10">📝</div>
            <h2 className="text-lg font-semibold text-gray-800 dark:text-white/90">Ready to start?</h2>
            <div className="mt-4 grid grid-cols-3 gap-3 text-sm">
              <div className="rounded-xl border border-gray-100 p-3 dark:border-gray-800"><p className="text-lg font-bold text-gray-800 dark:text-white/90">{QUESTIONS.length}</p><p className="text-xs text-gray-400">Questions</p></div>
              <div className="rounded-xl border border-gray-100 p-3 dark:border-gray-800"><p className="text-lg font-bold text-gray-800 dark:text-white/90">8:00</p><p className="text-xs text-gray-400">Time limit</p></div>
              <div className="rounded-xl border border-gray-100 p-3 dark:border-gray-800"><p className="text-lg font-bold text-gray-800 dark:text-white/90">1</p><p className="text-xs text-gray-400">Attempt</p></div>
            </div>
            <p className="mt-4 text-xs text-gray-400">The timer starts when you begin. Your answers save as you go.</p>
            <button onClick={() => setStarted(true)} className="mt-5 w-full rounded-lg bg-brand-500 px-5 py-3 text-sm font-medium text-white hover:bg-brand-600">Start Quiz →</button>
          </div>
        </SectionCard>
      </div>
    );
  }

  /* ---- Result screen ---- */
  if (submitted) {
    return (
      <div>
        <PageHeader title="Quiz Submitted" subtitle="Weekly Quiz — Fractions & Decimals" badge={<Pill tone={pct >= 60 ? "success" : "warning"}>{pct >= 60 ? "Passed" : "Keep practising"}</Pill>} />
        <div className="grid grid-cols-12 gap-6">
          <div className="col-span-12 xl:col-span-4">
            <SectionCard title="Your Score">
              <div className="flex flex-col items-center py-4">
                <div className={`flex size-28 items-center justify-center rounded-full text-3xl font-bold ${pct >= 60 ? "bg-success-50 text-success-600 dark:bg-success-500/10" : "bg-warning-50 text-orange-500 dark:bg-warning-500/10"}`}>{pct}%</div>
                <p className="mt-3 text-sm text-gray-600 dark:text-gray-300">{score} of {QUESTIONS.length} correct</p>
                <Link href="/student/practice" className="mt-4 w-full rounded-lg bg-brand-500 px-4 py-2.5 text-center text-sm font-medium text-white hover:bg-brand-600">Practise weak topics →</Link>
              </div>
            </SectionCard>
          </div>
          <div className="col-span-12 xl:col-span-8">
            <SectionCard title="Review Answers">
              <div className="space-y-3">
                {QUESTIONS.map((q, i) => {
                  const correct = answers[i] === q.correct;
                  return (
                    <div key={i} className={`rounded-xl border p-3 ${correct ? "border-success-200 bg-success-50 dark:border-success-500/20 dark:bg-success-500/10" : "border-error-200 bg-error-50 dark:border-error-500/20 dark:bg-error-500/10"}`}>
                      <div className="flex items-start justify-between gap-2">
                        <p className="text-sm font-medium text-gray-800 dark:text-white/90">{i + 1}. {q.q}</p>
                        <span className={correct ? "text-success-600" : "text-error-500"}>{correct ? "✓" : "✕"}</span>
                      </div>
                      <p className="mt-1 text-xs text-gray-500 dark:text-gray-400">Your answer: {answers[i] === null ? "—" : q.options[answers[i]!]} · Correct: {q.options[q.correct]}</p>
                    </div>
                  );
                })}
              </div>
            </SectionCard>
          </div>
        </div>
      </div>
    );
  }

  /* ---- Attempt screen ---- */
  const q = QUESTIONS[idx];
  return (
    <div>
      <PageHeader title="Weekly Quiz — Fractions & Decimals" subtitle="Answer each question, then submit." />
      <div className="mb-4 flex items-center justify-between rounded-2xl border border-gray-200 bg-white px-5 py-3 dark:border-gray-800 dark:bg-white/[0.03]">
        <span className="text-sm text-gray-500 dark:text-gray-400">Question {idx + 1} of {QUESTIONS.length} · {answered} answered</span>
        <span className={`flex items-center gap-2 rounded-lg px-3 py-1.5 text-sm font-semibold ${left < 60 ? "bg-error-50 text-error-600 dark:bg-error-500/10" : "bg-brand-25 text-brand-600 dark:bg-brand-500/10"}`}>⏱ {mm}:{ss}</span>
      </div>
      <ProgressBar value={((idx + 1) / QUESTIONS.length) * 100} tone="brand" className="mb-6" />

      <SectionCard>
        <p className="mb-1 text-xs font-medium uppercase text-gray-400">{q.topic}</p>
        <p className="text-base font-medium text-gray-800 dark:text-white/90">{idx + 1}. {q.q}</p>
        <div className="mt-4 space-y-2">
          {q.options.map((o, oi) => (
            <button key={oi} onClick={() => pick(oi)} className={`flex w-full items-center gap-3 rounded-xl border px-4 py-3 text-left text-sm transition ${answers[idx] === oi ? "border-brand-500 bg-brand-25 dark:bg-brand-500/10" : "border-gray-200 hover:border-brand-200 dark:border-gray-700"}`}>
              <span className={`flex size-6 items-center justify-center rounded-full text-xs font-semibold ${answers[idx] === oi ? "bg-brand-500 text-white" : "bg-gray-100 text-gray-500 dark:bg-gray-700"}`}>{String.fromCharCode(65 + oi)}</span>
              <span className="text-gray-700 dark:text-gray-300">{o}</span>
            </button>
          ))}
        </div>
        <div className="mt-6 flex items-center justify-between">
          <button onClick={() => setIdx((i) => Math.max(0, i - 1))} disabled={idx === 0} className="rounded-lg border border-gray-200 px-4 py-2.5 text-sm font-medium text-gray-700 hover:bg-gray-50 disabled:opacity-40 dark:border-gray-700 dark:text-gray-300">← Previous</button>
          {idx < QUESTIONS.length - 1 ? (
            <button onClick={() => setIdx((i) => Math.min(QUESTIONS.length - 1, i + 1))} className="rounded-lg bg-brand-500 px-5 py-2.5 text-sm font-medium text-white hover:bg-brand-600">Next →</button>
          ) : (
            <button onClick={submit} className="rounded-lg bg-success-500 px-5 py-2.5 text-sm font-medium text-white hover:bg-success-600">Submit Quiz</button>
          )}
        </div>
      </SectionCard>
    </div>
  );
}
