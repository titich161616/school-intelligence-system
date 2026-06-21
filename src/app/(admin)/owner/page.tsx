import type { Metadata } from "next";
import Link from "next/link";
import { PageHeader, MetricCard, SectionCard, ProgressBar, Pill } from "@/components/school/ui";
import { ActionButton } from "@/components/school/Toast";
import { LineTrend, BarCompare } from "@/components/school/charts";
import { BRANCHES, REVENUE_TREND } from "@/lib/mock";

export const metadata: Metadata = { title: "Group Dashboard | School Intelligence System" };

export default function OwnerDashboard() {
  const totalStudents = BRANCHES.reduce((a, b) => a + b.students, 0);
  const totalRevenue = BRANCHES.reduce((a, b) => a + b.revenue, 0).toFixed(2);

  return (
    <div>
      <PageHeader
        title="Group Strategic Dashboard"
        subtitle="Performance, growth and satisfaction across all branches — at a glance."
        actions={
          <div className="flex gap-2">
            <ActionButton toast="Board report exported" tone="info" className="rounded-lg border border-gray-200 px-4 py-2.5 text-sm font-medium text-gray-700 hover:bg-gray-50 dark:border-gray-700 dark:text-gray-300">Board Report</ActionButton>
            <Link href="/owner/branches" className="rounded-lg bg-brand-500 px-4 py-2.5 text-sm font-medium text-white hover:bg-brand-600">Compare Branches</Link>
          </div>
        }
      />

      <div className="grid grid-cols-2 gap-4 xl:grid-cols-4">
        <MetricCard tone="brand" label="Total Students" value={totalStudents.toLocaleString()} delta={{ value: "4%", up: true }} sub="Across 4 branches" />
        <MetricCard tone="success" label="Annual Revenue" value={`$${totalRevenue}M`} delta={{ value: "8%", up: true }} />
        <MetricCard tone="purple" label="Avg Retention" value="93%" delta={{ value: "1%", up: true }} />
        <MetricCard tone="warning" label="Parent Satisfaction" value="86%" delta={{ value: "2%", up: true }} />
      </div>

      <div className="mt-6 grid grid-cols-12 gap-6">
        <div className="col-span-12 xl:col-span-7">
          <SectionCard title="Revenue Trend" action={<Link href="/owner/finance" className="text-sm font-medium text-brand-500">Details</Link>}>
            <LineTrend categories={["Jan", "Feb", "Mar", "Apr", "May", "Jun"]} series={[{ name: "Revenue ($M)", data: REVENUE_TREND }]} colors={["#12b76a"]} height={280} />
          </SectionCard>
        </div>
        <div className="col-span-12 xl:col-span-5">
          <SectionCard title="Academic Outcomes by Branch">
            <BarCompare categories={BRANCHES.map((b) => b.name.replace(" Branch", "").replace(" Campus", ""))} series={[{ name: "Performance", data: BRANCHES.map((b) => b.performance) }]} colors={["#465fff"]} distributed height={280} />
          </SectionCard>
        </div>

        <div className="col-span-12">
          <SectionCard title="Branch Snapshot" action={<Link href="/owner/branches" className="text-sm font-medium text-brand-500">View all</Link>}>
            <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
              {BRANCHES.map((b) => (
                <div key={b.name} className="rounded-xl border border-gray-100 p-4 dark:border-gray-800">
                  <div className="flex items-center justify-between">
                    <p className="font-medium text-gray-800 dark:text-white/90">{b.name}</p>
                    <Pill tone={b.performance >= 78 ? "success" : b.performance >= 72 ? "brand" : "warning"}>{b.performance}%</Pill>
                  </div>
                  <p className="mt-1 text-xs text-gray-400">{b.students.toLocaleString()} students · ${b.revenue}M</p>
                  <div className="mt-3 space-y-2">
                    <Mini label="Retention" v={b.retention} />
                    <Mini label="Satisfaction" v={b.satisfaction} />
                  </div>
                </div>
              ))}
            </div>
          </SectionCard>
        </div>
      </div>
    </div>
  );
}

function Mini({ label, v }: { label: string; v: number }) {
  return (
    <div>
      <div className="mb-0.5 flex justify-between text-[11px] text-gray-400"><span>{label}</span><span>{v}%</span></div>
      <ProgressBar value={v} tone={v >= 90 ? "success" : "brand"} />
    </div>
  );
}
