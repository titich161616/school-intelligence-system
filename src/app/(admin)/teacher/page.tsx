import type { Metadata } from "next";
import Link from "next/link";
import { PageHeader, MetricCard, SectionCard, ProgressBar, Avatar, Pill, Donut } from "@/components/school/ui";
import { CLASSES, PENDING_TASKS, WEAK_TOPICS, STUDENTS } from "@/lib/mock";

export const metadata: Metadata = { title: "Teacher Home | School Intelligence System" };

const ico = {
  calendar: <svg className="size-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7"><rect x="3" y="4" width="18" height="17" rx="2" /><path d="M3 9h18M8 2v4M16 2v4" /></svg>,
  grade: <svg className="size-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7"><path d="M12 20h9M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4Z" /></svg>,
  doc: <svg className="size-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7"><path d="M14 3v5h5" /><path d="M6 3h8l5 5v13H6Z" /></svg>,
  warn: <svg className="size-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7"><path d="M12 4 2 20h20Z" /><path d="M12 10v4M12 17h.01" /></svg>,
};

export default function TeacherHome() {
  const attention = STUDENTS.filter((s) => s.risk !== "low").slice(0, 4);

  return (
    <div>
      <PageHeader
        title="Good morning, Ms. Ayesha"
        subtitle="Tuesday, May 14, 2026 · Here's what needs your attention today."
        actions={
          <Link href="/teacher/assessments/create" className="inline-flex items-center gap-2 rounded-lg bg-brand-500 px-4 py-2.5 text-sm font-medium text-white shadow-theme-xs transition hover:bg-brand-600">
            <svg className="size-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M12 5v14M5 12h14" /></svg>
            Create Assessment
          </Link>
        }
      />

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <MetricCard icon={ico.calendar} tone="brand" label="Today's Classes" value="4" sub="Next: Grade 6 Math · 9:20 AM" />
        <MetricCard icon={ico.grade} tone="warning" label="Pending Grading" value="2" sub="24 submissions to review" />
        <MetricCard icon={ico.doc} tone="purple" label="Assessments This Week" value="3" sub="1 live · 2 scheduled" />
        <MetricCard icon={ico.warn} tone="error" label="Students Needing Attention" value="7" sub="3 high risk" />
      </div>

      <div className="mt-6 grid grid-cols-12 gap-6">
        {/* Today's classes */}
        <div className="col-span-12 xl:col-span-7">
          <SectionCard
            title="Today's Classes"
            action={<Link href="/teacher/classes" className="text-sm font-medium text-brand-500 hover:text-brand-600">View all</Link>}
          >
            <div className="space-y-3">
              {CLASSES.map((c) => (
                <div key={c.id} className="flex items-center justify-between rounded-xl border border-gray-100 p-3 dark:border-gray-800">
                  <div className="flex items-center gap-3">
                    <span className={`flex size-12 flex-col items-center justify-center rounded-xl text-xs font-semibold ${
                      c.color === "brand" ? "bg-brand-50 text-brand-600" : c.color === "success" ? "bg-success-50 text-success-600" : "bg-purple-100 text-purple-600"
                    }`}>
                      <span className="text-base">{c.grade}</span>
                      <span className="text-[10px]">{c.subject.slice(0, 4)}</span>
                    </span>
                    <div>
                      <p className="text-sm font-medium text-gray-800 dark:text-white/90">Grade {c.grade} {c.subject}</p>
                      <p className="text-xs text-gray-500 dark:text-gray-400">{c.chapter} · Room {c.room}</p>
                    </div>
                  </div>
                  <Link href={`/teacher/classes/${c.id}`} className="rounded-lg border border-gray-200 px-3 py-1.5 text-xs font-medium text-gray-700 transition hover:bg-gray-50 dark:border-gray-700 dark:text-gray-300">Open Class</Link>
                </div>
              ))}
            </div>
          </SectionCard>

          {/* Pending actions */}
          <SectionCard title="Pending Actions" className="mt-6">
            <div className="space-y-2">
              {PENDING_TASKS.map((t) => (
                <div key={t.title} className="flex items-center justify-between rounded-xl border border-gray-100 p-3 dark:border-gray-800">
                  <div className="flex items-center gap-3">
                    <span className="size-2 rounded-full bg-brand-400" />
                    <span className="text-sm text-gray-700 dark:text-gray-300">{t.title}</span>
                    <Pill tone={t.tone as never}>{t.tag}</Pill>
                  </div>
                  <span className="text-xs text-gray-400">{t.due}</span>
                </div>
              ))}
            </div>
          </SectionCard>
        </div>

        {/* Right column */}
        <div className="col-span-12 space-y-6 xl:col-span-5">
          <SectionCard title="Quick Insights">
            <div className="space-y-4">
              <div>
                <div className="mb-2 flex items-center gap-2 text-sm font-medium text-gray-700 dark:text-gray-300">
                  <span className="text-warning-500">⚠</span> Weak Topic Alerts
                </div>
                {WEAK_TOPICS.map((w) => (
                  <div key={w.topic} className="mb-2">
                    <div className="mb-1 flex items-center justify-between text-xs">
                      <span className="text-gray-700 dark:text-gray-300">{w.topic}</span>
                      <span className="text-gray-400">{w.affected} students · {w.avg}% avg</span>
                    </div>
                    <ProgressBar value={w.avg} tone={w.severity === "high" ? "error" : "warning"} />
                  </div>
                ))}
              </div>
              <div className="rounded-xl bg-brand-25 p-3 dark:bg-brand-500/10">
                <p className="text-xs text-gray-500 dark:text-gray-400">Recent Quiz · Grade 6 Math</p>
                <div className="mt-2 grid grid-cols-3 gap-2 text-center">
                  <div><p className="text-lg font-bold text-gray-800 dark:text-white/90">24</p><p className="text-[11px] text-gray-400">Students</p></div>
                  <div><p className="text-lg font-bold text-gray-800 dark:text-white/90">76%</p><p className="text-[11px] text-gray-400">Avg</p></div>
                  <div><p className="text-lg font-bold text-error-500">5</p><p className="text-[11px] text-gray-400">Below 50%</p></div>
                </div>
              </div>
            </div>
          </SectionCard>

          <SectionCard title="Attendance Snapshot">
            <div className="flex items-center gap-6">
              <Donut value={90} label="Present" tone="success" />
              <div className="flex-1 space-y-3">
                <Row label="Present" value="108" tone="bg-success-500" />
                <Row label="Absent" value="8" tone="bg-error-500" />
                <Row label="Late" value="4" tone="bg-warning-500" />
                <p className="pt-1 text-xs text-gray-400">Total students: 120</p>
              </div>
            </div>
          </SectionCard>

          <SectionCard title="Students Needing Attention" action={<Link href="/teacher/students" className="text-sm font-medium text-brand-500">View all</Link>}>
            <div className="space-y-3">
              {attention.map((s) => (
                <Link key={s.id} href={`/teacher/students/${s.id}`} className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <Avatar name={s.name} src={s.avatar} />
                    <div>
                      <p className="text-sm font-medium text-gray-800 dark:text-white/90">{s.name}</p>
                      <p className="text-xs text-gray-400">{s.weakTopics[0] ?? "On track"}</p>
                    </div>
                  </div>
                  <Pill tone={s.risk === "high" ? "error" : "warning"}>{s.risk === "high" ? "High risk" : "Watch"}</Pill>
                </Link>
              ))}
            </div>
          </SectionCard>
        </div>
      </div>
    </div>
  );
}

function Row({ label, value, tone }: { label: string; value: string; tone: string }) {
  return (
    <div className="flex items-center justify-between text-sm">
      <span className="flex items-center gap-2 text-gray-600 dark:text-gray-300">
        <span className={`size-2.5 rounded-full ${tone}`} /> {label}
      </span>
      <span className="font-medium text-gray-800 dark:text-white/90">{value}</span>
    </div>
  );
}
