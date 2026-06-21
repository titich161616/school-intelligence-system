import type { Metadata } from "next";
import { PageHeader, MetricCard, SectionCard, ProgressBar, Donut } from "@/components/school/ui";
import { LineTrend, BarCompare, MasteryHeatmap } from "@/components/school/charts";
import { HEATMAP_ROWS, MASTERY_TOPICS } from "@/lib/mock";

export const metadata: Metadata = { title: "Analytics & Readiness | School Intelligence System" };

export default function AnalyticsPage() {
  return (
    <div>
      <PageHeader title="Analytics & Predictive Readiness" subtitle="Student data and classroom signals turned into forward-looking insight." />

      <div className="mb-6 grid grid-cols-2 gap-4 xl:grid-cols-4">
        <MetricCard tone="brand" label="Predicted Readiness" value="73%" delta={{ value: "5%", up: true }} sub="Board exam projection" />
        <MetricCard tone="success" label="Mastery Index" value="74%" delta={{ value: "2%", up: true }} />
        <MetricCard tone="warning" label="Risk Flags" value="124" delta={{ value: "12", up: false }} />
        <MetricCard tone="purple" label="Progress Velocity" value="+4.1%" sub="Per assessment cycle" />
      </div>

      <div className="grid grid-cols-12 gap-6">
        <div className="col-span-12 xl:col-span-8">
          <SectionCard title="Readiness vs. Coverage — Trend">
            <LineTrend
              categories={["Jan", "Feb", "Mar", "Apr", "May", "Jun"]}
              series={[
                { name: "Readiness", data: [64, 66, 68, 70, 71, 73] },
                { name: "Coverage", data: [58, 62, 65, 68, 70, 71] },
                { name: "Mastery", data: [60, 63, 66, 70, 72, 74] },
              ]}
              height={280}
            />
          </SectionCard>

          <SectionCard title="Topic Mastery Heatmap — Grade 6" className="mt-6">
            <div className="mb-3 flex items-center justify-end gap-3 text-xs text-gray-400">
              <span className="flex items-center gap-1"><span className="size-3 rounded bg-error-400" /> &lt;50%</span>
              <span className="flex items-center gap-1"><span className="size-3 rounded bg-warning-400" /> 50–65%</span>
              <span className="flex items-center gap-1"><span className="size-3 rounded bg-success-500" /> 80%+</span>
            </div>
            <MasteryHeatmap rows={HEATMAP_ROWS} />
          </SectionCard>
        </div>

        <div className="col-span-12 space-y-6 xl:col-span-4">
          <SectionCard title="Board Readiness">
            <div className="flex flex-col items-center">
              <Donut value={73} label="Ready" tone="success" size={150} />
              <p className="mt-3 text-center text-xs text-gray-400">SLO mastery + exam-style accuracy + pacing</p>
            </div>
          </SectionCard>

          <SectionCard title="Weak Areas — School-wide">
            <div className="space-y-3">
              {[["Fractions", 48], ["Word Problems", 58], ["Reading Comp.", 62], ["Algebra Basics", 66]].map(([t, v]) => (
                <div key={t as string}>
                  <div className="mb-1 flex justify-between text-sm"><span className="text-gray-600 dark:text-gray-300">{t}</span><span className="text-gray-500">{v}%</span></div>
                  <ProgressBar value={v as number} tone={(v as number) < 55 ? "error" : "warning"} />
                </div>
              ))}
            </div>
          </SectionCard>

          <SectionCard title="Mastery by Topic">
            <BarCompare categories={MASTERY_TOPICS} series={[{ name: "Mastery", data: [48, 64, 84, 76, 70, 58] }]} colors={["#465fff"]} horizontal height={240} />
          </SectionCard>
        </div>
      </div>
    </div>
  );
}
