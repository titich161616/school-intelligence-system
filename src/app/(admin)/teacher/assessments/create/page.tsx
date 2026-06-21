"use client";
import { useState } from "react";
import Link from "next/link";
import { PageHeader, SectionCard, Pill } from "@/components/school/ui";
import { ActionButton } from "@/components/school/Toast";
import { DonutChart } from "@/components/school/charts";

const STEPS = ["Details", "Blueprint", "Review", "Publish"];

const QUESTIONS = [
  { type: "MCQ", marks: 2, q: "What is the decimal equivalent of 3/4?" },
  { type: "MCQ", marks: 2, q: "Which of the following is equivalent to 0.6?" },
  { type: "MCQ", marks: 2, q: "Arrange these decimals in ascending order: 0.45, 0.4, 0.54, 0.5" },
  { type: "Short", marks: 2, q: "Convert 7/8 into a decimal. Show your working." },
  { type: "Short", marks: 2, q: "A bag contains 2.5 kg of rice. Another bag contains 1.75 kg. How much rice is there in total?" },
  { type: "MCQ", marks: 2, q: "Which fraction is greater: 2/3 or 3/5?" },
  { type: "Problem", marks: 4, q: "A recipe needs 3/4 cup of sugar. If you make half the recipe, how much sugar do you need?" },
  { type: "MCQ", marks: 2, q: "Round 4.678 to two decimal places." },
];

export default function CreateAssessment() {
  const [step, setStep] = useState(1);
  const [answerKey, setAnswerKey] = useState(true);
  const [worksheet, setWorksheet] = useState(true);

  return (
    <div>
      <PageHeader title="Create Assessment" subtitle="Configure the structure and content of your assessment." />

      {/* Stepper */}
      <div className="mb-6 flex items-center justify-center gap-2 rounded-2xl border border-gray-200 bg-white px-4 py-4 dark:border-gray-800 dark:bg-white/[0.03]">
        {STEPS.map((s, i) => {
          const n = i + 1;
          const active = n === step;
          const done = n < step;
          return (
            <div key={s} className="flex items-center">
              <button onClick={() => setStep(n)} className="flex items-center gap-2">
                <span className={`flex size-8 items-center justify-center rounded-full text-sm font-semibold ${
                  done ? "bg-success-500 text-white" : active ? "bg-brand-500 text-white" : "bg-gray-100 text-gray-400 dark:bg-gray-800"
                }`}>{done ? "✓" : n}</span>
                <span className={`hidden text-sm font-medium sm:inline ${active ? "text-gray-800 dark:text-white/90" : "text-gray-400"}`}>{s}</span>
              </button>
              {i < STEPS.length - 1 && <span className={`mx-3 h-px w-8 sm:w-16 ${done ? "bg-success-500" : "bg-gray-200 dark:bg-gray-700"}`} />}
            </div>
          );
        })}
      </div>

      <div className="grid grid-cols-12 gap-6">
        {/* Setup */}
        <div className="col-span-12 xl:col-span-3">
          <SectionCard title="Assessment Setup">
            <div className="space-y-4">
              <F label="Class"><Sel opts={["Grade 6 Math", "Grade 7 Science", "Grade 8 English"]} /></F>
              <F label="Assessment Type"><Sel opts={["Chapter Quiz", "Weekly Quiz", "Diagnostic", "Exam"]} /></F>
              <F label="Coverage"><Sel opts={["Ch. 4 — Fractions & Decimals", "Ch. 5 — Ratio & Proportion"]} /></F>
              <div>
                <p className="mb-2 text-xs font-medium text-gray-500 dark:text-gray-400">Difficulty Mix</p>
                <div className="grid grid-cols-3 gap-2 text-center">
                  <Diff label="Easy" pct="30%" tone="success" />
                  <Diff label="Medium" pct="50%" tone="warning" />
                  <Diff label="Hard" pct="20%" tone="error" />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <F label="Total Marks"><Inp v="20" /></F>
                <F label="Questions"><Inp v="10" /></F>
              </div>
              <F label="Duration"><Sel opts={["25 mins", "30 mins", "45 mins"]} /></F>
            </div>
          </SectionCard>
        </div>

        {/* Preview */}
        <div className="col-span-12 xl:col-span-6">
          <SectionCard title="Generated Assessment Preview" action={<Pill tone="brand">10 Questions</Pill>}>
            <div className="space-y-3">
              {QUESTIONS.map((q, i) => (
                <div key={i} className="rounded-xl border border-gray-100 p-4 dark:border-gray-800">
                  <div className="mb-2 flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-semibold text-gray-400">{i + 1}.</span>
                      <Pill tone={q.type === "MCQ" ? "brand" : q.type === "Short" ? "purple" : "info"}>{q.type}</Pill>
                    </div>
                    <span className="text-xs text-gray-400">{q.marks} marks</span>
                  </div>
                  <p className="text-sm text-gray-700 dark:text-gray-300">{q.q}</p>
                  {q.type === "MCQ" && (
                    <div className="mt-2 grid grid-cols-2 gap-2 text-xs text-gray-500 dark:text-gray-400">
                      {["A", "B", "C", "D"].map((o) => <span key={o} className="rounded-md border border-gray-100 px-2 py-1 dark:border-gray-800">{o}.  Option {o}</span>)}
                    </div>
                  )}
                </div>
              ))}
              <p className="pt-1 text-center text-sm font-medium text-brand-500">View all 10 questions →</p>
            </div>
          </SectionCard>
        </div>

        {/* Mix + options */}
        <div className="col-span-12 space-y-6 xl:col-span-3">
          <SectionCard title="Question Mix">
            <DonutChart labels={["MCQ", "Short Answer", "Problem Solving"]} series={[6, 3, 1]} total="10" height={200} />
          </SectionCard>
          <SectionCard title="Difficulty Distribution">
            <div className="space-y-3">
              <DiffBar label="Easy" pct={30} tone="success" />
              <DiffBar label="Medium" pct={50} tone="warning" />
              <DiffBar label="Hard" pct={20} tone="error" />
            </div>
          </SectionCard>
          <SectionCard title="Assessment Options">
            <div className="space-y-3">
              <Toggle label="Include Answer Key" desc="Add scoring rubric" on={answerKey} set={setAnswerKey} />
              <Toggle label="Include Worksheet Version" desc="Printable practice sheet" on={worksheet} set={setWorksheet} />
            </div>
          </SectionCard>
        </div>
      </div>

      {/* Actions */}
      <div className="mt-6 flex flex-wrap items-center justify-end gap-2 rounded-2xl border border-gray-200 bg-white px-5 py-4 dark:border-gray-800 dark:bg-white/[0.03]">
        <ActionButton toast="Regenerating questions…" tone="info" className="rounded-lg border border-gray-200 px-4 py-2.5 text-sm font-medium text-gray-700 hover:bg-gray-50 dark:border-gray-700 dark:text-gray-300">↻ Regenerate</ActionButton>
        <ActionButton toast="Draft saved" tone="info" className="rounded-lg border border-gray-200 px-4 py-2.5 text-sm font-medium text-gray-700 hover:bg-gray-50 dark:border-gray-700 dark:text-gray-300">Save Draft</ActionButton>
        {step < STEPS.length ? (
          <button onClick={() => setStep((s) => Math.min(STEPS.length, s + 1))} className="rounded-lg bg-brand-500 px-5 py-2.5 text-sm font-medium text-white hover:bg-brand-600">Next: {STEPS[step]} →</button>
        ) : (
          <Link href="/teacher/assessments" className="rounded-lg bg-brand-500 px-5 py-2.5 text-sm font-medium text-white hover:bg-brand-600">Approve &amp; Create</Link>
        )}
      </div>
    </div>
  );
}

