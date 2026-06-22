"use client";
import Link from "next/link";
import { PageHeader, MetricCard, SectionCard, Avatar, Pill } from "@/components/school/ui";
import { useActivity } from "@/components/school/ActivityStore";
import { TEACHER_DAILY, ACTIVITY_ICON, teacherSlug } from "@/lib/mock";

const Check = ({ ok }: { ok: boolean }) =>
  ok ? (
    <span className="inline-flex size-6 items-center justify-center rounded-full bg-success-50 text-xs text-success-600 dark:bg-success-500/15">✓</span>
  ) : (
    <span className="inline-flex size-6 items-center justify-center rounded-full bg-error-50 text-xs text-error-600 dark:bg-error-500/15">✕</span>
  );

export default function DailyOperations({ subtitle, base }: { subtitle: string; base: string }) {
  const { items } = useActivity();

  const total = TEACHER_DAILY.length;
  const activeToday = TEACHER_DAILY.filter((t) => t.lastActive.startsWith("Today")).length;
  const coveragePct = Math.round((TEACHER_DAILY.filter((t) => t.coverage).length / total) * 100);
  const attendancePct = Math.round((TEACHER_DAILY.filter((t) => t.attendance).length / total) * 100);
  const gradingOnTime = Math.round((TEACHER_DAILY.filter((t) => t.gradingPending <= 2).length / total) * 100);
  const flagged = TEACHER_DAILY.filter((t) => t.flag);

  return (
    <div>
      <PageHeader title="Daily Operations" subtitle={subtitle} badge={<Pill tone="brand">Live · today</Pill>} />

      <div className="grid grid-cols-2 gap-4 xl:grid-cols-4">
        <MetricCard tone="brand" label="Teachers Active Today" value={`${activeToday}/${total}`} sub="Logged in & working" />
        <MetricCard tone={coveragePct >= 80 ? "success" : "warning"} label="Coverage Logged" value={`${coveragePct}%`} sub="Today" />
        <MetricCard tone={attendancePct >= 80 ? "success" : "warning"} label="Attendance Taken" value={`${attendancePct}%`} sub="Today" />
        <MetricCard tone={gradingOnTime >= 80 ? "success" : "warning"} label="Grading On-Time" value={`${gradingOnTime}%`} sub="≤ 2 pending" />
      </div>

      <div className="mt-6 grid grid-cols-12 gap-6">
        {/* Live activity feed */}
        <div className="col-span-12 xl:col-span-5">
          <SectionCard title="Live Activity Feed" action={<span className="text-xs text-gray-400">Today</span>}>
            <ol className="relative space-y-4 border-l border-gray-100 pl-5 dark:border-gray-800">
              {items.map((e) => (
                <li key={e.id} className="relative">
                  <span className="absolute -left-[26px] flex size-6 items-center justify-center rounded-full bg-white text-sm dark:bg-gray-900">{ACTIVITY_ICON[e.type]}</span>
                  <div className="flex items-start justify-between gap-3">
                    <p className="text-sm text-gray-700 dark:text-gray-300">
                      <span className="font-medium text-gray-800 dark:text-white/90">{e.teacher}</span> {e.action}
                    </p>
                    <span className="shrink-0 text-xs text-gray-400">{e.time}</span>
                  </div>
                </li>
              ))}
            </ol>
          </SectionCard>
        </div>

        {/* Teacher compliance + exceptions */}
        <div className="col-span-12 space-y-6 xl:col-span-7">
          {flagged.length > 0 && (
            <div className="rounded-2xl border border-warning-200 bg-warning-50 p-4 dark:border-warning-500/20 dark:bg-warning-500/10">
              <p className="mb-2 text-sm font-medium text-gray-800 dark:text-white/90">⚠ Needs follow-up today</p>
              <ul className="space-y-1.5">
                {flagged.map((t) => (
                  <li key={t.name} className="flex items-center justify-between text-sm">
                    <span className="text-gray-700 dark:text-gray-300"><span className="font-medium">{t.name}</span> ({t.subject})</span>
                    <span className="text-xs text-warning-600 dark:text-orange-400">{t.flag}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          <SectionCard title="Teacher Daily Compliance">
            <div className="overflow-x-auto rounded-xl border border-gray-100 dark:border-gray-800">
              <table className="min-w-full text-sm">
                <thead className="bg-gray-50 text-xs text-gray-500 dark:bg-white/[0.03] dark:text-gray-400">
                  <tr>
                    <th className="px-4 py-3 text-left font-medium">Teacher</th>
                    <th className="px-3 py-3 text-center font-medium">Coverage</th>
                    <th className="px-3 py-3 text-center font-medium">Attendance</th>
                    <th className="px-3 py-3 text-center font-medium">Grading</th>
                    <th className="px-3 py-3 text-center font-medium">Lesson Plan</th>
                    <th className="px-4 py-3 text-left font-medium">Last Active</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100 dark:divide-gray-800">
                  {TEACHER_DAILY.map((t) => (
                    <tr key={t.name} className="hover:bg-gray-50 dark:hover:bg-white/[0.02]">
                      <td className="px-4 py-3.5">
                        <Link href={`${base}/teachers/${teacherSlug(t.name)}`} className="flex items-center gap-2.5 hover:text-brand-500">
                          <Avatar name={t.name} size={32} />
                          <div>
                            <p className="font-medium text-gray-800 hover:text-brand-500 dark:text-white/90">{t.name}</p>
                            <p className="text-xs text-gray-400">{t.subject}</p>
                          </div>
                        </Link>
                      </td>
                      <td className="px-3 py-3.5 text-center"><Check ok={t.coverage} /></td>
                      <td className="px-3 py-3.5 text-center"><Check ok={t.attendance} /></td>
                      <td className="px-3 py-3.5 text-center">
                        {t.gradingPending === 0 ? <Pill tone="success">Done</Pill> : <Pill tone={t.gradingPending > 3 ? "error" : "warning"}>{t.gradingPending} due</Pill>}
                      </td>
                      <td className="px-3 py-3.5 text-center"><Check ok={t.lessonPlan} /></td>
                      <td className="px-4 py-3.5 text-xs text-gray-500 dark:text-gray-400">{t.lastActive}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="mt-3 text-xs text-gray-400">Every teacher action — coverage, assessments, grading, attendance, observations — feeds this view in real time.</p>
          </SectionCard>
        </div>
      </div>
    </div>
  );
}
