import type { Metadata } from "next";
import Link from "next/link";
import { PageHeader, MetricCard, SectionCard, Pill } from "@/components/school/ui";
import ParentSummary from "@/components/school/ParentSummary";
import ParentWeeklyPlan from "@/components/school/ParentWeeklyPlan";
import { LineTrend, MasteryHeatmap, RadarMastery, BarCompare } from "@/components/school/charts";
import { HEATMAP_ROWS, SYLLABUS, MASTERY_TOPICS } from "@/lib/mock";

export const metadata: Metadata = { title: "Parent Dashboard | School Intelligence System" };

const alerts = [
  { icon: "⚠", text: "Ayesha is finding Fractions difficult — below 50% in recent quizzes.", tone: "error" as const },
  { icon: "📈", text: "Overall mastery improved 4% this month. Great progress!", tone: "success" as const },
  { icon: "📘", text: "New home-support activities suggested for Decimals.", tone: "brand" as const },
];

export default function ParentDashboard() {
  return (
    <div>
      <PageHeader
        title="Ayesha's Learning Overview"
        subtitle="Grade 6 · Section B · A clear, friendly view of your child's progress."
        badge={<Pill tone="success">Improving</Pill>}
        actions={<ParentSummary />}
      />

      <div className="grid grid-cols-2 gap-4 xl:grid-cols-4">
        <MetricCard tone="brand" label="Learning Mastery" value="78%" delta={{ value: "4%", up: true }} />
        <MetricCard tone="success" label="Attendance" value="94%" />
        <MetricCard tone="warning" label="Homework Done" value="88%" />
        <MetricCard tone="purple" label="Quiz Average" value="83%" delta={{ value: "6%", up: true }} />
      </div>

      <div className="mt-6 grid grid-cols-12 gap-6">
        <div className="col-span-12 xl:col-span-8">
          <div className="grid gap-6 md:grid-cols-2">
            <SectionCard title="Learning Profile">
              <RadarMastery categories={MASTERY_TOPICS} series={[{ name: "Ayesha", data: [58, 68, 85, 78, 70, 55] }, { name: "Class avg", data: [70, 68, 80, 75, 72, 60] }]} height={250} />
            </SectionCard>
            <SectionCard title="Subject Mastery">
              <BarCompare categories={["Math", "Science", "English", "Social"]} series={[{ name: "Mastery", data: [74, 86, 69, 81] }]} colors={["#465fff"]} horizontal height={250} />
            </SectionCard>
          </div>

          <SectionCard title="Performance Trend" className="mt-6" action={<span className="text-xs text-gray-400">Last 6 assessments</span>}>
            <LineTrend categories={["Mar", "Apr", "Apr", "May", "May", "Jun"]} series={[{ name: "Ayesha", data: [62, 65, 68, 70, 74, 78] }, { name: "Class avg", data: [68, 69, 70, 71, 72, 73] }]} height={260} />
          </SectionCard>

          <SectionCard title="Topic Mastery" className="mt-6">
            <div className="mb-3 flex items-center justify-end gap-3 text-xs text-gray-400">
              <span className="flex items-center gap-1"><span className="size-3 rounded bg-error-400" /> Needs help</span>
              <span className="flex items-center gap-1"><span className="size-3 rounded bg-warning-400" /> Developing</span>
              <span className="flex items-center gap-1"><span className="size-3 rounded bg-success-500" /> Strong</span>
            </div>
            <MasteryHeatmap rows={HEATMAP_ROWS} />
          </SectionCard>
        </div>

        <div className="col-span-12 space-y-6 xl:col-span-4">
          <ParentWeeklyPlan />

          <SectionCard title="Alerts & Recommendations">
            <div className="space-y-2">
              {alerts.map((a) => (
                <div key={a.text} className={`flex gap-3 rounded-xl p-3 ${
                  a.tone === "error" ? "bg-error-50 dark:bg-error-500/10" : a.tone === "success" ? "bg-success-50 dark:bg-success-500/10" : "bg-brand-25 dark:bg-brand-500/10"
                }`}>
                  <span>{a.icon}</span>
                  <span className="text-sm text-gray-700 dark:text-gray-300">{a.text}</span>
                </div>
              ))}
              <Link href="/parent/weak-topics" className="mt-2 block rounded-lg bg-brand-500 px-4 py-2.5 text-center text-sm font-medium text-white hover:bg-brand-600">View Home Support →</Link>
            </div>
          </SectionCard>

          <SectionCard title="Syllabus Coverage">
            <div className="space-y-3">
              {SYLLABUS.map((s) => (
                <div key={s.topic} className="flex items-center gap-3">
                  <span className={`flex size-6 shrink-0 items-center justify-center rounded-full text-[11px] font-bold ${
                    s.status === "done" ? "bg-success-500 text-white" : s.status === "progress" ? "bg-brand-500 text-white" : "border border-gray-300 text-gray-400 dark:border-gray-700"
                  }`}>{s.status === "done" ? "✓" : ""}</span>
                  <span className="flex-1 text-sm text-gray-700 dark:text-gray-300">{s.topic}</span>
                  <span className="text-xs text-gray-400">{s.status === "todo" ? "Upcoming" : s.status === "progress" ? "In progress" : "Done"}</span>
                </div>
              ))}
            </div>
          </SectionCard>
        </div>
      </div>
    </div>
  );
}
