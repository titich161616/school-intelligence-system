import type { Metadata } from "next";
import { PageHeader, MetricCard, SectionCard, ProgressBar, Pill } from "@/components/school/ui";
import { LineTrend, RadarMastery } from "@/components/school/charts";
import { TEACHER_PERF_METRICS as M } from "@/lib/mock";

export const metadata: Metadata = { title: "My Performance | School Intelligence System" };

const dims = [
  { label: "Student Growth", value: M.growth, note: "Improvement across your classes" },
  { label: "Curriculum Completion", value: M.curriculum, note: "Syllabus coverage & pacing" },
  { label: "Assessment Quality", value: M.assessmentQuality, note: "Design of tests & assignments" },
  { label: "Engagement Levels", value: M.engagement, note: "Participation & interaction" },
  { label: "Parent Feedback", value: M.parentFeedback, note: "Satisfaction & communication" },
];

export default function PerformancePage() {
  return (
    <div>
      <PageHeader title="My Performance" subtitle="Your growth as an educator — designed for coaching, not surveillance." badge={<Pill tone="success">Coaching</Pill>} />

      <div className="grid grid-cols-2 gap-4 xl:grid-cols-4">
        <MetricCard tone="brand" label="Teaching Quality" value={`${M.quality}%`} delta={{ value: "4%", up: true }} sub="Composite index" />
        <MetricCard tone="success" label="Student Growth" value={`${M.growth}%`} delta={{ value: "3%", up: true }} />
        <MetricCard tone="warning" label="Curriculum Pace" value={`${M.curriculum}%`} />
        <MetricCard tone="purple" label="Parent Feedback" value={`${M.parentFeedback}%`} />
      </div>

      <div className="mt-6 grid grid-cols-12 gap-6">
        <div className="col-span-12 xl:col-span-5">
          <SectionCard title="Performance Profile">
            <RadarMastery
              categories={["Growth", "Curriculum", "Assess.", "Engage.", "Parent"]}
              series={[{ name: "You", data: [M.growth, M.curriculum, M.assessmentQuality, M.engagement, M.parentFeedback] }, { name: "School avg", data: [76, 80, 74, 78, 82] }]}
              height={300}
            />
          </SectionCard>
        </div>

        <div className="col-span-12 xl:col-span-7">
          <SectionCard title="Dimensions">
            <div className="space-y-4">
              {dims.map((d) => (
                <div key={d.label}>
                  <div className="mb-1 flex items-center justify-between">
                    <span className="text-sm font-medium text-gray-800 dark:text-white/90">{d.label}</span>
                    <span className="text-sm text-gray-500">{d.value}%</span>
                  </div>
                  <ProgressBar value={d.value} tone={d.value >= 85 ? "success" : d.value >= 70 ? "brand" : "warning"} />
                  <p className="mt-1 text-xs text-gray-400">{d.note}</p>
                </div>
              ))}
            </div>
          </SectionCard>
        </div>

        <div className="col-span-12 xl:col-span-8">
          <SectionCard title="Quality Trend">
            <LineTrend categories={["Jan", "Feb", "Mar", "Apr", "May", "Jun"]} series={[{ name: "Teaching quality", data: M.trend }]} height={240} />
          </SectionCard>
        </div>
        <div className="col-span-12 xl:col-span-4">
          <div className="h-full rounded-2xl border border-brand-100 bg-brand-25 p-5 dark:border-brand-500/20 dark:bg-brand-500/10">
            <h3 className="text-base font-semibold text-gray-800 dark:text-white/90">Coaching tip</h3>
            <p className="mt-2 text-sm text-gray-600 dark:text-gray-300">Your assessment quality (79%) is your biggest growth area. Try the AI rubric generator to tighten marking schemes — small gains here lift student outcomes the most.</p>
          </div>
        </div>
      </div>
    </div>
  );
}
