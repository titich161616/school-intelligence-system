import type { Metadata } from "next";
import Link from "next/link";
import { PageHeader, MetricCard, SectionCard, ProgressBar, Avatar, Pill, Tone } from "@/components/school/ui";
import { BarCompare } from "@/components/school/charts";
import { teacherSlug } from "@/lib/mock";

export const metadata: Metadata = { title: "Teaching Quality | School Intelligence System" };

type Teacher = { name: string; subject: string; coverage: number; turnaround: string; quizzes: number; outcome: number; quality: number };
const TEACHERS: Teacher[] = [
  { name: "Ms. Ayesha", subject: "Mathematics", coverage: 88, turnaround: "1.2 days", quizzes: 12, outcome: 76, quality: 84 },
  { name: "Mr. Idris", subject: "Science", coverage: 74, turnaround: "2.1 days", quizzes: 9, outcome: 72, quality: 75 },
  { name: "Ms. Lena", subject: "English", coverage: 61, turnaround: "3.4 days", quizzes: 6, outcome: 68, quality: 64 },
  { name: "Mr. Omar", subject: "Social Studies", coverage: 92, turnaround: "0.9 days", quizzes: 14, outcome: 81, quality: 89 },
  { name: "Ms. Priya", subject: "Mathematics", coverage: 79, turnaround: "1.8 days", quizzes: 10, outcome: 74, quality: 78 },
];

const tone = (v: number): Tone => (v >= 80 ? "success" : v >= 65 ? "warning" : "error");

