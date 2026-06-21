import type { Metadata } from "next";
import { PageHeader, SectionCard, ProgressBar, Pill, Tone } from "@/components/school/ui";
import { BarCompare } from "@/components/school/charts";

export const metadata: Metadata = { title: "Comparisons | School Intelligence System" };

const classes = [
  { name: "Grade 6-A", avg: 78, attendance: 94, wellbeing: 82 },
  { name: "Grade 6-B", avg: 74, attendance: 92, wellbeing: 80 },
  { name: "Grade 7-A", avg: 76, attendance: 90, wellbeing: 79 },
  { name: "Grade 8-C", avg: 66, attendance: 88, wellbeing: 71 },
  { name: "Grade 9-A", avg: 81, attendance: 95, wellbeing: 83 },
];
const subjects = ["Mathematics", "Science", "English", "Social", "Arts"];

const tone = (v: number): Tone => (v >= 78 ? "success" : v >= 70 ? "brand" : "warning");

export default function ComparisonsPage() {
  return (
    <div>
      <PageHeader title="Class & Subject Comparisons" subtitle="Benchmark performance across classrooms and subject areas." />

      <div className="grid grid-cols-12 gap-6">
        <div className="col-span-12 xl:col-span-7">
          <SectionCard title="Subject Performance">
            <BarCompare categories={subjects} series={[{ name: "Avg score", data: [74, 78, 69, 81, 72] }, { name: "Last term", data: [70, 75, 68, 78, 71] }]} height={290} />
          </SectionCard>
        </div>
        <div className="col-span-12 xl:col-span-5">
          <SectionCard title="Class Benchmark">
            <div className="overflow-hidden rounded-xl border border-gray-100 dark:border-gray-800">
              <table className="min-w-full text-sm">
                <thead className="bg-gray-50 text-xs text-gray-500 dark:bg-white/[0.03] dark:text-gray-400">
                  <tr><th className="px-4 py-3 text-left font-medium">Class</th><th className="px-3 py-3 text-center font-medium">Avg</th><th className="px-3 py-3 text-center font-medium">Wellbeing</th><th className="px-3 py-3"></th></tr>
                </thead>
                <tbody className="divide-y divide-gray-100 dark:divide-gray-800">
                  {classes.map((c) => (
                    <tr key={c.name}>
                      <td className="px-4 py-3 font-medium text-gray-800 dark:text-white/90">{c.name}</td>
                      <td className="px-3 py-3 text-center text-gray-600 dark:text-gray-300">{c.avg}%</td>
                      <td className="px-3 py-3 text-center text-gray-600 dark:text-gray-300">{c.wellbeing}%</td>
                      <td className="px-3 py-3 text-center"><Pill tone={tone(c.avg)}>{c.avg >= 78 ? "Strong" : c.avg >= 70 ? "On track" : "Support"}</Pill></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </SectionCard>
        </div>
        <div className="col-span-12">
          <SectionCard title="Attendance vs. Performance">
            <div className="space-y-3">
              {classes.map((c) => (
                <div key={c.name} className="flex items-center gap-4 rounded-xl border border-gray-100 p-3 dark:border-gray-800">
                  <span className="w-28 shrink-0 text-sm font-medium text-gray-800 dark:text-white/90">{c.name}</span>
                  <div className="flex-1">
                    <div className="mb-1 flex justify-between text-xs text-gray-400"><span>Performance {c.avg}%</span><span>Attendance {c.attendance}%</span></div>
                    <ProgressBar value={c.avg} tone={tone(c.avg)} />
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
