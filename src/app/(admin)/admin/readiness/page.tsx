import type { Metadata } from "next";
import { PageHeader, MetricCard, SectionCard, ProgressBar, Donut, Pill } from "@/components/school/ui";
import { LineTrend, DonutChart } from "@/components/school/charts";
import { GRADE_DISTRIBUTION, MOCK_EXAMS, WEAK_SLO_CLUSTERS } from "@/lib/mock";

export const metadata: Metadata = { title: "Board Readiness Engine | School Intelligence System" };

const recs = [
  { icon: "🎯", text: "Run a focused Fractions & Ratios bootcamp for 38 students before Mock 4." },
  { icon: "📘", text: "Assign algebraic-manipulation micro-lessons to the 29 flagged students." },
  { icon: "📝", text: "Add 2 inference-style passages per week to lift reading scores." },
  { icon: "👥", text: "Pair borderline C/D students with peer mentors for weekly practice." },
];

export default function ReadinessPage() {
  return (
    <div>
      <PageHeader title="Board Readiness Engine" subtitle="Predicts board-exam readiness from SLO mastery, mock exams, coverage and pacing." badge={<Pill tone="purple">Predictive</Pill>} />

      <div className="mb-6 grid grid-cols-2 gap-4 xl:grid-cols-4">
        <MetricCard tone="brand" label="Predicted Readiness" value="81%" delta={{ value: "4%", up: true }} sub="Board-exam projection" />
        <MetricCard tone="success" label="On Track for A*–B" value="62%" sub="Of cohort" />
        <MetricCard tone="warning" label="Borderline (C/D)" value="22%" sub="Need a push" />
        <MetricCard tone="error" label="At Risk (E/U)" value="5%" sub="Priority support" />
      </div>

      <div className="grid grid-cols-12 gap-6">
        <div className="col-span-12 xl:col-span-5">
          <SectionCard title="Predicted Grade Distribution">
            <DonutChart labels={GRADE_DISTRIBUTION.map((g) => g.band)} series={GRADE_DISTRIBUTION.map((g) => g.pct)} total="100%" height={240} />
          </SectionCard>
        </div>
        <div className="col-span-12 xl:col-span-7">
          <SectionCard title="Mock Exam Trend">
            <LineTrend categories={MOCK_EXAMS.map((m) => m.name)} series={[{ name: "Average", data: MOCK_EXAMS.map((m) => m.avg) }, { name: "Readiness", data: MOCK_EXAMS.map((m) => m.readiness) }]} height={240} />
            <div className="mt-3 grid grid-cols-3 gap-3">
              {MOCK_EXAMS.map((m) => (
                <div key={m.name} className="rounded-xl border border-gray-100 p-3 text-center dark:border-gray-800">
                  <p className="text-xs text-gray-400">{m.name} · {m.date}</p>
                  <p className="mt-1 text-lg font-bold text-gray-800 dark:text-white/90">{m.avg}%</p>
                </div>
              ))}
            </div>
          </SectionCard>
        </div>

        <div className="col-span-12 xl:col-span-7">
          <SectionCard title="Weak SLO Clusters">
            <div className="space-y-3">
              {WEAK_SLO_CLUSTERS.map((c) => (
                <div key={c.cluster} className="flex items-center gap-4 rounded-xl border border-gray-100 p-3 dark:border-gray-800">
                  <div className="w-44 shrink-0">
                    <p className="text-sm font-medium text-gray-800 dark:text-white/90">{c.cluster}</p>
                    <p className="text-xs text-gray-400">{c.slos} SLOs · {c.students} students</p>
                  </div>
                  <ProgressBar value={c.avg} tone={c.avg < 55 ? "error" : "warning"} />
                  <span className="w-12 text-right text-sm font-medium text-gray-700 dark:text-gray-300">{c.avg}%</span>
                </div>
              ))}
            </div>
          </SectionCard>
        </div>
        <div className="col-span-12 xl:col-span-5">
          <SectionCard title="Readiness Score">
            <div className="flex flex-col items-center">
              <Donut value={81} label="Ready" tone="success" size={150} />
              <p className="mt-3 text-center text-xs text-gray-400">SLO mastery + mock accuracy + pacing</p>
            </div>
          </SectionCard>
        </div>

        <div className="col-span-12">
          <SectionCard title="AI Recommendations">
            <div className="grid gap-3 sm:grid-cols-2">
              {recs.map((r) => (
                <div key={r.text} className="flex items-start gap-3 rounded-xl border border-gray-100 p-3 dark:border-gray-800">
                  <span>{r.icon}</span>
                  <span className="text-sm text-gray-700 dark:text-gray-300">{r.text}</span>
                </div>
              ))}
            </div>
          </SectionCard>
        </div>
      </div>
    </div>
  );
}