export default function TeachingQualityPage() {
  return (
    <div>
      <PageHeader title="Teaching Quality Analytics" subtitle="Coverage adherence, grading turnaround and student outcomes by teacher." />

      <div className="mb-6 grid grid-cols-2 gap-4 xl:grid-cols-4">
        <MetricCard tone="brand" label="Avg Teaching Quality" value="78%" delta={{ value: "3%", up: true }} />
        <MetricCard tone="success" label="Avg Coverage Adherence" value="79%" />
        <MetricCard tone="warning" label="Avg Grading Turnaround" value="1.9d" />
        <MetricCard tone="purple" label="Teachers Needing Support" value="1" sub="Below 65% quality" />
      </div>

      <div className="grid grid-cols-12 gap-6">
        <div className="col-span-12 xl:col-span-8">
          <SectionCard title="Teacher Performance">
            <div className="overflow-x-auto rounded-xl border border-gray-100 dark:border-gray-800">
              <table className="min-w-full text-sm">
                <thead className="bg-gray-50 text-xs text-gray-500 dark:bg-white/[0.03] dark:text-gray-400">
                  <tr>
                    <th className="px-4 py-3 text-left font-medium">Teacher</th>
                    <th className="px-4 py-3 text-left font-medium">Coverage</th>
                    <th className="px-4 py-3 text-center font-medium">Turnaround</th>
                    <th className="px-4 py-3 text-center font-medium">Quizzes</th>
                    <th className="px-4 py-3 text-center font-medium">Outcomes</th>
                    <th className="px-4 py-3 text-left font-medium">Quality</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100 dark:divide-gray-800">
                  {TEACHERS.map((t) => (
                    <tr key={t.name} className="hover:bg-gray-50 dark:hover:bg-white/[0.02]">
                      <td className="px-4 py-3.5">
                        <Link href={`/admin/teachers/${teacherSlug(t.name)}`} className="flex items-center gap-2.5 hover:text-brand-500">
                          <Avatar name={t.name} size={32} />
                          <div>
                            <p className="font-medium text-gray-800 hover:text-brand-500 dark:text-white/90">{t.name}</p>
                            <p className="text-xs text-gray-400">{t.subject}</p>
                          </div>
                        </Link>
                      </td>
                      <td className="px-4 py-3.5">
                        <div className="flex items-center gap-2"><ProgressBar className="w-20" value={t.coverage} tone={tone(t.coverage)} /><span className="text-xs text-gray-500">{t.coverage}%</span></div>
                      </td>
                      <td className="px-4 py-3.5 text-center text-gray-600 dark:text-gray-300">{t.turnaround}</td>
                      <td className="px-4 py-3.5 text-center text-gray-600 dark:text-gray-300">{t.quizzes}</td>
                      <td className="px-4 py-3.5 text-center text-gray-600 dark:text-gray-300">{t.outcome}%</td>
                      <td className="px-4 py-3.5"><Pill tone={tone(t.quality)}>{t.quality}%</Pill></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </SectionCard>
        </div>

        <div className="col-span-12 space-y-6 xl:col-span-4">
          <SectionCard title="Quality by Subject">
            <BarCompare
              categories={["Math", "Science", "English", "Social", "Arts"]}
              series={[{ name: "Quality", data: [81, 75, 64, 89, 72] }]}
              colors={["#465fff"]}
              distributed
              height={240}
            />
          </SectionCard>
          <div className="rounded-2xl border border-warning-200 bg-warning-50 p-5 dark:border-warning-500/20 dark:bg-warning-500/10">
            <p className="text-sm font-medium text-gray-800 dark:text-white/90">⚠ Support flag</p>
            <p className="mt-1 text-sm text-gray-600 dark:text-gray-300">Ms. Lena (English) is behind on coverage (61%) with slower grading turnaround. Recommend coaching and a revised pacing plan.</p>
          </div>
        </div>

        {/* Deep-dive: component scores */}
        <div className="col-span-12 xl:col-span-5">
          <SectionCard title="Quality Components (school avg)">
            <div className="space-y-4">
              {[["Coverage adherence", 79], ["Grading turnaround", 84], ["Assessment quality", 74], ["Engagement", 81], ["Parent feedback", 88]].map(([l, v]) => (
                <div key={l as string}>
                  <div className="mb-1 flex justify-between text-sm"><span className="text-gray-600 dark:text-gray-300">{l}</span><span className="text-gray-500">{v}%</span></div>
                  <ProgressBar value={v as number} tone={(v as number) >= 80 ? "success" : (v as number) >= 70 ? "brand" : "warning"} />
                </div>
              ))}
            </div>
          </SectionCard>
        </div>

        {/* Coverage × Outcomes matrix */}
        <div className="col-span-12 xl:col-span-7">
          <SectionCard title="Coverage × Outcomes Matrix">
            <p className="mb-3 text-xs text-gray-400">Where coverage is high but outcomes lag, teaching quality needs attention.</p>
            <div className="space-y-2">
              {[
                { subject: "Mathematics", coverage: 88, outcome: 76 },
                { subject: "Science", coverage: 74, outcome: 72 },
                { subject: "English", coverage: 61, outcome: 68 },
                { subject: "Social Studies", coverage: 92, outcome: 81 },
              ].map((r) => {
                const gap = r.coverage - r.outcome;
                return (
                  <div key={r.subject} className="flex items-center gap-4 rounded-xl border border-gray-100 p-3 dark:border-gray-800">
                    <span className="w-32 shrink-0 text-sm font-medium text-gray-800 dark:text-white/90">{r.subject}</span>
                    <span className="flex-1 text-xs text-gray-400">Coverage {r.coverage}% · Outcomes {r.outcome}%</span>
                    <Pill tone={gap > 12 ? "error" : gap > 6 ? "warning" : "success"}>{gap > 12 ? "Outcome gap" : gap > 6 ? "Watch" : "Aligned"}</Pill>
                  </div>
                );
              })}
            </div>
          </SectionCard>
        </div>

        {/* Coordinator recommended actions */}
        <div className="col-span-12">
          <SectionCard title="Coordinator — Recommended Actions">
            <div className="grid gap-3 sm:grid-cols-2">
              {[
                ["🎓", "Coach Ms. Lena on pacing; co-plan the next English unit."],
                ["📝", "Run an assessment-design workshop (school assessment quality 74%)."],
                ["👀", "Schedule peer observations for Math & Science this fortnight."],
                ["📈", "Share Mr. Omar's engagement practices in the next staff meeting."],
              ].map(([i, t]) => (
                <div key={t} className="flex items-start gap-3 rounded-xl border border-gray-100 p-3 dark:border-gray-800">
                  <span>{i}</span><span className="text-sm text-gray-700 dark:text-gray-300">{t}</span>
                </div>
              ))}
            </div>
          </SectionCard>
        </div>
      </div>
    </div>
  );
}
