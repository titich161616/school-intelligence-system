"use client";
import { useState } from "react";
import { PageHeader, SectionCard, ProgressBar, Pill } from "@/components/school/ui";

const QUESTIONS = [
  { q: "Which fraction is equivalent to 1/2?", options: ["2/4", "1/3", "3/5", "2/3"], answer: 0 },
  { q: "What is 3/4 as a decimal?", options: ["0.34", "0.75", "0.43", "0.50"], answer: 1 },
  { q: "Which is greater: 2/3 or 3/5?", options: ["3/5", "They are equal", "2/3", "Cannot tell"], answer: 2 },
];

export default function PracticePage() {
  const [idx, setIdx] = useState(0);
  const [picked, setPicked] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const q = QUESTIONS[idx];
  const answered = picked !== null;

  const pick = (i: number) => {
    if (answered) return;
    setPicked(i);
    if (i === q.answer) setScore((s) => s + 1);
  };
  const next = () => {
    setPicked(null);
    setIdx((i) => (i + 1) % QUESTIONS.length);
  };

  return (
    <div>
      <PageHeader title="Practice — Fractions" subtitle="Adaptive practice tuned to your weak topics." badge={<Pill tone="brand">Question {idx + 1} of {QUESTIONS.length}</Pill>} />

      <div className="mx-auto max-w-2xl">
        <ProgressBar value={((idx + (answered ? 1 : 0)) / QUESTIONS.length) * 100} tone="brand" className="mb-6" />

        <SectionCard>
          <p className="text-lg font-medium text-gray-800 dark:text-white/90">{q.q}</p>
          <div className="mt-5 space-y-3">
            {q.options.map((o, i) => {
              const correct = i === q.answer;
              const state = !answered ? "idle" : correct ? "correct" : i === picked ? "wrong" : "idle";
              return (
                <button
                  key={o}
                  onClick={() => pick(i)}
                  className={`flex w-full items-center gap-3 rounded-xl border px-4 py-3 text-left text-sm transition ${
                    state === "correct" ? "border-success-400 bg-success-50 dark:bg-success-500/10"
                    : state === "wrong" ? "border-error-400 bg-error-50 dark:bg-error-500/10"
                    : "border-gray-200 hover:border-brand-300 hover:bg-brand-25 dark:border-gray-700 dark:hover:bg-brand-500/10"
                  }`}
                >
                  <span className="flex size-7 items-center justify-center rounded-full border border-gray-300 text-xs font-semibold text-gray-500 dark:border-gray-600">{String.fromCharCode(65 + i)}</span>
                  <span className="text-gray-700 dark:text-gray-300">{o}</span>
                  {state === "correct" && <span className="ml-auto text-success-500">✓</span>}
                  {state === "wrong" && <span className="ml-auto text-error-500">✕</span>}
                </button>
              );
            })}
          </div>

          {answered && (
            <div className="mt-5 flex items-center justify-between rounded-xl bg-gray-50 px-4 py-3 dark:bg-white/[0.03]">
              <span className={`text-sm font-medium ${picked === q.answer ? "text-success-600" : "text-error-600"}`}>
                {picked === q.answer ? "Correct! Nice work." : "Not quite — review the explanation."}
              </span>
              <button onClick={next} className="rounded-lg bg-brand-500 px-4 py-2 text-sm font-medium text-white hover:bg-brand-600">Next →</button>
            </div>
          )}
        </SectionCard>

        <p className="mt-4 text-center text-sm text-gray-400">Score this session: <span className="font-semibold text-gray-700 dark:text-gray-300">{score}</span></p>
      </div>
    </div>
  );
}
