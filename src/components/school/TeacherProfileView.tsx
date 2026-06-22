"use client";
import { useState } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PageHeader, MetricCard, SectionCard, Avatar, Pill, ProgressBar, Tone } from "@/components/school/ui";
import { useActivity } from "@/components/school/ActivityStore";
import { TEACHERS, TEACHER_DAILY, ACTIVITY_ICON, ActivityType } from "@/lib/mock";

const FILTERS: ("all" | ActivityType)[] = ["all", "coverage", "assessment", "grading", "attendance", "observation", "lesson", "intervention"];
const tone = (v: number): Tone => (v >= 80 ? "success" : v >= 65 ? "warning" : "error");

export default function TeacherProfileView({ teacherId, backHref }: { teacherId: string; backHref: string }) {
  const t = TEACHERS.find((x) => x.id === teacherId);
  const { items } = useActivity();
  const [filter, setFilter] = useState<"all" | ActivityType>("all");
  if (!t) return notFound();

  const daily = TEACHER_DAILY.find((d) => d.name === t.name);
  const events = items.filter((e) => e.teacher === t.name && (filter === "all" || e.type === filter));

  return (
    <div>
      <Link href={backHref} className="mb-4 inline-flex items-center gap-1 text-sm text-gray-500 hover:text-brand-500 dark:text-gray-400">← Back to teachers</Link>

      <PageHeader
        title={t.name}
        subtitle={`${t.subject} · ${t.classes.length} classes`}
        badge={<Pill tone={tone(t.quality)}>{t.quality >= 80 ? "Strong" : t.quality >= 65 ? "On track" : "Needs support"}</Pill>}
      />

      <div className="grid grid-cols-2 gap-4 xl:grid-cols-4">
        <MetricCard tone="brand" label="Teaching Quality" value={`${t.quality}%`} delta={{ value: "3%", up: true }} />
        <MetricCard tone="success" label="Student Growth" value={`${t.growth}%`} />
        <MetricCard tone={tone(t.coverage)} label="Coverage Adherence" value={`${t.coverage}%`} />
        <MetricCard tone="purple" label="Grading Turnaround" value={t.turnaround} />
      </div>

      <div className="mt-6 grid grid-cols-12 gap-6">
        {/* Activity timeline */}
        <div className="col-span-12 xl:col-span-8">
          <SectionCard
            title="Activity Timeline"
            action={
              <div className="flex flex-wrap gap-1.5">
                {FILTERS.map((f) => (
                  <button key={f} onClick={() => setFilter(f)} className={`rounded-full px-2.5 py-1 text-xs font-medium capitalize transition ${filter === f ? "bg-brand-500 text-white" : "border border-gray-200 text-gray-500 hover:bg-gray-50 dark:border-gray-700 dark:text-gray-400"}`}>{f}</button>
                ))}
              </div>
            }
          >
            {events.length ? (
              <ol className="relative space-y-4 border-l border-gray-100 pl-5 dark:border-gray-800">
                {events.map((e) => (
                  <li key={e.id} className="relative">
                    <span className="absolute -left-[26px] flex size-6 items-center justify-center rounded-full bg-white text-sm dark:bg-gray-900">{ACTIVITY_ICON[e.type]}</span>
                    <div className="flex items-start justify-between gap-3">
                      <p className="text-sm text-gray-700 dark:text-gray-300">{e.action}</p>
                      <span className="shrink-0 text-xs text-gray-400">{e.time}</span>
                    </div>
                  </li>
                ))}
              </ol>
            ) : (
              <p className="text-sm text-gray-400">No {filter === "all" ? "" : filter + " "}activity recorded.</p>
            )}
          </SectionCard>
        </div>

        {/* Right column */}
        <div className="col-span-12 space-y-6 xl:col-span-4">
          <SectionCard title="Today's Compliance">
            {daily ? (
              <div className="space-y-2.5 text-sm">
                <Row label="Coverage logged" ok={daily.coverage} />
                <Row label="Attendance taken" ok={daily.attendance} />
                <Row label="Lesson plan submitted" ok={daily.lessonPlan} />
                <div className="flex items-center justify-between">
                  <span className="text-gray-600 dark:text-gray-300">Grading pending</span>
                  {daily.gradingPending === 0 ? <Pill tone="success">Done</Pill> : <Pill tone={daily.gradingPending > 3 ? "error" : "warning"}>{daily.gradingPending} due</Pill>}
                </div>
                <p className="pt-1 text-xs text-gray-400">Last active: {daily.lastActive}</p>
                {daily.flag && <p className="rounded-lg bg-warning-50 p-2 text-xs text-warning-600 dark:bg-warning-500/10 dark:text-orange-400">⚠ {daily.flag}</p>}
              </div>
            ) : <p className="text-sm text-gray-400">No activity logged today.</p>}
          </SectionCard>

          <SectionCard title="Classes">
            <div className="space-y-2">
              {t.classes.map((c) => (
                <div key={c} className="flex items-center justify-between rounded-lg border border-gray-100 px-3 py-2.5 text-sm dark:border-gray-800">
                  <span className="text-gray-700 dark:text-gray-300">{c}</span>
                  <span className="text-xs text-gray-400">→</span>
                </div>
              ))}
            </div>
          </SectionCard>

          <SectionCard title="Coverage Adherence">
            <ProgressBar value={t.coverage} tone={tone(t.coverage)} />
            <p className="mt-2 text-xs text-gray-500 dark:text-gray-400">
              {t.coverage >= 80 ? "On track with the academic calendar." : "Behind pace — recommend a coaching check-in and a revised plan."}
            </p>
          </SectionCard>
        </div>
      </div>
    </div>
  );
}

function Row({ label, ok }: { label: string; ok: boolean }) {
  return (
    <div className="flex items-center justify-between">
      <span className="text-gray-600 dark:text-gray-300">{label}</span>
      {ok ? <Pill tone="success">Yes</Pill> : <Pill tone="error">No</Pill>}
    </div>
  );
}
