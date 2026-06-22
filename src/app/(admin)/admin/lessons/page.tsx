"use client";
import { useState } from "react";
import Link from "next/link";
import { PageHeader, SectionCard, ProgressBar, Avatar, Pill, Tone } from "@/components/school/ui";
import { ActionButton } from "@/components/school/Toast";
import { STUDENTS } from "@/lib/mock";

type Lesson = { id: string; title: string; topic: string; mins: number; level: string; status: "assign" | "assigned"; reason: string };

// students who have a learning gap (watch/high risk)
const PLAN_STUDENTS = STUDENTS.filter((s) => s.risk !== "low").slice(0, 6);

const GAPS: Record<string, { topic: string; current: number; expected: number }[]> = {};
const LESSONS: Record<string, Lesson[]> = {};
PLAN_STUDENTS.forEach((s) => {
  const topics = s.weakTopics.length ? s.weakTopics : ["Fractions", "Decimals"];
  GAPS[s.id] = topics.slice(0, 4).map((t, i) => ({ topic: t, current: Math.max(30, s.mastery - 18 - i * 6), expected: 75 }));
  LESSONS[s.id] = topics.slice(0, 3).map((t, i) => ({
    id: `${s.id}-${i}`, title: `${t} Foundations`, topic: t, mins: 12 + i * 3,
    level: i === 0 ? "Core" : "Practice", status: i === 0 ? "assign" : "assign",
    reason: `Below expected level in ${t}`,
  }));
});

const slugify = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");

