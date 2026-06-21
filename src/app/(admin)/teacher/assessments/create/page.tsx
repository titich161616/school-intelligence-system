"use client";
import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { PageHeader, SectionCard, Pill } from "@/components/school/ui";
import { ActionButton, useToast } from "@/components/school/Toast";
import { useAssessments } from "@/components/school/AssessmentsStore";
import { DonutChart } from "@/components/school/charts";
import { ASSESSMENT_CLASSES, ASSESSMENT_TYPES, Question, Assessment } from "@/lib/mock";

const STEPS = ["Details", "Blueprint", "Review", "Publish"];

const DIFFICULTY = {
  Easy: { easy: 50, medium: 35, hard: 15 },
  Balanced: { easy: 30, medium: 50, hard: 20 },
  Challenging: { easy: 15, medium: 45, hard: 40 },
} as const;
type DiffKey = keyof typeof DIFFICULTY;

// deterministic shuffle by seed
function shuffle<T>(arr: T[], seed: number): T[] {
  const a = [...arr];
  let s = seed * 9301 + 49297;
  for (let i = a.length - 1; i > 0; i--) {
    s = (s * 9301 + 49297) % 233280;
    const j = Math.floor((s / 233280) * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

const typeTone = (t: string) => (t === "MCQ" ? "brand" : t === "Short" ? "purple" : "info");

export default function CreateAssessment() {
  const router = useRouter();
  const { add } = useAssessments();
  const { show } = useToast();
  const [step, setStep] = useState(1);
  const [classIdx, setClassIdx] = useState(0);
  const [type, setType] = useState(ASSESSMENT_TYPES[0]);
  const [coverageIdx, setCoverageIdx] = useState(0);
  const [difficulty, setDifficulty] = useState<DiffKey>("Balanced");
  const [count, setCount] = useState(10);
  const [duration, setDuration] = useState("25 mins");
  const [seed, setSeed] = useState(1);
  const [answerKey, setAnswerKey] = useState(true);
  const [worksheet, setWorksheet] = useState(true);

  const cls = ASSESSMENT_CLASSES[classIdx];

  // when class changes, keep coverage valid
  const chapters = cls.chapters;
  const coverage = chapters[Math.min(coverageIdx, chapters.length - 1)];

  const questions: Question[] = useMemo(() => {
    const pool = shuffle(cls.questions, seed);
    return pool.slice(0, Math.min(count, pool.length));
  }, [cls, seed, count]);

  const totalMarks = questions.reduce((a, q) => a + q.marks, 0);
  const mix = useMemo(() => {
    const m = { MCQ: 0, Short: 0, Problem: 0 };
    questions.forEach((q) => (m[q.type] += 1));
    return m;
  }, [questions]);
  const diff = DIFFICULTY[difficulty];

  const changeClass = (i: number) => { setClassIdx(i); setCoverageIdx(0); };
  const clampCount = (n: number) => setCount(Math.max(4, Math.min(cls.questions.length, n)));

  const onCreate = () => {
    const chapterName = coverage.replace(/^.*?—\s*/, "");
    const shortSubject = cls.subject === "Mathematics" ? "Math" : cls.subject;
    const newA: Assessment = {
      id: `a${Date.now()}`,
      title: `${chapterName} — ${type}`,
      cls: `Grade ${cls.grade} ${shortSubject}`,
      type,
      status: "scheduled",
      date: new Date().toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" }),
      questions: count,
      marks: totalMarks,
      submissions: 0,
      avg: null,
    };
    add(newA);
    show("Assessment created & scheduled");
    router.push("/teacher/assessments");
  };

  return (
    <div>
      <PageHeader title="Create Assessment" subtitle={`${cls.label} · ${type} · configure the structure and content.`} />

      {/* Stepper */}
      <div className="mb-6 flex items-center justify-center gap-2 rounded-2xl border border-gray-200 bg-white px-4 py-4 dark:border-gray-800 dark:bg-white/[0.03]">
        {STEPS.map((s, i) => {
          const n = i + 1, active = n === step, done = n < step;
          return (
            <div key={s} className="flex items-center">
              <button onClick={() => setStep(n)} className="flex items-center gap-2">
                <span className={`flex size-8 items-center justify-center rounded-full text-sm font-semibold ${done ? "bg-success-500 text-white" : active ? "bg-brand-500 text-white" : "bg-gray-100 text-gray-400 dark:bg-gray-800"}`}>{done ? "✓" : n}</span>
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
              <F label="Class">
                <select value={classIdx} onChange={(e) => changeClass(Number(e.target.value))} className={selCls}>
                  {ASSESSMENT_CLASSES.map((c, i) => <option key={c.id} value={i}>{c.label}</option>)}
                </select>
              </F>
              <F label="Assessment Type">
                <select value={type} onChange={(e) => setType(e.target.value)} className={selCls}>
                  {ASSESSMENT_TYPES.map((t) => <option key={t}>{t}</option>)}
                </select>
              </F>
              <F label="Coverage">
                <select value={coverageIdx} onChange={(e) => setCoverageIdx(Number(e.target.value))} className={selCls}>
                  {chapters.map((c, i) => <option key={c} value={i}>{c}</option>)}
                </select>
              </F>
              <div>
                <p className="mb-2 text-xs font-medium text-gray-500 dark:text-gray-400">Difficulty Mix</p>
                <div className="grid grid-cols-3 gap-2">
                  {(Object.keys(DIFFICULTY) as DiffKey[]).map((d) => (
                    <button key={d} onClick={() => setDifficulty(d)} className={`rounded-lg px-2 py-2 text-xs font-medium transition ${difficulty === d ? "bg-brand-500 text-white" : "border border-gray-200 text-gray-600 hover:bg-gray-50 dark:border-gray-700 dark:text-gray-400"}`}>{d}</button>
                  ))}
                </div>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <F label="Total Marks">
                  <div className="rounded-lg border border-gray-200 bg-gray-50 px-3 py-2.5 text-sm font-semibold text-gray-800 dark:border-gray-700 dark:bg-white/[0.03] dark:text-white/90">{totalMarks}</div>
                </F>
                <F label="Questions">
                  <div className="flex items-center rounded-lg border border-gray-200 dark:border-gray-700">
                    <button onClick={() => clampCount(count - 1)} className="px-3 py-2.5 text-gray-500 hover:text-brand-500">−</button>
                    <span className="flex-1 text-center text-sm font-semibold text-gray-800 dark:text-white/90">{count}</span>
                    <button onClick={() => clampCount(count + 1)} className="px-3 py-2.5 text-gray-500 hover:text-brand-500">+</button>
                  </div>
                </F>
              </div>
              <F label="Duration">
                <select value={duration} onChange={(e) => setDuration(e.target.value)} className={selCls}>
                  {["25 mins", "30 mins", "45 mins", "60 mins"].map((d) => <option key={d}>{d}</option>)}
                </select>
              </F>
            </div>
          </SectionCard>
        </div>

        {/* Preview */}
        <div className="col-span-12 xl:col-span-6">
          <SectionCard title="Generated Assessment Preview" action={<Pill tone="brand">{count} Questions · {totalMarks} marks</Pill>}>
            <p className="mb-3 text-xs text-gray-400">{cls.subject} · {coverage} · {difficulty} difficulty</p>
            <div className="space-y-3">
              {questions.map((q, i) => (
                <div key={i} className="rounded-xl border border-gray-100 p-4 dark:border-gray-800">
                  <div className="mb-2 flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-semibold text-gray-400">{i + 1}.</span>
                      <Pill tone={typeTone(q.type) as never}>{q.type}</Pill>
                    </div>
                    <span className="text-xs text-gray-400">{q.marks} marks</span>
                  </div>
                  <p className="text-sm text-gray-700 dark:text-gray-300">{q.q}</p>
                  {q.options && (
                    <div className="mt-2 grid grid-cols-2 gap-2 text-xs text-gray-500 dark:text-gray-400">
                      {q.options.map((o, oi) => <span key={oi} className="rounded-md border border-gray-100 px-2 py-1 dark:border-gray-800">{String.fromCharCode(65 + oi)}. {o}</span>)}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </SectionCard>
        </div>

        {/* Mix + options */}
        <div className="col-span-12 space-y-6 xl:col-span-3">
          <SectionCard title="Question Mix">
            <DonutChart labels={["MCQ", "Short Answer", "Problem Solving"]} series={[mix.MCQ, mix.Short, mix.Problem]} total={`${count}`} height={200} />
          </SectionCard>
          <SectionCard title="Difficulty Distribution">
            <div className="space-y-3">
              <DiffBar label="Easy" pct={diff.easy} tone="success" />
              <DiffBar label="Medium" pct={diff.medium} tone="warning" />
              <DiffBar label="Hard" pct={diff.hard} tone="error" />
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
        <button onClick={() => setSeed((s) => s + 1)} className="rounded-lg border border-gray-200 px-4 py-2.5 text-sm font-medium text-gray-700 hover:bg-gray-50 dark:border-gray-700 dark:text-gray-300">↻ Regenerate</button>
        <ActionButton toast="Draft saved" tone="info" className="rounded-lg border border-gray-200 px-4 py-2.5 text-sm font-medium text-gray-700 hover:bg-gray-50 dark:border-gray-700 dark:text-gray-300">Save Draft</ActionButton>
        {step < STEPS.length ? (
          <button onClick={() => setStep((s) => Math.min(STEPS.length, s + 1))} className="rounded-lg bg-brand-500 px-5 py-2.5 text-sm font-medium text-white hover:bg-brand-600">Next: {STEPS[step]} →</button>
        ) : (
          <button onClick={onCreate} className="rounded-lg bg-brand-500 px-5 py-2.5 text-sm font-medium text-white hover:bg-brand-600">Approve &amp; Create</button>
        )}
      </div>
    </div>
  );
}

const selCls = "w-full rounded-lg border border-gray-200 bg-transparent px-3 py-2.5 text-sm text-gray-700 focus:border-brand-300 focus:outline-none dark:border-gray-700 dark:text-gray-300";

function F({ label, children }: { label: string; children: React.ReactNode }) {
  return <div><label className="mb-1.5 block text-xs font-medium text-gray-500 dark:text-gray-400">{label}</label>{children}</div>;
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
