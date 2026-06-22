"use client";
import Link from "next/link";
import { useParams } from "next/navigation";
import { PageHeader, MetricCard, SectionCard, Avatar, Pill, Tone } from "@/components/school/ui";
import { ActionButton } from "@/components/school/Toast";
import { LineTrend } from "@/components/school/charts";
import { useInterventions } from "@/components/school/InterventionsStore";
import { INTERVENTION_CASE } from "@/lib/mock";

const slug = (n: string) => n.toLowerCase().replace(/\s+/g, "-");
const statusTone: Record<string, Tone> = { Open: "warning", "In progress": "brand", Done: "success", Resolved: "success" };

export default function InterventionCasePage() {
  const params = useParams();
  const id = params?.id as string;
  const { items } = useInterventions();
  const it = items.find((x) => slug(x.student) === id) ?? items[0];
  const C = INTERVENTION_CASE;

  return (
    <div>
      <Link href="/admin/interventions" className="mb-4 inline-flex items-center gap-1 text-sm text-gray-500 hover:text-brand-500 dark:text-gray-400">← Back to Intervention Center</Link>

      <PageHeader
        title={`Intervention — ${it.student}`}
        subtitle={`${it.reason} · owner: ${it.owner}`}
        badge={<Pill tone={it.risk === "high" ? "error" : "warning"}>{it.risk} risk</Pill>}
        actions={
          <div className="flex gap-2">
            <ActionButton toast="Reassessment scheduled" tone="info" className="rounded-lg border border-gray-200 px-4 py-2.5 text-sm font-medium text-gray-700 hover:bg-gray-50 dark:border-gray-700 dark:text-gray-300">Schedule Reassessment</ActionButton>
            <Link href={`/admin/students/${slug(it.student)}`} className="rounded-lg bg-brand-500 px-4 py-2.5 text-sm font-medium text-white hover:bg-brand-600">Open Student Twin →</Link>
          </div>
        }
      />

      <div className="mb-6 grid grid-cols-2 gap-4 xl:grid-cols-4">
        <MetricCard tone="error" label="Mastery (before)" value={`${C.impact.before}%`} sub="At case start" />
        <MetricCard tone="success" label="Mastery (now)" value={`${C.impact.after}%`} delta={{ value: `${C.impact.after - C.impact.before}%`, up: true }} />
        <MetricCard tone="brand" label="Attendance" value={C.impact.attendance} sub="Since intervention" />
        <MetricCard tone="warning" label="Status" value={it.status} />
      </div>

      <div className="grid grid-cols-12 gap-6">
        <div className="col-span-12 xl:col-span-8">
          <SectionCard title="Owner Tasks & Workflow">
            <div className="overflow-x-auto rounded-xl border border-gray-100 dark:border-gray-800">
              <table className="min-w-full text-sm">
                <thead className="bg-gray-50 text-xs text-gray-500 dark:bg-white/[0.03] dark:text-gray-400">
                  <tr><th className="px-4 py-3 text-left font-medium">Task</th><th className="px-4 py-3 text-left font-medium">Owner</th><th className="px-4 py-3 text-left font-medium">Status</th></tr>
                </thead>
                <tbody className="divide-y divide-gray-100 dark:divide-gray-800">
                  {C.tasks.map((t) => (
                    <tr key={t.task}>
                      <td className="px-4 py-3.5 text-gray-700 dark:text-gray-300">{t.task}</td>
                      <td className="px-4 py-3.5">
                        <div className="flex items-center gap-2"><Avatar name={t.owner} size={26} /><span className="text-gray-600 dark:text-gray-300">{t.owner}</span></div>
                      </td>
                      <td className="px-4 py-3.5"><Pill tone={statusTone[t.status] ?? "light"}>{t.status}</Pill></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <ActionButton toast="Task added" tone="info" className="mt-3 rounded-lg border border-dashed border-gray-300 px-4 py-2 text-sm font-medium text-gray-500 hover:border-brand-300 hover:text-brand-500 dark:border-gray-700">+ Add task</ActionButton>
          </SectionCard>

          <SectionCard title="Progress Since Intervention" className="mt-6">
            <LineTrend categories={["Wk1", "Wk2", "Wk3", "Wk4", "Wk5", "Wk6"]} series={[{ name: "Mastery", data: C.progress }]} height={220} />
          </SectionCard>
        </div>

        <div className="col-span-12 space-y-6 xl:col-span-4">
          <SectionCard title="Evidence">
            <div className="space-y-3">
              {C.evidence.map((e) => (
                <div key={e.label} className="rounded-xl border border-gray-100 p-3 dark:border-gray-800">
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-600 dark:text-gray-300">{e.label}</span>
                    <span className="font-semibold text-gray-800 dark:text-white/90">{e.value}</span>
                  </div>
                  <p className="text-xs text-gray-400">{e.note}</p>
                </div>
              ))}
            </div>
          </SectionCard>

          <div className="rounded-2xl border border-success-200 bg-success-50 p-5 dark:border-success-500/20 dark:bg-success-500/10">
            <h3 className="text-base font-semibold text-gray-800 dark:text-white/90">Impact</h3>
            <p className="mt-2 text-sm text-gray-600 dark:text-gray-300">
              Mastery improved from {C.impact.before}% to {C.impact.after}% ({C.impact.after - C.impact.before} points) with attendance up {C.impact.attendance}. Recommend continuing the pathway and reassessing in 2 weeks.
            </p>
            <ActionButton toast="Marked resolved" className="mt-3 rounded-lg bg-brand-500 px-4 py-2.5 text-sm font-medium text-white hover:bg-brand-600">Mark Resolved</ActionButton>
          </div>
        </div>
      </div>
    </div>
  );
}
