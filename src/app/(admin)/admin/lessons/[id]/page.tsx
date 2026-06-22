"use client";
import Link from "next/link";
import { useParams } from "next/navigation";
import { useState } from "react";
import { PageHeader, SectionCard, Avatar, Pill } from "@/components/school/ui";
import { useToast } from "@/components/school/Toast";
import { STUDENTS } from "@/lib/mock";

const STEPS = [
  { title: "What is a fraction?", type: "Video", time: "4 min", body: "A fraction shows part of a whole. The bottom number (denominator) is how many equal parts; the top (numerator) is how many you have." },
  { title: "Numerator & denominator", type: "Reading", time: "5 min", body: "In 3/4, the 4 means the whole is split into 4 equal parts, and the 3 means we have 3 of them." },
  { title: "Equivalent fractions", type: "Interactive", time: "8 min", body: "Multiply or divide top and bottom by the same number: 1/2 = 2/4 = 4/8." },
  { title: "Comparing fractions", type: "Interactive", time: "8 min", body: "Give fractions the same denominator, then compare numerators. 2/3 vs 3/5 → 10/15 vs 9/15 → 2/3 is bigger." },
  { title: "Mastery check", type: "Quiz", time: "10 min", body: "5 questions to confirm understanding. Results flow back to the student's digital twin." },
];

// candidate students who'd benefit (gap in this topic)
const CANDIDATES = STUDENTS.filter((s) => s.risk !== "low").slice(0, 5);

export default function AdminMicroLessonDetail() {
  const params = useParams();
  const id = (params?.id as string) ?? "fractions-foundations";
  const title = id.replace(/-/g, " ").replace(/\b\w/g, (c) => c.toUpperCase());
  const { show } = useToast();
  const [step, setStep] = useState(0);
  const [selected, setSelected] = useState<Set<string>>(new Set(CANDIDATES.slice(0, 2).map((s) => s.id)));

  const toggle = (sid: string) => setSelected((p) => { const n = new Set(p); n.has(sid) ? n.delete(sid) : n.add(sid); return n; });
  const assign = () => show(selected.size ? `Lesson assigned to ${selected.size} student${selected.size > 1 ? "s" : ""}` : "Select at least one student");

  return (
    <div>
      <Link href="/admin/lessons" className="mb-4 inline-flex items-center gap-1 text-sm text-gray-500 hover:text-brand-500 dark:text-gray-400">← Back to Micro-Lesson Plans</Link>
      <PageHeader title={title} subtitle="Coordinator preview — review the lesson and assign it to the students who need it." badge={<Pill tone="purple">AI micro-lesson</Pill>} />

      <div className="grid grid-cols-12 gap-6">
        {/* Steps preview */}
        <div className="col-span-12 xl:col-span-4">
          <SectionCard title="Lesson Steps">
            <ol className="space-y-2">
              {STEPS.map((s, i) => (
                <li key={s.title}>
                  <button onClick={() => setStep(i)} className={`flex w-full items-center gap-3 rounded-xl border p-3 text-left transition ${i === step ? "border-brand-300 bg-brand-25 dark:border-brand-500/40 dark:bg-brand-500/10" : "border-gray-100 dark:border-gray-800"}`}>
                    <span className="flex size-7 shrink-0 items-center justify-center rounded-full text-xs font-bold bg-gray-100 text-gray-500 dark:bg-gray-700">{i + 1}</span>
                    <span className="min-w-0">
                      <span className="block truncate text-sm font-medium text-gray-800 dark:text-white/90">{s.title}</span>
                      <span className="block text-xs text-gray-400">{s.type} · {s.time}</span>
                    </span>
                  </button>
                </li>
              ))}
            </ol>
          </SectionCard>
        </div>

        {/* Step content */}
        <div className="col-span-12 xl:col-span-8">
          <SectionCard title={`${STEPS[step].type} — ${STEPS[step].title}`} action={<Pill tone="light">{STEPS[step].time}</Pill>}>
            {STEPS[step].type === "Video" && (
              <div className="mb-4 flex aspect-video items-center justify-center rounded-xl bg-gray-900 text-white/80">
                <span className="flex size-14 items-center justify-center rounded-full bg-white/15">▶</span>
              </div>
            )}
            <p className="text-sm leading-relaxed text-gray-700 dark:text-gray-300">{STEPS[step].body}</p>
            <div className="mt-6 flex items-center justify-between">
              <button onClick={() => setStep((s) => Math.max(0, s - 1))} disabled={step === 0} className={`rounded-lg border border-gray-200 px-4 py-2.5 text-sm font-medium dark:border-gray-700 ${step === 0 ? "cursor-not-allowed text-gray-300 dark:text-gray-600" : "text-gray-700 hover:bg-gray-50 dark:text-gray-300"}`}>← Previous</button>
              {step < STEPS.length - 1
                ? <button onClick={() => setStep((s) => s + 1)} className="rounded-lg bg-brand-500 px-5 py-2.5 text-sm font-medium text-white hover:bg-brand-600">Next step →</button>
                : <Link href={`/student/lessons/${id}`} className="rounded-lg bg-brand-500 px-5 py-2.5 text-sm font-medium text-white hover:bg-brand-600">Preview as student →</Link>}
            </div>
          </SectionCard>

          {/* Assign panel */}
          <SectionCard title="Assign to Students" className="mt-6" action={<span className="text-xs text-gray-400">Suggested from gap analysis</span>}>
            <div className="space-y-2">
              {CANDIDATES.map((s) => (
                <label key={s.id} className="flex cursor-pointer items-center justify-between gap-3 rounded-xl border border-gray-100 p-3 dark:border-gray-800">
                  <span className="flex items-center gap-2.5">
                    <input type="checkbox" checked={selected.has(s.id)} onChange={() => toggle(s.id)} className="size-4 rounded border-gray-300 text-brand-500 focus:ring-brand-500" />
                    <Avatar name={s.name} src={s.avatar} size={28} />
                    <span className="text-sm font-medium text-gray-800 dark:text-white/90">{s.name}</span>
                  </span>
                  <span className="text-xs text-gray-400">Grade {s.grade} {s.section} · mastery {s.mastery}%</span>
                </label>
              ))}
            </div>
            <div className="mt-4 flex items-center justify-between">
              <span className="text-sm text-gray-500 dark:text-gray-400">{selected.size} selected</span>
              <button onClick={assign} className="rounded-lg bg-brand-500 px-5 py-2.5 text-sm font-medium text-white hover:bg-brand-600">Assign micro-lesson</button>
            </div>
          </SectionCard>
        </div>
      </div>
    </div>
  );
}