export default function MicroLessonPlanPage() {
  const [studentId, setStudentId] = useState(PLAN_STUDENTS[0].id);
  const [assigned, setAssigned] = useState<Set<string>>(new Set());
  const [preview, setPreview] = useState<string>(LESSONS[PLAN_STUDENTS[0].id][0].id);

  const student = PLAN_STUDENTS.find((s) => s.id === studentId)!;
  const gaps = GAPS[studentId];
  const lessons = LESSONS[studentId];
  const previewLesson = lessons.find((l) => l.id === preview) ?? lessons[0];
  const tone = (gapPct: number): Tone => (gapPct >= 30 ? "error" : gapPct >= 15 ? "warning" : "success");

  const changeStudent = (id: string) => { setStudentId(id); setPreview(LESSONS[id][0].id); };
  const assign = (id: string) => setAssigned((p) => new Set(p).add(id));

  return (
    <div>
      <PageHeader
        title="Micro-Lesson Plan"
        subtitle="Personalised micro-lessons to bridge each student's gap between their current level and class expectation."
        badge={<Pill tone="purple">AI-personalised</Pill>}
      />

      {/* Student selector */}
      <div className="mb-6 flex flex-wrap gap-2">
        {PLAN_STUDENTS.map((s) => (
          <button key={s.id} onClick={() => changeStudent(s.id)} className={`flex items-center gap-2 rounded-full border px-3 py-1.5 text-sm transition ${studentId === s.id ? "border-brand-500 bg-brand-25 dark:bg-brand-500/10" : "border-gray-200 hover:border-brand-200 dark:border-gray-700"}`}>
            <Avatar name={s.name} src={s.avatar} size={22} />
            <span className="font-medium text-gray-700 dark:text-gray-300">{s.name}</span>
          </button>
        ))}
      </div>

      <div className="grid grid-cols-12 gap-6">
        {/* Gap analysis */}
        <div className="col-span-12 xl:col-span-7">
          <SectionCard title="Gap Analysis — Current Level vs Expected Class Level" action={<Link href={`/admin/students/${student.id}`} className="text-xs font-medium text-brand-500">Open student →</Link>}>
            <div className="space-y-4">
              {gaps.map((g) => {
                const gap = g.expected - g.current;
                return (
                  <div key={g.topic}>
                    <div className="mb-1 flex items-center justify-between text-sm">
                      <span className="font-medium text-gray-700 dark:text-gray-300">{g.topic}</span>
                      <span className="text-xs text-gray-400">Current {g.current}% · Expected {g.expected}%</span>
                    </div>
                    <div className="relative h-2.5 w-full rounded-full bg-gray-100 dark:bg-gray-800">
                      <div className="absolute inset-y-0 left-0 rounded-full bg-brand-500" style={{ width: `${g.current}%` }} />
                      <div className="absolute inset-y-0 w-0.5 bg-gray-500" style={{ left: `${g.expected}%` }} title="Expected" />
                    </div>
                    <p className="mt-1 text-xs"><span className={`font-medium ${gap >= 30 ? "text-error-500" : gap >= 15 ? "text-orange-500" : "text-success-600"}`}>{gap}-point gap</span> to close</p>
                  </div>
                );
              })}
            </div>
          </SectionCard>

          {/* Personalized micro-lessons */}
          <SectionCard title="Personalised Micro-Lessons" className="mt-6" action={<ActionButton toast={`Plan assigned to ${student.name}`} className="rounded-lg bg-brand-500 px-3 py-1.5 text-xs font-medium text-white hover:bg-brand-600">Assign full plan</ActionButton>}>
            <div className="space-y-2">
              {lessons.map((l) => {
                const isAssigned = assigned.has(l.id);
                return (
                  <div key={l.id} onClick={() => setPreview(l.id)} className={`flex cursor-pointer flex-wrap items-center justify-between gap-3 rounded-xl border p-3 transition ${preview === l.id ? "border-brand-300 bg-brand-25 dark:border-brand-500/40 dark:bg-brand-500/10" : "border-gray-100 hover:border-brand-200 dark:border-gray-800"}`}>
                    <div className="flex items-center gap-3">
                      <span className="flex size-9 items-center justify-center rounded-lg bg-purple-100 text-base dark:bg-purple-500/15">📘</span>
                      <div>
                        <p className="text-sm font-medium text-gray-800 dark:text-white/90">{l.title}</p>
                        <p className="text-xs text-gray-400">{l.mins} min · {l.level} · {l.reason}</p>
                      </div>
                    </div>
                    {isAssigned ? <Pill tone="success">Assigned</Pill> : (
                      <button onClick={(e) => { e.stopPropagation(); assign(l.id); }} className="rounded-lg border border-gray-200 px-3 py-1.5 text-xs font-medium text-gray-700 hover:bg-gray-50 dark:border-gray-700 dark:text-gray-300">Assign</button>
                    )}
                  </div>
                );
              })}
            </div>
          </SectionCard>
        </div>

        {/* Selected lesson preview */}
        <div className="col-span-12 xl:col-span-5">
          <SectionCard title="Selected Lesson Preview" action={<Link href={`/admin/lessons/${slugify(previewLesson.title)}`} className="text-xs font-medium text-brand-500">Open full lesson →</Link>}>
            <div className="rounded-2xl border border-gray-100 p-4 dark:border-gray-800">
              <Pill tone="brand">{previewLesson.topic}</Pill>
              <h3 className="mt-2 text-base font-semibold text-gray-800 dark:text-white/90">{previewLesson.title}</h3>
              <p className="text-xs text-gray-400">{previewLesson.mins} min · {previewLesson.level} lesson</p>

              <div className="mt-4 space-y-3">
                <div className="rounded-xl bg-gray-50 p-3 dark:bg-white/[0.03]">
                  <p className="text-xs font-medium uppercase text-gray-400">Concept</p>
                  <p className="mt-0.5 text-sm text-gray-700 dark:text-gray-300">A short, plain-language explanation of {previewLesson.topic.toLowerCase()} with a worked example.</p>
                </div>
                <div className="rounded-xl bg-gray-50 p-3 dark:bg-white/[0.03]">
                  <p className="text-xs font-medium uppercase text-gray-400">Guided Example</p>
                  <p className="mt-0.5 text-sm text-gray-700 dark:text-gray-300">Step-by-step solved problem the student follows along with.</p>
                </div>
                <div className="rounded-xl bg-gray-50 p-3 dark:bg-white/[0.03]">
                  <p className="text-xs font-medium uppercase text-gray-400">Your Turn — Practice</p>
                  <p className="mt-0.5 text-sm text-gray-700 dark:text-gray-300">3 adaptive practice questions with instant hints.</p>
                </div>
              </div>

              <div className="mt-4 flex items-center justify-between rounded-xl bg-brand-25 p-3 dark:bg-brand-500/10">
                <span className="text-xs text-gray-500 dark:text-gray-400">Expected mastery lift</span>
                <span className="text-sm font-bold text-brand-500">+{previewLesson.mins} pts est.</span>
              </div>
              <ActionButton toast={`${previewLesson.title} assigned to ${student.name}`} onClick={() => assign(previewLesson.id)} className="mt-3 w-full rounded-lg bg-brand-500 px-4 py-2.5 text-sm font-medium text-white hover:bg-brand-600">Assign to {student.name}</ActionButton>
            </div>
          </SectionCard>
        </div>
      </div>
    </div>
  );
}
