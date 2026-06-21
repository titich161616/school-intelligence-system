import type { Metadata } from "next";
import { PageHeader, MetricCard, SectionCard, ProgressBar, Pill } from "@/components/school/ui";
import { BarCompare } from "@/components/school/charts";
import { CAREER_MATCHES } from "@/lib/mock";

export const metadata: Metadata = { title: "Career Intelligence | School Intelligence System" };

const streams = [
  { stream: "STEM / Engineering", students: 142, readiness: 79 },
  { stream: "Medicine & Life Sci.", students: 98, readiness: 74 },
  { stream: "Business & Economics", students: 76, readiness: 71 },
  { stream: "Arts & Humanities", students: 54, readiness: 77 },
  { stream: "Design & Architecture", students: 38, readiness: 68 },
];

export default function AdminCareerPage() {
  return (
    <div>
      <PageHeader title="Career Intelligence" subtitle="Cohort-level career readiness, strengths and scholarship opportunities." badge={<Pill tone="purple">Counselor view</Pill>} />

      <div className="mb-6 grid grid-cols-2 gap-4 xl:grid-cols-4">
        <MetricCard tone="brand" label="University Ready" value="74%" delta={{ value: "4%", up: true }} sub="Grades 9–12" />
        <MetricCard tone="success" label="Scholarship Matches" value="186" sub="Across cohort" />
        <MetricCard tone="warning" label="Need Guidance" value="62" sub="Low readiness" />
        <MetricCard tone="purple" label="Career Profiles" value="408" sub="Generated" />
      </div>

      <div className="grid grid-cols-12 gap-6">
        <div className="col-span-12 xl:col-span-7">
          <SectionCard title="Readiness by Stream">
            <BarCompare categories={streams.map((s) => s.stream)} series={[{ name: "Readiness", data: streams.map((s) => s.readiness) }]} colors={["#465fff"]} horizontal height={280} />
          </SectionCard>
        </div>
        <div className="col-span-12 xl:col-span-5">
          <SectionCard title="Stream Distribution">
            <div className="space-y-3">
              {streams.map((s) => (
                <div key={s.stream} className="flex items-center gap-3">
                  <span className="w-40 shrink-0 truncate text-sm text-gray-700 dark:text-gray-300">{s.stream}</span>
                  <ProgressBar value={(s.students / 142) * 100} tone="purple" />
                  <span className="w-10 text-right text-xs text-gray-500">{s.students}</span>
                </div>
              ))}
            </div>
          </SectionCard>
        </div>
        <div className="col-span-12">
          <SectionCard title="Top AI Career Matches — Cohort">
            <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
              {CAREER_MATCHES.map((c) => (
                <div key={c.career} className="rounded-xl border border-gray-100 p-4 dark:border-gray-800">
                  <p className="text-sm font-medium text-gray-800 dark:text-white/90">{c.career}</p>
                  <p className="mt-1 text-2xl font-bold text-brand-500">{c.fit}%</p>
                  <p className="mt-1 text-xs text-gray-400">avg fit across cohort</p>
                </div>
              ))}
            </div>
          </SectionCard>
        </div>
      </div>
    </div>
  );
}
