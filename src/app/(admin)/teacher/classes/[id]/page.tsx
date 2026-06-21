import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PageHeader, SectionCard, MetricCard, ProgressBar, Avatar, Pill, QuickAction } from "@/components/school/ui";
import { CLASSES, SYLLABUS, STUDENTS } from "@/lib/mock";

export const metadata: Metadata = { title: "Class Overview | School Intelligence System" };

const acts = [
  { icon: "📘", text: "Coverage updated — Fractions & Decimals", time: "Today, 8:40 AM" },
  { icon: "📝", text: "Chapter Quiz graded — 24 submissions", time: "Yesterday" },
  { icon: "📎", text: "Worksheet shared — Decimal Operations", time: "Yesterday" },
  { icon: "📅", text: "Lesson plan added — Comparing Fractions", time: "May 12" },
];

export default async function ClassOverview({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const cls = CLASSES.find((c) => c.id === id);
  if (!cls) return notFound();
  const attention = STUDENTS.filter((s) => s.risk !== "low").slice(0, 4);

  return (
    <div>
      <PageHeader
        title={`Grade ${cls.grade} ${cls.subject}`}
        subtitle={`Section ${cls.section} · Current chapter: ${cls.chapter} · ${cls.students} students · Room ${cls.room}`}
        badge={<Pill tone="brand">Live</Pill>}
        actions={<Link href="/teacher/coverage" className="rounded-lg bg-brand-500 px-4 py-2.5 text-sm font-medium text-white hover:bg-brand-600">Update Coverage</Link>}
      />

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <MetricCard tone="brand" label="Coverage Progress" value={`${cls.coverage}%`} sub="11 of 20 topics" />
        <MetricCard tone="success" label="Avg Quiz Score" value={`${cls.avgQuiz}%`} sub="Class average" delta={{ value: "4%", up: true }} />
        <MetricCard tone="warning" label="Homework Completion" value={`${cls.homework}%`} sub="28 of 32 students" />
        <MetricCard tone="purple" label="Attendance" value={`${cls.attendance}%`} sub="This month" />
      </div>

      <div className="mt-6 grid grid-cols-12 gap-6">
        <div className="col-span-12 xl:col-span-4">
          <SectionCard title="Recent Activity">
            <div className="space-y-4">
              {acts.map((a, i) => (
                <div key={i} className="flex gap-3">
                  <span className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-gray-50 text-base dark:bg-white/[0.03]">{a.icon}</span>
                  <div>
                    <p className="text-sm text-gray-700 dark:text-gray-300">{a.text}</p>
                    <p className="text-xs text-gray-400">{a.time}</p>
                  </div>
                </div>
              ))}
            </div>
          </SectionCard>
        </div>

        <div className="col-span-12 xl:col-span-4">
          <SectionCard title="Syllabus Progress" action={<Link href="/teacher/coverage" className="text-sm font-medium text-brand-500">Update</Link>}>
            <div className="space-y-3">
              {SYLLABUS.map((s) => (
                <div key={s.topic} className="flex items-center gap-3">
                  <span className={`flex size-6 shrink-0 items-center justify-center rounded-full text-[11px] font-bold ${
                    s.status === "done" ? "bg-success-500 text-white" : s.status === "progress" ? "bg-brand-500 text-white" : "border border-gray-300 text-gray-400 dark:border-gray-700"
                  }`}>{s.status === "done" ? "✓" : s.status === "progress" ? "·" : ""}</span>
                  <div className="flex-1">
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-gray-700 dark:text-gray-300">{s.topic}</span>
                      <span className="text-xs text-gray-400">{s.status === "todo" ? "Not started" : `${s.score}%`}</span>
                    </div>
                    {s.status !== "todo" && <ProgressBar className="mt-1" value={s.score} tone={s.status === "done" ? "success" : "brand"} />}
                  </div>
                </div>
              ))}
            </div>
          </SectionCard>
        </div>

        <div className="col-span-12 xl:col-span-4">
          <SectionCard title="Quick Actions">
            <div className="space-y-2">
              <QuickAction tone="brand" title="Open Lesson Support" desc="Guides, worksheets & activities" href="/teacher/lesson-support" icon={<I d="M12 6.5C10.5 5 8 4.5 4 5v13c4-.5 6.5 0 8 1.5 1.5-1.5 4-2 8-1.5V5c-4-.5-6.5 0-8 1.5Z" />} />
              <QuickAction tone="success" title="Update Coverage" desc="Mark topics & student signals" href="/teacher/coverage" icon={<I d="M9 11l3 3 8-8M20 12v6a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h9" />} />
              <QuickAction tone="purple" title="Create Quiz" desc="Auto-generate an assessment" href="/teacher/assessments/create" icon={<I d="M12 5v14M5 12h14" />} />
              <QuickAction tone="info" title="View Student List" desc="See profiles & performance" href="/teacher/students" icon={<I d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8Z" />} />
            </div>
          </SectionCard>

          <SectionCard title="Students Needing Attention" className="mt-6">
            <div className="space-y-3">
              {attention.map((s) => (
                <Link key={s.id} href={`/teacher/students/${s.id}`} className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <Avatar name={s.name} src={s.avatar} size={32} />
                    <div>
                      <p className="text-sm font-medium text-gray-800 dark:text-white/90">{s.name}</p>
                      <p className="text-xs text-gray-400">{s.weakTopics[0]}</p>
                    </div>
                  </div>
                  <Pill tone={s.risk === "high" ? "error" : "warning"}>{s.mastery}%</Pill>
                </Link>
              ))}
            </div>
          </SectionCard>
        </div>
      </div>
    </div>
  );
}

function I({ d }: { d: string }) {
  return <svg className="size-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"><path d={d} /></svg>;
}