function F({ label, children }: { label: string; children: React.ReactNode }) {
  return <div><label className="mb-1.5 block text-xs font-medium text-gray-500 dark:text-gray-400">{label}</label>{children}</div>;
}
function Sel({ opts }: { opts: string[] }) {
  return <select className="w-full rounded-lg border border-gray-200 bg-transparent px-3 py-2.5 text-sm text-gray-700 focus:border-brand-300 focus:outline-none dark:border-gray-700 dark:text-gray-300">{opts.map((o) => <option key={o}>{o}</option>)}</select>;
}
function Inp({ v }: { v: string }) {
  return <input defaultValue={v} className="w-full rounded-lg border border-gray-200 bg-transparent px-3 py-2.5 text-sm text-gray-700 focus:border-brand-300 focus:outline-none dark:border-gray-700 dark:text-gray-300" />;
}
function Diff({ label, pct, tone }: { label: string; pct: string; tone: "success" | "warning" | "error" }) {
  const bg = { success: "bg-success-50 text-success-600", warning: "bg-warning-50 text-orange-500", error: "bg-error-50 text-error-600" }[tone];
  return <div className={`rounded-lg py-2 ${bg}`}><p className="text-xs">{label}</p><p className="text-sm font-bold">{pct}</p></div>;
}
function DiffBar({ label, pct, tone }: { label: string; pct: number; tone: "success" | "warning" | "error" }) {
  const bg = { success: "bg-success-500", warning: "bg-warning-500", error: "bg-error-500" }[tone];
  return (
    <div>
      <div className="mb-1 flex justify-between text-xs"><span className="text-gray-500 dark:text-gray-400">{label}</span><span className="font-medium text-gray-700 dark:text-gray-300">{pct}%</span></div>
      <div className="h-2 w-full overflow-hidden rounded-full bg-gray-100 dark:bg-gray-800"><div className={`h-full rounded-full ${bg}`} style={{ width: `${pct}%` }} /></div>
    </div>
  );
}
function Toggle({ label, desc, on, set }: { label: string; desc: string; on: boolean; set: (v: boolean) => void }) {
  return (
    <div className="flex items-center justify-between">
      <div><p className="text-sm font-medium text-gray-800 dark:text-white/90">{label}</p><p className="text-xs text-gray-400">{desc}</p></div>
      <button onClick={() => set(!on)} className={`relative h-6 w-11 rounded-full transition ${on ? "bg-brand-500" : "bg-gray-200 dark:bg-gray-700"}`}>
        <span className={`absolute top-0.5 size-5 rounded-full bg-white transition ${on ? "left-[22px]" : "left-0.5"}`} />
      </button>
    </div>
  );
}
