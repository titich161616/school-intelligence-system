"use client";
import { useState, useMemo } from "react";
import { SectionCard, Avatar, Pill, Tone } from "@/components/school/ui";
import { Modal } from "@/components/ui/modal";
import { useToast } from "@/components/school/Toast";

type Action = { id: string; task: string; grade: string; subject: string; risk: "High" | "Medium"; owner: string; due: string; done: boolean };
const SEED: Action[] = [
  { id: "a1", task: "Run Fractions & Ratios bootcamp before Mock 4", grade: "Grade 8", subject: "Math", risk: "High", owner: "Ms. Priya", due: "May 24", done: false },
  { id: "a2", task: "Assign algebraic-manipulation micro-lessons to 29 students", grade: "Grade 7", subject: "Math", risk: "High", owner: "Mr. Idris", due: "May 22", done: false },
  { id: "a3", task: "Add 2 inference passages per week to lift reading", grade: "Grade 6", subject: "English", risk: "Medium", owner: "Ms. Lena", due: "May 26", done: false },
  { id: "a4", task: "Pair borderline C/D students with peer mentors", grade: "Grade 8", subject: "Math", risk: "Medium", owner: "Mr. Idris", due: "May 28", done: true },
  { id: "a5", task: "Reteach data-interpretation to Grade 7 B", grade: "Grade 7", subject: "Science", risk: "Medium", owner: "Mr. Omar", due: "May 30", done: false },
];
const riskTone: Record<string, Tone> = { High: "error", Medium: "warning" };

export default function ReadinessActionQueue() {
  const { show } = useToast();
  const [items, setItems] = useState(SEED);
  const [grade, setGrade] = useState("All grades");
  const [risk, setRisk] = useState("All risk");
  const [report, setReport] = useState(false);

  const grades = ["All grades", ...Array.from(new Set(SEED.map((s) => s.grade)))];
  const filtered = useMemo(() => items.filter((i) => (grade === "All grades" || i.grade === grade) && (risk === "All risk" || i.risk === risk)), [items, grade, risk]);
  const open = filtered.filter((i) => !i.done).length;
  const toggle = (id: string) => setItems((p) => p.map((i) => (i.id === id ? { ...i, done: !i.done } : i)));
  const selCls = "rounded-lg border border-gray-200 bg-transparent px-3 py-2 text-sm text-gray-600 focus:outline-none dark:border-gray-700 dark:text-gray-300";

  return (
    <>
      <SectionCard
        title="Readiness Action Queue"
        action={
          <div className="flex items-center gap-2">
            <select value={grade} onChange={(e) => setGrade(e.target.value)} className={selCls}>{grades.map((g) => <option key={g}>{g}</option>)}</select>
            <select value={risk} onChange={(e) => setRisk(e.target.value)} className={selCls}>{["All risk", "High", "Medium"].map((r) => <option key={r}>{r}</option>)}</select>
            <button onClick={() => setReport(true)} className="rounded-lg bg-brand-500 px-3 py-2 text-sm font-medium text-white hover:bg-brand-600">Report</button>
          </div>
        }
      >
        <p className="mb-3 text-xs text-gray-400">{open} open · {filtered.length - open} done · generated from readiness gaps</p>
        <div className="space-y-2">
          {filtered.map((a) => (
            <div key={a.id} className={`flex flex-wrap items-center justify-between gap-3 rounded-xl border p-3 ${a.done ? "border-success-200 bg-success-50 dark:border-success-500/20 dark:bg-success-500/10" : "border-gray-100 dark:border-gray-800"}`}>
              <div className="flex items-start gap-3">
                <button onClick={() => toggle(a.id)} className={`mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full text-[10px] ${a.done ? "bg-success-500 text-white" : "border border-gray-300 text-transparent dark:border-gray-600"}`}>✓</button>
                <div>
                  <p className={`text-sm font-medium ${a.done ? "text-gray-400 line-through dark:text-gray-500" : "text-gray-800 dark:text-white/90"}`}>{a.task}</p>
                  <p className="text-xs text-gray-400">{a.grade} · {a.subject} · due {a.due}</p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <Pill tone={riskTone[a.risk]}>{a.risk}</Pill>
                <span className="flex items-center gap-1.5 text-xs text-gray-500 dark:text-gray-400"><Avatar name={a.owner} size={20} /> {a.owner}</span>
              </div>
            </div>
          ))}
          {filtered.length === 0 && <p className="py-6 text-center text-sm text-gray-400">No actions match these filters.</p>}
        </div>
      </SectionCard>

      <Modal isOpen={report} onClose={() => setReport(false)} className="m-4 max-w-lg p-6">
        <p className="text-xs font-medium uppercase text-gray-400">Report preview</p>
        <h3 className="text-lg font-semibold text-gray-800 dark:text-white/90">Board Readiness — Action Summary</h3>
        <p className="text-sm text-gray-400">Spring Term 2026 · generated today</p>
        <div className="mt-4 grid grid-cols-3 gap-3">
          <div className="rounded-xl border border-gray-100 p-3 text-center dark:border-gray-800"><p className="text-xl font-bold text-gray-800 dark:text-white/90">81%</p><p className="text-xs text-gray-400">Readiness</p></div>
          <div className="rounded-xl border border-gray-100 p-3 text-center dark:border-gray-800"><p className="text-xl font-bold text-error-500">{items.filter((i) => !i.done).length}</p><p className="text-xs text-gray-400">Open actions</p></div>
          <div className="rounded-xl border border-gray-100 p-3 text-center dark:border-gray-800"><p className="text-xl font-bold text-success-600">{items.filter((i) => i.done).length}</p><p className="text-xs text-gray-400">Completed</p></div>
        </div>
        <div className="mt-4 max-h-48 space-y-1.5 overflow-y-auto">
          {items.map((i) => (
            <div key={i.id} className="flex items-center justify-between text-sm">
              <span className="text-gray-600 dark:text-gray-300">{i.task}</span>
              <Pill tone={i.done ? "success" : riskTone[i.risk]}>{i.done ? "Done" : i.due}</Pill>
            </div>
          ))}
        </div>
        <div className="mt-5 flex justify-end gap-2">
          <button onClick={() => setReport(false)} className="rounded-lg border border-gray-200 px-4 py-2.5 text-sm font-medium text-gray-700 hover:bg-gray-50 dark:border-gray-700 dark:text-gray-300">Close</button>
          <button onClick={() => { show("Readiness report exported (PDF)"); setReport(false); }} className="rounded-lg bg-brand-500 px-5 py-2.5 text-sm font-medium text-white hover:bg-brand-600">Export PDF</button>
        </div>
      </Modal>
    </>
  );
}
