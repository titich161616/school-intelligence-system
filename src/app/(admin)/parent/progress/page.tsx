import type { Metadata } from "next";
import { PageHeader, MetricCard, SectionCard, ProgressBar, Pill, Tone } from "@/components/school/ui";
import { LineTrend } from "@/components/school/charts";

export const metadata: Metadata = { title: "Progress | School Intelligence System" };

const subjects = [
  { name: "Mathematics", mastery: 74, trend: "up", note: "Improving steadily" },
  { name: "Science", mastery: 86, trend: "up", note: "Strong performance" },
  { name: "English", mastery: 69, trend: "flat", note: "Reading comprehension needs work" },
  { name: "Social Studies", mastery: 81, trend: "up", note: "Above class average" },
];

const tone = (v: number): Tone => (v >= 80 ? "success" : v >= 60 ? "warning" : "error");

export default function ParentProgressPage() {
  return (
    <div>
      <PageHeader title="Ayesha's Progress" subtitle="Subject-by-subject mastery and how it's changing over time." />

      <div className="mb-6 grid grid-cols-2 gap-4 xl:grid-cols-4">
        <MetricCard tone="brand" label="Overall Mastery" value="78%" delta={{ value: "4%", up: true }} />
        <MetricCard tone="success" label="Best Subject" value="Science" sub="86% mastery" />
        <MetricCard tone="warning" label="Focus Subject" value="English" sub="69% mastery" />
        <MetricCard tone="purple" label="Predicted Readiness" value="70%" sub="Year-end projection" />
      </div>

      <div className="grid grid-cols-12 gap-6">
        <div className="col-span-12 xl:col-span-7">
          <SectionCard title="Mastery Trend">
            <LineTrend
              categories={["Jan", "Feb", "Mar", "Apr", "May", "Jun"]}
              series={[{ name: "Ayesha", data: [60, 64, 67, 70, 74, 78] }, { name: "Class avg", data: [66, 67, 69, 70, 72, 73] }]}
              height={280}
            />
          </SectionCard>
        </div>
        <div className="col-span-12 xl:col-span-5">
          <SectionCard title="By Subject">
            <div className="space-y-4">
              {subjects.map((s) => (
                <div key={s.name}>
                  <div className="mb-1 flex items-center justify-between">
                    <span className="text-sm font-medium text-gray-800 dark:text-white/90">{s.name}</span>
                    <span className="flex items-center gap-2">
                      <span className="text-sm text-gray-500">{s.mastery}%</span>
                      <Pill tone={s.trend === "up" ? "success" : "light"}>{s.trend === "up" ? "▲ rising" : "→ steady"}</Pill>
                    </span>
                  </div>
                  <ProgressBar value={s.mastery} tone={tone(s.mastery)} />
                  <p className="mt-1 text-xs text-gray-400">{s.note}</p>
                </div>
              ))}
            </div>
          </SectionCard>
        </div>
      </div>
    </div>
  );
}
