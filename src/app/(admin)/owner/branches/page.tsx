import type { Metadata } from "next";
import { PageHeader, SectionCard, ProgressBar, Pill, Tone } from "@/components/school/ui";
import { BarCompare } from "@/components/school/charts";
import { BRANCHES } from "@/lib/mock";

export const metadata: Metadata = { title: "Branches | School Intelligence System" };

const tone = (v: number): Tone => (v >= 90 ? "success" : v >= 80 ? "brand" : "warning");

export default function BranchesPage() {
  return (
    <div>
      <PageHeader title="Branch Comparison" subtitle="Benchmark every branch on performance, retention, satisfaction and revenue." />

      <div className="grid grid-cols-12 gap-6">
        <div className="col-span-12 xl:col-span-7">
          <SectionCard title="Performance vs. Retention">
            <BarCompare
              categories={BRANCHES.map((b) => b.name.replace(" Branch", "").replace(" Campus", ""))}
              series={[{ name: "Performance", data: BRANCHES.map((b) => b.performance) }, { name: "Retention", data: BRANCHES.map((b) => b.retention) }]}
              height={290}
            />
          </SectionCard>
        </div>
        <div className="col-span-12 xl:col-span-5">
          <SectionCard title="Revenue Share">
            <div className="space-y-3">
              {BRANCHES.map((b) => (
                <div key={b.name} className="flex items-center gap-3">
                  <span className="w-32 shrink-0 truncate text-sm text-gray-700 dark:text-gray-300">{b.name}</span>
                  <ProgressBar value={(b.revenue / 1.82) * 100} tone="success" />
                  <span className="w-12 text-right text-xs text-gray-500">${b.revenue}M</span>
                </div>
              ))}
            </div>
          </SectionCard>
        </div>
        <div className="col-span-12">
          <SectionCard title="All Branches">
            <div className="overflow-x-auto rounded-xl border border-gray-100 dark:border-gray-800">
              <table className="min-w-full text-sm">
                <thead className="bg-gray-50 text-xs text-gray-500 dark:bg-white/[0.03] dark:text-gray-400">
                  <tr>
                    <th className="px-4 py-3 text-left font-medium">Branch</th>
                    <th className="px-3 py-3 text-center font-medium">Students</th>
                    <th className="px-3 py-3 text-center font-medium">Performance</th>
                    <th className="px-3 py-3 text-center font-medium">Retention</th>
                    <th className="px-3 py-3 text-center font-medium">Satisfaction</th>
                    <th className="px-3 py-3 text-center font-medium">Revenue</th>
                    <th className="px-3 py-3 text-left font-medium">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100 dark:divide-gray-800">
                  {BRANCHES.map((b) => (
                    <tr key={b.name} className="hover:bg-gray-50 dark:hover:bg-white/[0.02]">
                      <td className="px-4 py-3.5 font-medium text-gray-800 dark:text-white/90">{b.name}</td>
                      <td className="px-3 py-3.5 text-center text-gray-600 dark:text-gray-300">{b.students.toLocaleString()}</td>
                      <td className="px-3 py-3.5 text-center text-gray-600 dark:text-gray-300">{b.performance}%</td>
                      <td className="px-3 py-3.5 text-center text-gray-600 dark:text-gray-300">{b.retention}%</td>
                      <td className="px-3 py-3.5 text-center text-gray-600 dark:text-gray-300">{b.satisfaction}%</td>
                      <td className="px-3 py-3.5 text-center text-gray-600 dark:text-gray-300">${b.revenue}M</td>
                      <td className="px-3 py-3.5"><Pill tone={tone(b.performance)}>{b.performance >= 78 ? "Strong" : b.performance >= 72 ? "Stable" : "Focus"}</Pill></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </SectionCard>
        </div>
      </div>
    </div>
  );
}
