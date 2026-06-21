import type { Metadata } from "next";
import Link from "next/link";
import { PageHeader, MetricCard, SectionCard, ProgressBar, Pill } from "@/components/school/ui";
import { ActionButton } from "@/components/school/Toast";
import { BarCompare, LineTrend } from "@/components/school/charts";
import { GRADE_PERF } from "@/lib/mock";

export const metadata: Metadata = { title: "Principal Command Center | School Intelligence System" };

export default function PrincipalCommandCenter() {
  return (
    <div>
      <PageHeader
        title="Principal Command Center"
        subtitle="Everything in real time — teaching, learning and wellbeing across the school."
        actions={
          <div className="flex gap-2">
            <ActionButton toast="Snapshot exported" tone="info" className="rounded-lg border border-gray-200 px-4 py-2.5 text-sm font-medium text-gray-700 hover:bg-gray-50 dark:border-gray-700 dark:text-gray-300">Export Snapshot</ActionButton>
            <Link href="/principal/ai-brain" className="rounded-lg bg-brand-500 px-4 py-2.5 text-sm font-medium text-white hover:bg-brand-600">Ask AI Brain</Link>
          </div>
        }
      />

      <div className="grid grid-cols-2 gap-4 xl:grid-cols-4">
        <MetricCard tone="brand" label="Academic Health" value="76%" delta={{ value: "3%", up: true }} sub="School-wide" />
        <MetricCard tone="success" label="Teaching Quality" value="78%" delta={{ value: "2%", up: true }} />
        <MetricCard tone="purple" label="Wellbeing Index" value="78%" delta={{ value: "1%", up: true }} />
        <MetricCard tone="error" label="At-Risk Students" value="124" delta={{ value: "12", up: false }} />
      </div>

      <div className="mt-6 grid grid-cols-12 gap-6">
        <div className="col-span-12 xl:col-span-8">
          <SectionCard title="Student Performance by Grade" action={<Link href="/principal/comparisons" className="text-sm font-medium text-brand-500">Compare</Link>}>
            <BarCompare
              categories={GRADE_PERF.map((g) => g.grade)}
              series={[
                { name: "Coverage", data: GRADE_PERF.map((g) => g.coverage) },
                { name: "Mastery", data: GRADE_PERF.map((g) => g.mastery) },
                { name: "Readiness", data: GRADE_PERF.map((g) => g.readiness) },
              ]}
              height={290}
            />
          </SectionCard>
        </div>
        <div className="col-span-12 xl:col-span-4">
          <SectionCard title="Academic Health Trend">
            <LineTrend categories={["Jan", "Feb", "Mar", "Apr", "May", "Jun"]} series={[{ name: "Health", data: [70, 71, 72, 74, 75, 76] }]} height={290} />
          </SectionCard>
        </div>

        <div className="col-span-12 xl:col-span-6">
          <SectionCard title="Subject Comparison" action={<Link href="/principal/comparisons" className="text-sm font-medium text-brand-500">Details</Link>}>
            <div className="space-y-3">
              {[["Mathematics", 74], ["Science", 78], ["English", 69], ["Social Studies", 81], ["Arts", 72]].map(([s, v]) => (
                <div key={s as string} className="flex items-center gap-3">
                  <span className="w-32 shrink-0 text-sm text-gray-700 dark:text-gray-300">{s}</span>
                  <ProgressBar value={v as number} tone={(v as number) >= 78 ? "success" : (v as number) >= 70 ? "brand" : "warning"} />
                  <span className="w-10 text-right text-xs text-gray-500">{v}%</span>
                </div>
              ))}
            </div>
          </SectionCard>
        </div>
        <div className="col-span-12 xl:col-span-6">
          <SectionCard title="Quick Views">
            <div className="grid grid-cols-2 gap-3">
              {[
                ["Teacher Performance", "/principal/teachers"],
                ["Wellbeing Trends", "/principal/wellbeing"],
                ["Class Comparisons", "/principal/comparisons"],
                ["AI School Brain", "/principal/ai-brain"],
              ].map(([t, h]) => (
                <Link key={t} href={h} className="rounded-xl border border-gray-100 p-4 text-sm font-medium text-gray-700 transition hover:border-brand-200 hover:bg-brand-25 dark:border-gray-800 dark:text-gray-300 dark:hover:bg-brand-500/10">
                  {t} →
                </Link>
              ))}
            </div>
            <div className="mt-3 rounded-xl bg-brand-25 p-3 text-sm text-gray-600 dark:bg-brand-500/10 dark:text-gray-300">
              <Pill tone="warning">Attention</Pill> Grade 8 is behind on coverage and shows the lowest wellbeing — recommend a coordinated intervention.
            </div>
          </SectionCard>
        </div>
      </div>
    </div>
  );
}
