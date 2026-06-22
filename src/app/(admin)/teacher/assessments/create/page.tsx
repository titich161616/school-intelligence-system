"use client";
import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { PageHeader, SectionCard, Pill } from "@/components/school/ui";
import { ActionButton, useToast } from "@/components/school/Toast";
import { useAssessments } from "@/components/school/AssessmentsStore";
import { useActivity } from "@/components/school/ActivityStore";
import { DonutChart } from "@/components/school/charts";
import { ASSESSMENT_CLASSES, ASSESSMENT_TYPES, QType, Assessment } from "@/lib/mock";

const STEPS = ["Details", "Blueprint", "Review", "Publish"];

const DIFFICULTY = {
  Easy: { easy: 50, medium: 35, hard: 15 },
  Balanced: { easy: 30, medium: 50, hard: 20 },
  Challenging: { easy: 15, medium: 45, hard: 40 },
} as const;
type DiffKey = keyof typeof DIFFICULTY;

type EditQ = { id: string; type: QType; marks: number; q: string; options?: string[] };
const uid = () => Math.random().toString(36).slice(2, 9);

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
function genFromBank(classIdx: number, n: number, seed: number): EditQ[] {
  const pool = shuffle(ASSESSMENT_CLASSES[classIdx].questions, seed).slice(0, n);
  return pool.map((q) => ({ id: uid(), type: q.type, marks: q.marks, q: q.q, options: q.options ? [...q.options] : undefined }));
}

const typeTone = (t: string) => (t === "MCQ" ? "brand" : t === "Short" ? "purple" : "info");
const selCls = "w-full rounded-lg border border-gray-200 bg-transparent px-3 py-2.5 text-sm text-gray-700 focus:border-brand-300 focus:outline-none dark:border-gray-700 dark:text-gray-300";

