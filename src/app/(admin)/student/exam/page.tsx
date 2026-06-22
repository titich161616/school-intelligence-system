"use client";
import { useState, useEffect, useCallback } from "react";
import Link from "next/link";
import { PageHeader, SectionCard, ProgressBar, Pill } from "@/components/school/ui";

type Q = {
  id: number; section: "A" | "B" | "C"; type: "MCQ" | "Short" | "Long";
  marks: number; q: string; options?: string[]; correct?: number;
};
const QUESTIONS: Q[] = [
  { id: 1, section: "A", type: "MCQ", marks: 1, q: "Which of these equals 3/4?", options: ["6/8", "4/6", "2/3", "5/8"], correct: 0 },
  { id: 2, section: "A", type: "MCQ", marks: 1, q: "0.2 as a fraction is:", options: ["1/2", "1/5", "2/10 only", "1/4"], correct: 1 },
  { id: 3, section: "A", type: "MCQ", marks: 1, q: "The HCF of 12 and 18 is:", options: ["2", "3", "6", "9"], correct: 2 },
  { id: 4, section: "A", type: "MCQ", marks: 1, q: "Simplify 5:10.", options: ["1:2", "2:1", "5:1", "1:5"], correct: 0 },
  { id: 5, section: "A", type: "MCQ", marks: 1, q: "15% of 200 is:", options: ["15", "30", "45", "20"], correct: 1 },
  { id: 6, section: "A", type: "MCQ", marks: 1, q: "Which is largest?", options: ["0.45", "0.5", "0.405", "0.49"], correct: 1 },
  { id: 7, section: "B", type: "Short", marks: 4, q: "A recipe uses flour and sugar in the ratio 3:2. If 600g of flour is used, how much sugar is needed? Show your working." },
  { id: 8, section: "B", type: "Short", marks: 4, q: "Convert 7/8 to a decimal and a percentage. Show each step." },
  { id: 9, section: "B", type: "Short", marks: 4, q: "Find the LCM of 8 and 12, and explain one situation where the LCM is useful." },
  { id: 10, section: "C", type: "Long", marks: 10, q: "A shopkeeper buys 50 items at Rs. 80 each and sells them at a 25% profit. (a) Find the selling price per item. (b) Find the total profit. (c) Explain how the profit changes if 5 items are sold at cost price." },
];
const SECTIONS = [
  { key: "A", label: "Section A — MCQs", note: "6 × 1 mark" },
  { key: "B", label: "Section B — Short", note: "3 × 4 marks" },
  { key: "C", label: "Section C — Long", note: "1 × 10 marks" },
] as const;
const TOTAL = QUESTIONS.reduce((a, q) => a + q.marks, 0);
const DURATION = 45 * 60;

