import type { Metadata } from "next";
import Link from "next/link";
import { PageHeader, MetricCard, ProgressBar, Avatar, Pill, Tone } from "@/components/school/ui";
import { STUDENTS } from "@/lib/mock";

export const metadata: Metadata = { title: "Students | School Intelligence System" };

const riskTone: Record<string, Tone> = { low: "success", watch: "warning", high: "error" };
const riskLabel: Record<string, string> = { low: "On track", watch: "Watch", high: "High risk" };

export default function StudentsPage() {
  const high = STUDENTS.filter((s) => s.risk === "high").length;
  const watch = STUDENTS.filter((s) => s.risk === "watch").length;
  const avg = Math.round(STUDENTS.reduce((a, s) => a + s.mastery, 0) / STUDENTS.length);

  return (
    <div>
      <PageHeader title="Students" subtitle="Grade 6 Math · Section B · Living profiles powered by each student's digital twin." />

      <div className="mb-6 grid grid-cols-2 gap-4 xl:grid-cols-4">
        <MetricCard tone="brand" label="Total Students" value={STUDENTS.length} />
        <MetricCard tone="success" label="Avg Mastery" value={`${avg}%`} />
        <MetricCard tone="warning" label="On Watch" value={watch} />
        <MetricCard tone="error" label="High Risk" value={high} />
      </div>

      <div className="overflow-x-auto rounded-2xl border border-gray-200 bg-white dark:border-gray-800 dark:bg-white/[0.03]">
        <table className="min-w-full text-sm">
          <thead className="border-b border-gray-100 bg-gray-50 text-xs uppercase tracking-wide text-gray-500 dark:border-gray-800 dark:bg-white/[0.03] dark:text-gray-400">
            <tr>
              <th className="px-5 py-3.5 text-left font-medium">Student</th>
              <th className="px-4 py-3.5 text-left font-medium">Mastery</th>
              <th className="px-4 py-3.5 text-center font-medium">Attendance</th>
              <th className="px-4 py-3.5 text-center font-medium">Homework</th>
              <th className="px-4 py-3.5 text-left font-medium">Weak Topics</th>
              <th className="px-4 py-3.5 text-left font-medium">Status</th>
              <th className="px-4 py-3.5"></th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100 dark:divide-gray-800">
            {STUDENTS.map((s) => (
              <tr key={s.id} className="hover:bg-gray-50 dark:hover:bg-white/[0.02]">
                <td className="px-5 py-4">
                  <div className="flex items-center gap-3">
                    <Avatar name={s.name} src={s.avatar} />
                    <div>
                      <p className="font-medium text-gray-800 dark:text-white/90">{s.name}</p>
                      <p className="text-xs text-gray-400">Grade {s.grade} · Sec {s.section}</p>
                    </div>
                  </div>
                </td>
                <td className="px-4 py-4">
                  <div className="flex items-center gap-2">
                    <ProgressBar className="w-24" value={s.mastery} tone={s.mastery >= 75 ? "success" : s.mastery >= 55 ? "warning" : "error"} />
                    <span className="text-xs font-medium text-gray-700 dark:text-gray-300">{s.mastery}%</span>
                  </div>
                </td>
                <td className="px-4 py-4 text-center text-gray-600 dark:text-gray-300">{s.attendance}%</td>
                <td className="px-4 py-4 text-center text-gray-600 dark:text-gray-300">{s.homework}%</td>
                <td className="px-4 py-4">
                  <div className="flex flex-wrap gap-1">
                    {s.weakTopics.length ? s.weakTopics.slice(0, 2).map((t) => <Pill key={t} tone="light">{t}</Pill>) : <span className="text-xs text-gray-400">None</span>}
                  </div>
                </td>
                <td className="px-4 py-4"><Pill tone={riskTone[s.risk]}>{riskLabel[s.risk]}</Pill></td>
                <td className="px-4 py-4 text-right"><Link href={`/teacher/students/${s.id}`} className="text-sm font-medium text-brand-500 hover:text-brand-600">View twin →</Link></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
