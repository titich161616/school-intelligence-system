import type { Metadata } from "next";
import { PageHeader, MetricCard, SectionCard, ProgressBar } from "@/components/school/ui";
import { LineTrend } from "@/components/school/charts";
import { REVENUE_TREND, RETENTION_TREND, BRANCHES } from "@/lib/mock";

export const metadata: Metadata = { title: "Finance & Retention | School Intelligence System" };

export default function FinancePage() {
  return (
    <div>
      <PageHeader title="Finance & Retention" subtitle="Revenue growth and enrollment stability across the group." />

      <div className="mb-6 grid grid-cols-2 gap-4 xl:grid-cols-4">
        <MetricCard tone="success" label="Annual Revenue" value="$4.97M" delta={{ value: "8%", up: true }} />
        <MetricCard tone="brand" label="Avg Retention" value="93%" delta={{ value: "1%", up: true }} />
        <MetricCard tone="warning" label="Attrition Rate" value="7%" delta={{ value: "1%", up: true }} sub="Lower is better" />
        <MetricCard tone="purple" label="Revenue / Student" value="$1,420" delta={{ value: "3%", up: true }} />
      </div>

      <div className="grid grid-cols-12 gap-6">
        <div className="col-span-12 xl:col-span-6">
          <SectionCard title="Revenue Trend ($M)">
            <LineTrend categories={["Jan", "Feb", "Mar", "Apr", "May", "Jun"]} series={[{ name: "Revenue", data: REVENUE_TREND }]} colors={["#12b76a"]} height={280} />
          </SectionCard>
        </div>
        <div className="col-span-12 xl:col-span-6">
          <SectionCard title="Retention Trend (%)">
            <LineTrend categories={["Jan", "Feb", "Mar", "Apr", "May", "Jun"]} series={[{ name: "Retention", data: RETENTION_TREND }]} colors={["#465fff"]} height={280} />
          </SectionCard>
        </div>
        <div className="col-span-12">
          <SectionCard title="Retention by Branch">
            <div className="space-y-3">
              {BRANCHES.map((b) => (
                <div key={b.name} className="flex items-center gap-4 rounded-xl border border-gray-100 p-3 dark:border-gray-800">
                  <span className="w-40 shrink-0 text-sm font-medium text-gray-800 dark:text-white/90">{b.name}</span>
                  <ProgressBar value={b.retention} tone={b.retention >= 92 ? "success" : "warning"} />
                  <span className="w-12 text-right text-sm text-gray-600 dark:text-gray-300">{b.retention}%</span>
                </div>
              ))}
            </div>
          </SectionCard>
        </div>
      </div>
    </div>
  );
}
