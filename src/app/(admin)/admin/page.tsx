import type { Metadata } from "next";
import Link from "next/link";
import { PageHeader, MetricCard, SectionCard, ProgressBar, Avatar, Pill } from "@/components/school/ui";
import { ActionButton } from "@/components/school/Toast";
import { BarCompare, LineTrend } from "@/components/school/charts";
import { GRADE_PERF, INTERVENTIONS, CLASSES } from "@/lib/mock";

export const metadata: Metadata = { title: "Command Center | School Intelligence System" };

export default function AdminCommandCenter() {
  return (
    <div>
      <PageHeader
        title="School Intelligence Command Center"
        subtitle="Spring Term 2026 · Live operational and academic visibility across the school."
        actions={
          <div className="flex gap-2">
            <ActionButton toast="School report exported" tone="info" className="rounded-lg border border-gray-200 px-4 py-2.5 text-sm font-medium text-gray-700 hover:bg-gray-50 dark:border-gray-700 dark:text-gray-300">Export Report</ActionButton>
            <Link href="/admin/ai-brain" className="rounded-lg bg-brand-500 px-4 py-2.5 text-sm font-medium text-white hover:bg-brand-600">Ask AI Brain</Link>
          </div>
        }
      />

      <div className="grid grid-cols-2 gap-4 xl:grid-cols-4">
        <MetricCard tone="brand" label="Teaching Quality" value="78%" delta={{ value: "3%", up: true }} sub="School-wide index" />
        <MetricCard tone="warning" label="Syllabus On-Track" value="71%" delta={{ value: "2%", up: false }} sub="4 of 9 grades behind" />
        <MetricCard tone="error" label="Active Risks" value="124" delta={{ value: "12", up: false }} sub="Students flagged" />
        <MetricCard tone="success" label="Exam Readiness" value="81%" delta={{ value: "5%", up: true }} sub="Board-exam projection" />
      </div>

      <div className="mt-6 grid grid-cols-12 gap-6">
        <div className="col-span-12 xl:col-span-8">
          <SectionCard title="Performance by Grade" action={<span className="text-xs text-gray-400">Coverage · Mastery · Readiness</span>}>
            <BarCompare
              categories={GRADE_PERF.map((g) => g.grade)}
              series={[
                { name: "Coverage", data: GRADE_PERF.map((g) => g.coverage) },
                { name: "Mastery", data: GRADE_PERF.map((g) => g.mastery) },
                { name: "Readiness", data: GRADE_PERF.map((g) => g.readiness) },
              ]}
              height={280}
            />
          </SectionCard>

          <SectionCard title="Class Coverage Status" className="mt-6">
            <div className="space-y-3">
              {CLASSES.map((c) => (
                <div key={c.id} className="flex items-center gap-4 rounded-xl border border-gray-100 p-3 dark:border-gray-800">
                  <span className="w-40 shrink-0 text-sm font-medium text-gray-800 dark:text-white/90">Grade {c.grade} {c.subject}</span>
                  <ProgressBar value={c.coverage} tone={c.coverage >= 70 ? "success" : "warning"} />
                  <span className="w-12 text-right text-sm font-medium text-gray-700 dark:text-gray-300">{c.coverage}%</span>
                  <Pill tone={c.coverage >= 70 ? "success" : "warning"}>{c.coverage >= 70 ? "On track" : "Behind"}</Pill>
                </div>
              ))}
            </div>
          </SectionCard>
        </div>

        <div className="col-span-12 space-y-6 xl:col-span-4">
          <SectionCard title="Readiness Trend">
            <LineTrend categories={["Jan", "Feb", "Mar", "Apr", "May", "Jun"]} series={[{ name: "Readiness", data: [64, 66, 68, 70, 71, 73] }]} height={200} />
          </SectionCard>

          <SectionCard title="Priority Interventions" action={<Link href="/admin/interventions" className="text-sm font-medium text-brand-500">View all</Link>}>
            <div className="space-y-3">
              {INTERVENTIONS.slice(0, 4).map((it) => (
                <Link key={it.student} href={`/admin/students/${it.student.toLowerCase().replace(/\s+/g, "-")}`} className="flex items-center justify-between rounded-lg px-1 py-1 transition hover:bg-gray-50 dark:hover:bg-white/[0.02]">
                  <div className="flex items-center gap-3">
                    <Avatar name={it.student} size={32} />
                    <div>
                      <p className="text-sm font-medium text-gray-800 dark:text-white/90">{it.student}</p>
                      <p className="text-xs text-gray-400">{it.reason}</p>
                    </div>
                  </div>
                  <Pill tone={it.risk === "high" ? "error" : "warning"}>{it.risk}</Pill>
                </Link>
              ))}
            </div>
          </SectionCard>
        </div>
      </div>
    </div>
  );
}