export default function CreateAssessment() {
  const router = useRouter();
  const { add } = useAssessments();
  const { log } = useActivity();
  const { show } = useToast();

  const [step, setStep] = useState(1);
  const [classIdx, setClassIdx] = useState(0);
  const [type, setType] = useState(ASSESSMENT_TYPES[0]);
  const [coverageIdx, setCoverageIdx] = useState(0);
  const [difficulty, setDifficulty] = useState<DiffKey>("Balanced");
  const [duration, setDuration] = useState("25 mins");
  const [source, setSource] = useState("From book chapter");
  const [book, setBook] = useState("Oxford New Syllabus Maths D1");
  const [board, setBoard] = useState("Federal Board (FBISE)");
  const [paperYear, setPaperYear] = useState("2024");
  const [paperType, setPaperType] = useState("Paper 1 (Objective)");
  const [scheduleDate, setScheduleDate] = useState("");
  const [answerKey, setAnswerKey] = useState(true);
  const [worksheet, setWorksheet] = useState(true);
  const [questions, setQuestions] = useState<EditQ[]>(() => genFromBank(0, 8, 1));

  const cls = ASSESSMENT_CLASSES[classIdx];
  const chapters = cls.chapters;
  const coverage = chapters[Math.min(coverageIdx, chapters.length - 1)];

  const totalMarks = questions.reduce((a, q) => a + (Number(q.marks) || 0), 0);
  const mix = useMemo(() => {
    const m = { MCQ: 0, Short: 0, Problem: 0 };
    questions.forEach((q) => (m[q.type] += 1));
    return m;
  }, [questions]);
  const diff = DIFFICULTY[difficulty];

  // mutations
  const changeClass = (i: number) => { setClassIdx(i); setCoverageIdx(0); setQuestions(genFromBank(i, 8, Date.now())); };
  const regenerate = () => setQuestions(genFromBank(classIdx, questions.length || 8, Date.now()));
  const updateQ = (id: string, patch: Partial<EditQ>) => setQuestions((p) => p.map((q) => (q.id === id ? { ...q, ...patch } : q)));
  const setQType = (id: string, t: QType) => setQuestions((p) => p.map((q) => (q.id === id ? { ...q, type: t, options: t === "MCQ" ? q.options ?? ["", "", "", ""] : undefined } : q)));
  const updateOption = (id: string, oi: number, val: string) => setQuestions((p) => p.map((q) => (q.id === id ? { ...q, options: q.options?.map((o, i) => (i === oi ? val : o)) } : q)));
  const removeQ = (id: string) => setQuestions((p) => p.filter((q) => q.id !== id));
  const addQ = () => setQuestions((p) => [...p, { id: uid(), type: "MCQ", marks: 2, q: "", options: ["", "", "", ""] }]);

  const onCreate = () => {
    if (questions.length === 0) { show("Add at least one question", "error"); return; }
    const chapterName = coverage.replace(/^.*?—\s*/, "");
    const shortSubject = cls.subject === "Mathematics" ? "Math" : cls.subject;
    const d = scheduleDate ? new Date(scheduleDate) : new Date();
    const dateLabel =
      d.toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" }) +
      " · " +
      d.toLocaleTimeString("en-US", { hour: "numeric", minute: "2-digit" });
    const newA: Assessment = {
      id: `a${Date.now()}`, title: `${chapterName} — ${type}`, cls: `Grade ${cls.grade} ${shortSubject}`,
      type, status: "scheduled", date: dateLabel, questions: questions.length, marks: totalMarks, submissions: 0, avg: null,
    };
    add(newA);
    log({ teacher: "Ms. Ayesha", type: "assessment", action: `Created ${type.toLowerCase()} — ${cls.label}` });
    show("Assessment created & scheduled");
    router.push("/teacher/assessments");
  };

  return (
    <div>
      <PageHeader title="Create Assessment" subtitle={`${cls.label} · ${type} · Step ${step} of 4`} />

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

      {/* STEP 1 — DETAILS */}
      {step === 1 && (
        <div className="grid grid-cols-12 gap-6">
          <div className="col-span-12 xl:col-span-7">
            <SectionCard title="Assessment Setup">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <F label="Class"><select value={classIdx} onChange={(e) => changeClass(Number(e.target.value))} className={selCls}>{ASSESSMENT_CLASSES.map((c, i) => <option key={c.id} value={i}>{c.label}</option>)}</select></F>
                <F label="Assessment Type"><select value={type} onChange={(e) => setType(e.target.value)} className={selCls}>{ASSESSMENT_TYPES.map((t) => <option key={t}>{t}</option>)}</select></F>
                <F label="Coverage"><select value={coverageIdx} onChange={(e) => setCoverageIdx(Number(e.target.value))} className={selCls}>{chapters.map((c, i) => <option key={c} value={i}>{c}</option>)}</select></F>
                <F label="Source"><select value={source} onChange={(e) => setSource(e.target.value)} className={selCls}>{["From book chapter", "Board-exam pattern", "Past-paper style", "Custom / blank"].map((s) => <option key={s}>{s}</option>)}</select></F>
                <F label="Duration"><select value={duration} onChange={(e) => setDuration(e.target.value)} className={selCls}>{["25 mins", "30 mins", "45 mins", "60 mins"].map((d) => <option key={d}>{d}</option>)}</select></F>

                {/* Conditional source workflow */}
                {source === "From book chapter" && (
                  <F label="Textbook"><select value={book} onChange={(e) => setBook(e.target.value)} className={selCls}>{["Oxford New Syllabus Maths D1", "Pearson Edexcel Maths", "National Textbook (Math)", "Cambridge Primary Maths"].map((b) => <option key={b}>{b}</option>)}</select></F>
                )}
                {(source === "Board-exam pattern" || source === "Past-paper style") && (
                  <F label="Board"><select value={board} onChange={(e) => setBoard(e.target.value)} className={selCls}>{["Federal Board (FBISE)", "Punjab Board", "Cambridge IGCSE", "Aga Khan Board"].map((b) => <option key={b}>{b}</option>)}</select></F>
                )}
                {(source === "Board-exam pattern" || source === "Past-paper style") && (
                  <F label="Year"><select value={paperYear} onChange={(e) => setPaperYear(e.target.value)} className={selCls}>{["2024", "2023", "2022", "2021", "2020"].map((y) => <option key={y}>{y}</option>)}</select></F>
                )}
                {source === "Past-paper style" && (
                  <F label="Paper"><select value={paperType} onChange={(e) => setPaperType(e.target.value)} className={selCls}>{["Paper 1 (Objective)", "Paper 2 (Subjective)", "Full Paper"].map((p) => <option key={p}>{p}</option>)}</select></F>
                )}
              </div>
              <div className="mt-3 rounded-xl bg-brand-25 p-3 text-xs text-gray-500 dark:bg-brand-500/10 dark:text-gray-400">
                {source === "From book chapter" && <>Questions will be drawn from <span className="font-medium text-gray-700 dark:text-gray-300">{book}</span>, mapped to <span className="font-medium text-gray-700 dark:text-gray-300">{coverage.replace(/^.*?—\s*/, "")}</span>.</>}
                {source === "Board-exam pattern" && <>AI will mirror the <span className="font-medium text-gray-700 dark:text-gray-300">{board}</span> {paperYear} marking pattern and question style.</>}
                {source === "Past-paper style" && <>Modelled on <span className="font-medium text-gray-700 dark:text-gray-300">{board}</span> {paperYear} · {paperType}.</>}
                {source === "Custom / blank" && <>Start from a blank blueprint and add your own questions in the next step.</>}
              </div>
              <div className="mt-4">
                <p className="mb-2 text-xs font-medium text-gray-500 dark:text-gray-400">Difficulty Mix</p>
                <div className="flex gap-2">
                  {(Object.keys(DIFFICULTY) as DiffKey[]).map((d) => (
                    <button key={d} onClick={() => setDifficulty(d)} className={`flex-1 rounded-lg px-3 py-2 text-sm font-medium transition ${difficulty === d ? "bg-brand-500 text-white" : "border border-gray-200 text-gray-600 hover:bg-gray-50 dark:border-gray-700 dark:text-gray-400"}`}>{d}</button>
                  ))}
                </div>
              </div>
            </SectionCard>
          </div>
          <div className="col-span-12 xl:col-span-5">
            <SectionCard title="What AI will generate">
              <div className="space-y-3 text-sm">
                <Row k="Subject" v={cls.subject} />
                <Row k="Source" v={source} />
                {source === "From book chapter" && <Row k="Textbook" v={book} />}
                {(source === "Board-exam pattern" || source === "Past-paper style") && <Row k="Board" v={`${board} · ${paperYear}`} />}
                {source === "Past-paper style" && <Row k="Paper" v={paperType} />}
                <Row k="Coverage" v={coverage} />
                <Row k="Questions" v={`${questions.length}`} />
                <Row k="Total marks" v={`${totalMarks}`} />
                <Row k="Difficulty" v={difficulty} />
                <Row k="Duration" v={duration} />
              </div>
              <p className="mt-4 rounded-xl bg-brand-25 p-3 text-xs text-gray-500 dark:bg-brand-500/10 dark:text-gray-400">Continue to Blueprint to review, edit, add or remove questions.</p>
            </SectionCard>
          </div>
        </div>
      )}

      {/* STEP 2 — BLUEPRINT (editable) */}
      {step === 2 && (
        <div className="grid grid-cols-12 gap-6">
          <div className="col-span-12 xl:col-span-8">
            <SectionCard title="Blueprint — Edit Questions" action={<Pill tone="brand">{questions.length} Questions · {totalMarks} marks</Pill>}>
              <div className="space-y-3">
                {questions.map((q, i) => (
                  <div key={q.id} className="rounded-xl border border-gray-100 p-4 dark:border-gray-800">
                    <div className="mb-2 flex items-center gap-2">
                      <span className="text-sm font-semibold text-gray-400">{i + 1}.</span>
                      <select value={q.type} onChange={(e) => setQType(q.id, e.target.value as QType)} className="rounded-md border border-gray-200 bg-transparent px-2 py-1 text-xs text-gray-600 focus:outline-none dark:border-gray-700 dark:text-gray-300">
                        <option value="MCQ">MCQ</option><option value="Short">Short</option><option value="Problem">Problem</option>
                      </select>
                      <div className="ml-auto flex items-center gap-2">
                        <label className="flex items-center gap-1 text-xs text-gray-400">Marks
                          <input type="number" min={1} value={q.marks} onChange={(e) => updateQ(q.id, { marks: Number(e.target.value) })} className="w-14 rounded-md border border-gray-200 bg-transparent px-2 py-1 text-xs text-gray-700 focus:outline-none dark:border-gray-700 dark:text-gray-300" />
                        </label>
                        <button onClick={() => removeQ(q.id)} title="Remove question" className="flex size-7 items-center justify-center rounded-md text-gray-400 transition hover:bg-error-50 hover:text-error-500 dark:hover:bg-error-500/10">✕</button>
                      </div>
                    </div>
                    <textarea value={q.q} onChange={(e) => updateQ(q.id, { q: e.target.value })} rows={2} placeholder="Type the question…" className="w-full rounded-lg border border-gray-200 bg-transparent px-3 py-2 text-sm text-gray-700 focus:border-brand-300 focus:outline-none dark:border-gray-700 dark:text-gray-300" />
                    {q.type === "MCQ" && q.options && (
                      <div className="mt-2 grid grid-cols-2 gap-2">
                        {q.options.map((o, oi) => (
                          <div key={oi} className="flex items-center gap-2">
                            <span className="text-xs font-medium text-gray-400">{String.fromCharCode(65 + oi)}.</span>
                            <input value={o} onChange={(e) => updateOption(q.id, oi, e.target.value)} placeholder={`Option ${String.fromCharCode(65 + oi)}`} className="w-full rounded-md border border-gray-100 bg-transparent px-2 py-1 text-xs text-gray-700 focus:border-brand-300 focus:outline-none dark:border-gray-800 dark:text-gray-300" />
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                ))}
                <button onClick={addQ} className="flex w-full items-center justify-center gap-2 rounded-xl border border-dashed border-gray-300 py-3 text-sm font-medium text-gray-500 transition hover:border-brand-300 hover:text-brand-500 dark:border-gray-700">
                  <svg className="size-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M12 5v14M5 12h14" /></svg>
                  Add question
                </button>
              </div>
            </SectionCard>
          </div>
          <div className="col-span-12 space-y-6 xl:col-span-4">
            <SectionCard title="Question Mix"><DonutChart labels={["MCQ", "Short Answer", "Problem Solving"]} series={[mix.MCQ, mix.Short, mix.Problem]} total={`${questions.length}`} height={200} /></SectionCard>
            <SectionCard title="Difficulty Distribution">
              <div className="space-y-3"><DiffBar label="Easy" pct={diff.easy} tone="success" /><DiffBar label="Medium" pct={diff.medium} tone="warning" /><DiffBar label="Hard" pct={diff.hard} tone="error" /></div>
            </SectionCard>
          </div>
        </div>
      )}

      {/* STEP 3 — REVIEW (read-only) */}
      {step === 3 && (
        <div className="grid grid-cols-12 gap-6">
          <div className="col-span-12 xl:col-span-8">
            <SectionCard title="Review Assessment" action={<Pill tone="brand">{questions.length} Questions · {totalMarks} marks</Pill>}>
              <p className="mb-3 text-xs text-gray-400">{cls.subject} · {coverage} · {difficulty} difficulty · {duration}</p>
              <div className="space-y-3">
                {questions.map((q, i) => (
                  <div key={q.id} className="rounded-xl border border-gray-100 p-4 dark:border-gray-800">
                    <div className="mb-2 flex items-center justify-between">
                      <div className="flex items-center gap-2"><span className="text-sm font-semibold text-gray-400">{i + 1}.</span><Pill tone={typeTone(q.type) as never}>{q.type}</Pill></div>
                      <span className="text-xs text-gray-400">{q.marks} marks</span>
                    </div>
                    <p className="text-sm text-gray-700 dark:text-gray-300">{q.q || <span className="italic text-gray-400">No question text</span>}</p>
                    {q.type === "MCQ" && q.options && (
                      <div className="mt-2 grid grid-cols-2 gap-2 text-xs text-gray-500 dark:text-gray-400">
                        {q.options.map((o, oi) => <span key={oi} className="rounded-md border border-gray-100 px-2 py-1 dark:border-gray-800">{String.fromCharCode(65 + oi)}. {o || "—"}</span>)}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </SectionCard>
          </div>
          <div className="col-span-12 xl:col-span-4">
            <SectionCard title="Summary">
              <div className="space-y-3 text-sm">
                <Row k="Class" v={cls.label} /><Row k="Type" v={type} /><Row k="Questions" v={`${questions.length}`} />
                <Row k="Total marks" v={`${totalMarks}`} /><Row k="MCQ / Short / Problem" v={`${mix.MCQ} / ${mix.Short} / ${mix.Problem}`} /><Row k="Duration" v={duration} />
              </div>
            </SectionCard>
          </div>
        </div>
      )}

      {/* STEP 4 — PUBLISH */}
      {step === 4 && (
        <div className="grid grid-cols-12 gap-6">
          <div className="col-span-12 xl:col-span-7">
            <SectionCard title="Publish Settings">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <F label="Schedule date & time"><input type="datetime-local" value={scheduleDate} onChange={(e) => setScheduleDate(e.target.value)} className={selCls} /></F>
                <F label="Delivery mode"><select className={selCls}><option>Online</option><option>Printed</option><option>Hybrid</option></select></F>
              </div>
              <div className="mt-4 space-y-3">
                <Toggle label="Include Answer Key" desc="Add scoring rubric" on={answerKey} set={setAnswerKey} />
                <Toggle label="Include Worksheet Version" desc="Printable practice sheet" on={worksheet} set={setWorksheet} />
              </div>
            </SectionCard>
          </div>
          <div className="col-span-12 xl:col-span-5">
            <SectionCard title="Ready to publish">
              <div className="space-y-3 text-sm">
                <Row k="Assessment" v={`${coverage.replace(/^.*?—\s*/, "")} — ${type}`} />
                <Row k="Class" v={cls.label} /><Row k="Questions" v={`${questions.length}`} /><Row k="Total marks" v={`${totalMarks}`} />
                <Row k="Schedule" v={scheduleDate ? new Date(scheduleDate).toLocaleString("en-US", { month: "short", day: "numeric", year: "numeric", hour: "numeric", minute: "2-digit" }) : "Today (now)"} />
              </div>
              <p className="mt-4 rounded-xl bg-success-50 p-3 text-xs text-success-600 dark:bg-success-500/10 dark:text-success-500">On publish, this assessment is scheduled and appears in your Assessments list.</p>
            </SectionCard>
          </div>
        </div>
      )}

      {/* Footer nav */}
      <div className="mt-6 flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-gray-200 bg-white px-5 py-4 dark:border-gray-800 dark:bg-white/[0.03]">
        <button onClick={() => setStep((s) => Math.max(1, s - 1))} disabled={step === 1} className={`rounded-lg border border-gray-200 px-4 py-2.5 text-sm font-medium dark:border-gray-700 ${step === 1 ? "cursor-not-allowed text-gray-300 dark:text-gray-600" : "text-gray-700 hover:bg-gray-50 dark:text-gray-300"}`}>← Back</button>
        <div className="flex flex-wrap items-center gap-2">
          {step <= 2 && <button onClick={regenerate} className="rounded-lg border border-gray-200 px-4 py-2.5 text-sm font-medium text-gray-700 hover:bg-gray-50 dark:border-gray-700 dark:text-gray-300">↻ Regenerate</button>}
          <ActionButton toast="Draft saved" tone="info" className="rounded-lg border border-gray-200 px-4 py-2.5 text-sm font-medium text-gray-700 hover:bg-gray-50 dark:border-gray-700 dark:text-gray-300">Save Draft</ActionButton>
          {step < STEPS.length ? (
            <button onClick={() => setStep((s) => Math.min(STEPS.length, s + 1))} className="rounded-lg bg-brand-500 px-5 py-2.5 text-sm font-medium text-white hover:bg-brand-600">Next: {STEPS[step]} →</button>
          ) : (
            <button onClick={onCreate} className="rounded-lg bg-brand-500 px-5 py-2.5 text-sm font-medium text-white hover:bg-brand-600">Approve &amp; Create</button>
          )}
        </div>
      </div>
    </div>
  );
}

function F({ label, children }: { label: string; children: React.ReactNode }) {
  return <div><label className="mb-1.5 block text-xs font-medium text-gray-500 dark:text-gray-400">{label}</label>{children}</div>;
}
function Row({ k, v }: { k: string; v: string }) {
  return <div className="flex justify-between"><span className="text-gray-400">{k}</span><span className="font-medium text-gray-700 dark:text-gray-300">{v}</span></div>;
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
