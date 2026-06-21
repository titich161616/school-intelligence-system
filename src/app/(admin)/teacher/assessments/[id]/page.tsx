"use client";
import Link from "next/link";
import { useParams } from "next/navigation";
import { PageHeader, MetricCard, SectionCard, Avatar, Pill, Tone } from "@/components/school/ui";
import { ActionButton } from "@/components/school/Toast";
import { useAssessments } from "@/components/school/AssessmentsStore";
import { STUDENTS } from "@/lib/mock";

const statusTone: Record<string, Tone> = { scheduled: "info", live: "brand", grading: "warning", completed: "success" };

export default function AssessmentDetail() {
  const params = useParams();
  const id = params?.id as string;
  const { items } = useAssessments();
  const a = items.find((x) => x.id === id);

  if (!a) {
    return (
      <div className="flex h-[60vh] flex-col items-center justify-center text-center">
        <p className="text-lg font-medium text-gray-800 dark:text-white/90">Assessment not found</p>
        <Link href="/teacher/assessments" className="mt-3 rounded-lg bg-brand-500 px-4 py-2.5 text-sm font-medium text-white hover:bg-brand-600">Back to Assessments</Link>
      </div>
    );
  }

  const header = (
    <PageHeader
      title={a.title}
      subtitle={`${a.cls} · ${a.type} · ${a.date}`}
      badge={<Pill tone={statusTone[a.status]}>{a.status[0].toUpperCase() + a.status.slice(1)}</Pill>}
      actions={
        a.status === "scheduled" ? (
          <ActionButton toast="Assessment delivery started" className="rounded-lg bg-brand-500 px-4 py-2.5 text-sm font-medium text-white hover:bg-brand-600">Start Delivery</ActionButton>
        ) : (
          <Link href="/teacher/grading" className="rounded-lg bg-brand-500 px-4 py-2.5 text-sm font-medium text-white hover:bg-brand-600">Go to Grading Review →</Link>
        )
      }
    />
  );

  // Scheduled (newly created) — nothing delivered yet
  if (a.status === "scheduled" || a.submissions === 0) {
    return (
      <div>
        {header}
        <div className="grid grid-cols-12 gap-6">
          <div className="col-span-12 xl:col-span-8">
            <SectionCard title="Ready to Deliver">
              <div className="flex flex-col items-center justify-center py-10 text-center">
                <span className="flex size-14 items-center justify-center rounded-2xl bg-brand-50 text-brand-500 dark:bg-brand-500/10">
                  <svg className="size-7" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6"><rect x="4" y="3" width="16" height="18" rx="2" /><path d="M9 8h6M9 12h6M9 16h4" /></svg>
                </span>
                <p className="mt-4 text-base font-medium text-gray-800 dark:text-white/90">This assessment is scheduled</p>
                <p className="mt-1 max-w-sm text-sm text-gray-500 dark:text-gray-400">It hasn&apos;t been delivered yet. Start delivery to let students attempt it, then results will flow into Grading.</p>
                <div className="mt-5 flex gap-2">
                  <ActionButton toast="Assessment delivery started" className="rounded-lg bg-brand-500 px-4 py-2.5 text-sm font-medium text-white hover:bg-brand-600">Start Delivery</ActionButton>
                  <ActionButton toast="Opened in editor" tone="info" className="rounded-lg border border-gray-200 px-4 py-2.5 text-sm font-medium text-gray-700 hover:bg-gray-50 dark:border-gray-700 dark:text-gray-300">Edit Questions</ActionButton>
                </div>
              </div>
            </SectionCard>
          </div>
          <div className="col-span-12 xl:col-span-4">
            <SectionCard title="Assessment Details">
              <dl className="space-y-2.5 text-sm">
                {[["Class", a.cls], ["Type", a.type], ["Questions", `${a.questions}`], ["Total Marks", `${a.marks}`], ["Scheduled", a.date], ["Status", "Scheduled"]].map(([k, v]) => (
                  <div key={k} className="flex justify-between">
                    <dt className="text-gray-400">{k}</dt>
                    <dd className="font-medium text-gray-700 dark:text-gray-300">{v}</dd>
                  </div>
                ))}
              </dl>
            </SectionCard>
          </div>
        </div>
      </div>
    );
  }

  // Delivered — show attempts
  const attempts = STUDENTS.slice(0, 8);
  return (
    <div>
      {header}
      <div className="mb-6 grid grid-cols-2 gap-4 xl:grid-cols-4">
        <MetricCard tone="brand" label="Assigned Students" value="8" sub="100% of class" />
        <MetricCard tone="success" label="Submissions" value={`${a.submissions}`} sub="87.5%" />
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
                        <td className="px-4 py-3.5 text-gray-500 dark:text-gray-400">{absent ? "—" : `${a.date}, 10:${28 + i} AM`}</td>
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

        <div className="col-span-12 xl:col-span-4">
          <SectionCard title="Delivery Details">
            <dl className="space-y-2.5 text-sm">
              {[["Type", a.type], ["Questions", `${a.questions}`], ["Total Marks", `${a.marks}`], ["Duration", "45 mins"], ["Delivery Mode", "Online"], ["Date", a.date]].map(([k, v]) => (
                <div key={k} className="flex justify-between">
                  <dt className="text-gray-400">{k}</dt>
                  <dd className="font-medium text-gray-700 dark:text-gray-300">{v}</dd>
                </div>
              ))}
            </dl>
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
