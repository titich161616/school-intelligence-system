"use client";
import Link from "next/link";
import { PageHeader, MetricCard, Pill, Tone } from "@/components/school/ui";
import { useAssessments } from "@/components/school/AssessmentsStore";

const statusTone: Record<string, Tone> = { scheduled: "info", live: "brand", grading: "warning", completed: "success" };

export default function AssessmentsPage() {
  const { items } = useAssessments();
  const count = (s: string) => items.filter((a) => a.status === s).length;

  return (
    <div>
      <PageHeader
        title="Assessments"
        subtitle="Create, deliver and track quizzes and exams across your classes."
        actions={
          <Link href="/teacher/assessments/create" className="inline-flex items-center gap-2 rounded-lg bg-brand-500 px-4 py-2.5 text-sm font-medium text-white hover:bg-brand-600">
            <svg className="size-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M12 5v14M5 12h14" /></svg>
            Create Assessment
          </Link>
        }
      />

      <div className="mb-6 grid grid-cols-2 gap-4 xl:grid-cols-4">
        <MetricCard tone="info" label="Scheduled" value={count("scheduled")} />
        <MetricCard tone="brand" label="Live now" value={count("live")} />
        <MetricCard tone="warning" label="Awaiting grading" value={count("grading")} />
        <MetricCard tone="success" label="Completed (term)" value={12 + count("completed")} />
      </div>

      <div className="overflow-x-auto rounded-2xl border border-gray-200 bg-white dark:border-gray-800 dark:bg-white/[0.03]">
        <table className="min-w-full text-sm">
          <thead className="border-b border-gray-100 bg-gray-50 text-xs uppercase tracking-wide text-gray-500 dark:border-gray-800 dark:bg-white/[0.03] dark:text-gray-400">
            <tr>
              <th className="px-5 py-3.5 text-left font-medium">Assessment</th>
              <th className="px-4 py-3.5 text-left font-medium">Class</th>
              <th className="px-4 py-3.5 text-left font-medium">Type</th>
              <th className="px-4 py-3.5 text-center font-medium">Items</th>
              <th className="px-4 py-3.5 text-center font-medium">Submissions</th>
              <th className="px-4 py-3.5 text-center font-medium">Avg</th>
              <th className="px-4 py-3.5 text-left font-medium">Status</th>
              <th className="px-4 py-3.5"></th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100 dark:divide-gray-800">
            {items.map((a) => (
              <tr key={a.id} className="hover:bg-gray-50 dark:hover:bg-white/[0.02]">
                <td className="px-5 py-4">
                  <p className="font-medium text-gray-800 dark:text-white/90">{a.title}</p>
                  <p className="text-xs text-gray-400">{a.date}</p>
                </td>
                <td className="px-4 py-4 text-gray-600 dark:text-gray-300">{a.cls}</td>
                <td className="px-4 py-4 text-gray-600 dark:text-gray-300">{a.type}</td>
                <td className="px-4 py-4 text-center text-gray-600 dark:text-gray-300">{a.questions}</td>
                <td className="px-4 py-4 text-center text-gray-600 dark:text-gray-300">{a.submissions || "—"}</td>
                <td className="px-4 py-4 text-center font-medium text-gray-800 dark:text-white/90">{a.avg ? `${a.avg}%` : "—"}</td>
                <td className="px-4 py-4"><Pill tone={statusTone[a.status]}>{a.status[0].toUpperCase() + a.status.slice(1)}</Pill></td>
                <td className="px-4 py-4 text-right">
                  <Link href={a.status === "grading" ? "/teacher/grading" : `/teacher/assessments/${a.id}`} className="text-sm font-medium text-brand-500 hover:text-brand-600">
                    {a.status === "grading" ? "Grade →" : a.status === "live" ? "Track →" : "View →"}
                  </Link>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
