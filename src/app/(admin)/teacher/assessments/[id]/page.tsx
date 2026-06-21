import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PageHeader, MetricCard, SectionCard, Avatar, Pill } from "@/components/school/ui";
import { ActionButton } from "@/components/school/Toast";
import { ASSESSMENTS, STUDENTS } from "@/lib/mock";

export const metadata: Metadata = { title: "Assessment Delivery | School Intelligence System" };

export default async function AssessmentDetail({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const a = ASSESSMENTS.find((x) => x.id === id);
  if (!a) return notFound();
  const attempts = STUDENTS.slice(0, 8);

  return (
    <div>
      <PageHeader
        title={a.title}
        subtitle={`${a.cls} · ${a.type} · ${a.date}`}
        badge={<Pill tone={a.status === "live" ? "brand" : a.status === "completed" ? "success" : "info"}>{a.status[0].toUpperCase() + a.status.slice(1)}</Pill>}
        actions={<Link href="/teacher/grading" className="rounded-lg bg-brand-500 px-4 py-2.5 text-sm font-medium text-white hover:bg-brand-600">Go to Grading Review →</Link>}
      />

      <div className="mb-6 grid grid-cols-2 gap-4 xl:grid-cols-4">
        <MetricCard tone="brand" label="Assigned Students" value="8" sub="100% of class" />
        <MetricCard tone="success" label="Submissions" value="7" sub="87.5%" />
        <MetricCard tone="error" label="Absent" value="1" sub="12.5%" />
        <MetricCard tone="purple" label="Avg Time" value="28m" sub="of 45m allocated" />
      </div>

      <div className="grid grid-cols-12 gap-6">
        <div className="col-span-12 xl:col-span-8">
          <SectionCard title="Student Attempts">
            <div className="overflow-hidden rounded-xl border border-gray-100 dark:border-gray-800">
              <table className="min-w-full text-sm">
                <thead className="bg-gray-50 text-xs text-gray-500 dark:bg-white/[0.03] dark:text-gray-400">
                  <tr>
                    <th className="px-4 py-3 text-left font-medium">Student</th>
                    <th className="px-4 py-3 text-left font-medium">Submission</th>
                    <th className="px-4 py-3 text-left font-medium">Attempt Time</th>
                    <th className="px-4 py-3 text-center font-medium">Mode</th>
                    <th className="px-4 py-3 text-right font-medium"></th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100 dark:divide-gray-800">
                  {attempts.map((s, i) => {
                    const absent = i === 7;
                    return (
                      <tr key={s.id}>
                        <td className="px-4 py-3.5">
                          <div className="flex items-center gap-2.5">
                            <Avatar name={s.name} src={s.avatar} size={30} />
                            <span className="text-gray-700 dark:text-gray-300">{s.name}</span>
                          </div>
                        </td>
                        <td className="px-4 py-3.5">{absent ? <Pill tone="error">Absent</Pill> : <Pill tone="success">Submitted</Pill>}</td>
                        <td className="px-4 py-3.5 text-gray-500 dark:text-gray-400">{absent ? "—" : `May 14, 10:${28 + i} AM`}</td>
                        <td className="px-4 py-3.5 text-center text-gray-500 dark:text-gray-400">Online</td>
                        <td className="px-4 py-3.5 text-right">
                          {!absent && <Link href="/teacher/grading" className="rounded-lg border border-gray-200 px-3 py-1.5 text-xs font-medium text-gray-700 hover:bg-gray-50 dark:border-gray-700 dark:text-gray-300">Review</Link>}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </SectionCard>
        </div>

        <div className="col-span-12 space-y-6 xl:col-span-4">
          <SectionCard title="Delivery Details">
            <dl className="space-y-2.5 text-sm">
              {[["Type", a.type], ["Topic", "Fractions & Decimals"], ["Questions", `${a.questions}`], ["Total Marks", `${a.marks}`], ["Duration", "45 mins"], ["Delivery Mode", "Online"], ["Scheduled", a.date]].map(([k, v]) => (
                <div key={k} className="flex justify-between">
                  <dt className="text-gray-400">{k}</dt>
                  <dd className="font-medium text-gray-700 dark:text-gray-300">{v}</dd>
                </div>
              ))}
            </dl>
          </SectionCard>
          <SectionCard title="Attempt Timeline">
            <ol className="space-y-4">
              {[["Started", "May 14, 10:00 AM", "bg-success-500"], ["In progress", "Live monitoring", "bg-brand-500"], ["Completed", "7 of 8 submitted", "bg-warning-500"]].map(([t, d, c]) => (
                <li key={t} className="flex gap-3">
                  <span className={`mt-1 size-2.5 rounded-full ${c}`} />
                  <div><p className="text-sm font-medium text-gray-800 dark:text-white/90">{t}</p><p className="text-xs text-gray-400">{d}</p></div>
                </li>
              ))}
            </ol>
            <div className="mt-4 space-y-2">
              <ActionButton toast="Upload dialog opened" tone="info" className="w-full rounded-lg border border-gray-200 px-4 py-2.5 text-sm font-medium text-gray-700 hover:bg-gray-50 dark:border-gray-700 dark:text-gray-300">Upload Scanned Sheets</ActionButton>
              <ActionButton toast="Manual results entry opened" tone="info" className="w-full rounded-lg border border-gray-200 px-4 py-2.5 text-sm font-medium text-gray-700 hover:bg-gray-50 dark:border-gray-700 dark:text-gray-300">Enter Results</ActionButton>
            </div>
          </SectionCard>
        </div>
      </div>
    </div>
  );
}