export default function BoardExamAttempt() {
  const [started, setStarted] = useState(false);
  const [idx, setIdx] = useState(0);
  const [mcq, setMcq] = useState<Record<number, number>>({});
  const [text, setText] = useState<Record<number, string>>({});
  const [marked, setMarked] = useState<Set<number>>(new Set());
  const [submitted, setSubmitted] = useState(false);
  const [left, setLeft] = useState(DURATION);

  const submit = useCallback(() => setSubmitted(true), []);
  useEffect(() => {
    if (!started || submitted) return;
    if (left <= 0) { submit(); return; }
    const t = setInterval(() => setLeft((s) => s - 1), 1000);
    return () => clearInterval(t);
  }, [started, submitted, left, submit]);

  const q = QUESTIONS[idx];
  const hh = Math.floor(left / 3600);
  const mm = String(Math.floor((left % 3600) / 60)).padStart(2, "0");
  const ss = String(left % 60).padStart(2, "0");
  const answeredCount = QUESTIONS.filter((x) => (x.type === "MCQ" ? mcq[x.id] !== undefined : (text[x.id] ?? "").trim().length > 0)).length;
  const isAnswered = (x: Q) => (x.type === "MCQ" ? mcq[x.id] !== undefined : (text[x.id] ?? "").trim().length > 0);
  const toggleMark = () => setMarked((p) => { const n = new Set(p); n.has(q.id) ? n.delete(q.id) : n.add(q.id); return n; });

  // scoring
  const scoreFor = (x: Q) => {
    if (x.type === "MCQ") return mcq[x.id] === x.correct ? x.marks : 0;
    const len = (text[x.id] ?? "").trim().length;
    if (len === 0) return 0;
    return Math.round(x.marks * (len > 80 ? 0.85 : len > 30 ? 0.6 : 0.4)); // representative
  };
  const sectionScore = (k: string) => QUESTIONS.filter((x) => x.section === k).reduce((a, x) => a + scoreFor(x), 0);
  const sectionMax = (k: string) => QUESTIONS.filter((x) => x.section === k).reduce((a, x) => a + x.marks, 0);
  const total = QUESTIONS.reduce((a, x) => a + scoreFor(x), 0);
  const pct = Math.round((total / TOTAL) * 100);
  const band = pct >= 80 ? "A" : pct >= 70 ? "B" : pct >= 60 ? "C" : pct >= 50 ? "D" : "E";

  /* ---- Start ---- */
  if (!started) {
    return (
      <div>
        <PageHeader title="Board-Style Mock Exam — Mathematics" subtitle="Federal Board (FBISE) pattern · Paper 1" badge={<Pill tone="purple">Mock</Pill>} />
        <SectionCard>
          <div className="mx-auto max-w-lg py-6 text-center">
            <div className="mx-auto mb-4 flex size-16 items-center justify-center rounded-2xl bg-purple-100 text-3xl dark:bg-purple-500/15">🎓</div>
            <h2 className="text-lg font-semibold text-gray-800 dark:text-white/90">Mathematics — Mock Paper 1</h2>
            <div className="mt-4 grid grid-cols-4 gap-3 text-sm">
              <div className="rounded-xl border border-gray-100 p-3 dark:border-gray-800"><p className="text-lg font-bold text-gray-800 dark:text-white/90">{QUESTIONS.length}</p><p className="text-xs text-gray-400">Questions</p></div>
              <div className="rounded-xl border border-gray-100 p-3 dark:border-gray-800"><p className="text-lg font-bold text-gray-800 dark:text-white/90">{TOTAL}</p><p className="text-xs text-gray-400">Marks</p></div>
              <div className="rounded-xl border border-gray-100 p-3 dark:border-gray-800"><p className="text-lg font-bold text-gray-800 dark:text-white/90">3</p><p className="text-xs text-gray-400">Sections</p></div>
              <div className="rounded-xl border border-gray-100 p-3 dark:border-gray-800"><p className="text-lg font-bold text-gray-800 dark:text-white/90">45m</p><p className="text-xs text-gray-400">Duration</p></div>
            </div>
            <div className="mt-4 space-y-1 text-left text-xs text-gray-500 dark:text-gray-400">
              {SECTIONS.map((s) => <p key={s.key}>• <span className="font-medium text-gray-700 dark:text-gray-300">{s.label}</span> — {s.note}</p>)}
            </div>
            <button onClick={() => setStarted(true)} className="mt-5 w-full rounded-lg bg-brand-500 px-5 py-3 text-sm font-medium text-white hover:bg-brand-600">Begin Exam →</button>
          </div>
        </SectionCard>
      </div>
    );
  }

  /* ---- Result ---- */
  if (submitted) {
    return (
      <div>
        <PageHeader title="Mock Exam Submitted" subtitle="Board-style Mathematics · Paper 1" badge={<Pill tone={pct >= 60 ? "success" : "warning"}>Grade {band}</Pill>} />
        <div className="grid grid-cols-12 gap-6">
          <div className="col-span-12 xl:col-span-4">
            <SectionCard title="Result">
              <div className="flex flex-col items-center py-4">
                <div className={`flex size-28 items-center justify-center rounded-full text-3xl font-bold ${pct >= 60 ? "bg-success-50 text-success-600 dark:bg-success-500/10" : "bg-warning-50 text-orange-500 dark:bg-warning-500/10"}`}>{pct}%</div>
                <p className="mt-3 text-sm text-gray-600 dark:text-gray-300">{total} / {TOTAL} marks · Grade {band}</p>
                <Link href="/student/diagnostic" className="mt-4 w-full rounded-lg bg-brand-500 px-4 py-2.5 text-center text-sm font-medium text-white hover:bg-brand-600">See weak areas →</Link>
              </div>
            </SectionCard>
          </div>
          <div className="col-span-12 xl:col-span-8">
            <SectionCard title="Section Breakdown">
              <div className="space-y-4">
                {SECTIONS.map((s) => {
                  const got = sectionScore(s.key), max = sectionMax(s.key);
                  const sp = Math.round((got / max) * 100);
                  return (
                    <div key={s.key}>
                      <div className="mb-1 flex items-center justify-between text-sm">
                        <span className="font-medium text-gray-700 dark:text-gray-300">{s.label}</span>
                        <span className="text-xs text-gray-500">{got} / {max} marks</span>
                      </div>
                      <ProgressBar value={sp} tone={sp >= 70 ? "success" : sp >= 50 ? "warning" : "error"} />
                    </div>
                  );
                })}
              </div>
              <p className="mt-4 rounded-xl bg-brand-25 p-3 text-xs text-gray-500 dark:bg-brand-500/10 dark:text-gray-400">Long-answer questions are marked by a teacher; provisional AI marks are shown here and feed your board-readiness estimate.</p>
            </SectionCard>
          </div>
        </div>
      </div>
    );
  }

  /* ---- Attempt ---- */
  return (
    <div>
      {/* Top bar */}
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-gray-200 bg-white px-5 py-3 dark:border-gray-800 dark:bg-white/[0.03]">
        <div>
          <p className="text-sm font-semibold text-gray-800 dark:text-white/90">Mathematics — Mock Paper 1</p>
          <p className="text-xs text-gray-400">{answeredCount} of {QUESTIONS.length} answered · {marked.size} marked for review</p>
        </div>
        <div className="flex items-center gap-2">
          <span className={`flex items-center gap-2 rounded-lg px-3 py-1.5 text-sm font-semibold ${left < 300 ? "bg-error-50 text-error-600 dark:bg-error-500/10" : "bg-brand-25 text-brand-600 dark:bg-brand-500/10"}`}>⏱ {hh}:{mm}:{ss}</span>
          <button onClick={submit} className="rounded-lg bg-success-500 px-4 py-1.5 text-sm font-medium text-white hover:bg-success-600">Submit</button>
        </div>
      </div>

      <div className="grid grid-cols-12 gap-6">
        {/* Question navigator */}
        <div className="col-span-12 xl:col-span-3">
          <SectionCard title="Questions">
            {SECTIONS.map((s) => (
              <div key={s.key} className="mb-3">
                <p className="mb-1.5 text-xs font-medium uppercase text-gray-400">{s.label}</p>
                <div className="flex flex-wrap gap-1.5">
                  {QUESTIONS.filter((x) => x.section === s.key).map((x) => {
                    const i = QUESTIONS.indexOf(x);
                    const active = i === idx, ans = isAnswered(x), mk = marked.has(x.id);
                    return (
                      <button key={x.id} onClick={() => setIdx(i)} className={`relative flex size-8 items-center justify-center rounded-lg text-xs font-semibold ${active ? "bg-brand-500 text-white" : ans ? "bg-success-100 text-success-700 dark:bg-success-500/20 dark:text-success-200" : "bg-gray-100 text-gray-500 dark:bg-gray-800"}`}>
                        {x.id}{mk && <span className="absolute -right-0.5 -top-0.5 size-2 rounded-full bg-orange-500" />}
                      </button>
                    );
                  })}
                </div>
              </div>
            ))}
            <div className="mt-2 flex flex-wrap gap-3 text-[11px] text-gray-400">
              <span className="flex items-center gap-1"><span className="size-3 rounded bg-success-100 dark:bg-success-500/20" /> Answered</span>
              <span className="flex items-center gap-1"><span className="size-2 rounded-full bg-orange-500" /> Review</span>
            </div>
          </SectionCard>
        </div>

        {/* Current question */}
        <div className="col-span-12 xl:col-span-9">
          <SectionCard title={`Question ${q.id} · Section ${q.section}`} action={<Pill tone="brand">{q.marks} mark{q.marks > 1 ? "s" : ""}</Pill>}>
            <p className="text-base font-medium text-gray-800 dark:text-white/90">{q.q}</p>

            {q.type === "MCQ" ? (
              <div className="mt-4 space-y-2">
                {q.options!.map((o, oi) => (
                  <button key={oi} onClick={() => setMcq((p) => ({ ...p, [q.id]: oi }))} className={`flex w-full items-center gap-3 rounded-xl border px-4 py-3 text-left text-sm transition ${mcq[q.id] === oi ? "border-brand-500 bg-brand-25 dark:bg-brand-500/10" : "border-gray-200 hover:border-brand-200 dark:border-gray-700"}`}>
                    <span className={`flex size-6 items-center justify-center rounded-full text-xs font-semibold ${mcq[q.id] === oi ? "bg-brand-500 text-white" : "bg-gray-100 text-gray-500 dark:bg-gray-700"}`}>{String.fromCharCode(65 + oi)}</span>
                    <span className="text-gray-700 dark:text-gray-300">{o}</span>
                  </button>
                ))}
              </div>
            ) : (
              <textarea
                value={text[q.id] ?? ""}
                onChange={(e) => setText((p) => ({ ...p, [q.id]: e.target.value }))}
                rows={q.type === "Long" ? 8 : 4}
                placeholder="Write your answer, showing your working…"
                className="mt-4 w-full rounded-xl border border-gray-200 bg-transparent px-3 py-2.5 text-sm text-gray-700 focus:border-brand-300 focus:outline-none dark:border-gray-700 dark:text-gray-300"
              />
            )}

            <div className="mt-6 flex items-center justify-between">
              <button onClick={() => setIdx((i) => Math.max(0, i - 1))} disabled={idx === 0} className="rounded-lg border border-gray-200 px-4 py-2.5 text-sm font-medium text-gray-700 hover:bg-gray-50 disabled:opacity-40 dark:border-gray-700 dark:text-gray-300">← Previous</button>
              <button onClick={toggleMark} className={`rounded-lg border px-4 py-2.5 text-sm font-medium ${marked.has(q.id) ? "border-orange-300 bg-warning-50 text-orange-600 dark:border-orange-500/40 dark:bg-warning-500/10" : "border-gray-200 text-gray-700 hover:bg-gray-50 dark:border-gray-700 dark:text-gray-300"}`}>{marked.has(q.id) ? "✓ Marked" : "⚑ Mark for review"}</button>
              {idx < QUESTIONS.length - 1
                ? <button onClick={() => setIdx((i) => Math.min(QUESTIONS.length - 1, i + 1))} className="rounded-lg bg-brand-500 px-5 py-2.5 text-sm font-medium text-white hover:bg-brand-600">Next →</button>
                : <button onClick={submit} className="rounded-lg bg-success-500 px-5 py-2.5 text-sm font-medium text-white hover:bg-success-600">Submit Paper</button>}
            </div>
          </SectionCard>
        </div>
      </div>
    </div>
  );
}
