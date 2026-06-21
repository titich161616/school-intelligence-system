import type { Metadata } from "next";
import { PageHeader, MetricCard, SectionCard, ProgressBar, Pill } from "@/components/school/ui";
import { BarCompare, LineTrend } from "@/components/school/charts";
import { WELLBEING_BY_GRADE } from "@/lib/mock";

export const metadata: Metadata = { title: "Wellbeing Trends | School Intelligence System" };

export default function PrincipalWellbeingPage() {
  const totalRisk = WELLBEING_BY_GRADE.reduce((a, g) => a + g.atRisk, 0);

  return (
    <div>
      <PageHeader title="Wellbeing Trends" subtitle="Holistic student wellness across the school — confidence, motivation and engagement." badge={<Pill tone="purple">School-wide</Pill>} />

      <div className="grid grid-cols-2 gap-4 xl:grid-cols-4">
        <MetricCard tone="brand" label="Avg Confidence" value="78%" delta={{ value: "2%", up: true }} />
        <MetricCard tone="warning" label="Avg Motivation" value="74%" delta={{ value: "3%", up: false }} />
        <MetricCard tone="success" label="Avg Engagement" value="81%" delta={{ value: "1%", up: true }} />
        <MetricCard tone="error" label="At-Risk Students" value={totalRisk} sub="Wellbeing flags" />
      </div>

      <div className="mt-6 grid grid-cols-12 gap-6">
        <div className="col-span-12 xl:col-span-7">
          <SectionCard title="Wellbeing by Grade">
            <BarCompare
              categories={WELLBEING_BY_GRADE.map((g) => g.grade)}
              series={[
                { name: "Confidence", data: WELLBEING_BY_GRADE.map((g) => g.confidence) },
                { name: "Motivation", data: WELLBEING_BY_GRADE.map((g) => g.motivation) },
                { name: "Engagement", data: WELLBEING_BY_GRADE.map((g) => g.engagement) },
              ]}
              colors={["#465fff", "#f79009", "#12b76a"]}
              height={300}
            />
          </SectionCard>
        </div>

        <div className="col-span-12 xl:col-span-5">
          <SectionCard title="School Wellbeing Trend">
            <LineTrend categories={["Jan", "Feb", "Mar", "Apr", "May", "Jun"]} series={[{ name: "Wellbeing index", data: [74, 75, 76, 77, 77, 78] }]} colors={["#9b8afb"]} height={300} />
          </SectionCard>
        </div>

        <div className="col-span-12">
          <SectionCard title="At-Risk by Grade — AI Early Warning">
            <div className="space-y-3">
              {WELLBEING_BY_GRADE.map((g) => (
                <div key={g.grade} className="flex items-center gap-4 rounded-xl border border-gray-100 p-3 dark:border-gray-800">
                  <span className="w-24 shrink-0 text-sm font-medium text-gray-800 dark:text-white/90">{g.grade}</span>
                  <ProgressBar value={(g.atRisk / 25) * 100} tone={g.atRisk > 14 ? "error" : g.atRisk > 9 ? "warning" : "success"} />
                  <span className="w-28 text-right text-xs text-gray-500 dark:text-gray-400">{g.atRisk} students at risk</span>
                  <Pill tone={g.atRisk > 14 ? "error" : g.atRisk > 9 ? "warning" : "success"}>{g.atRisk > 14 ? "Priority" : g.atRisk > 9 ? "Monitor" : "Healthy"}</Pill>
                </div>
              ))}
            </div>
          </SectionCard>
        </div>
      </div>
    </div>
  );
}
