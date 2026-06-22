import type { Metadata } from "next";
import Link from "next/link";
import { PageHeader, MetricCard, SectionCard, ProgressBar, Avatar, Pill, Tone } from "@/components/school/ui";
import { teacherSlug } from "@/lib/mock";

export const metadata: Metadata = { title: "Teacher Performance | School Intelligence System" };

const teachers = [
  { name: "Ms. Ayesha", subject: "Mathematics", growth: 82, quality: 84 },
  { name: "Mr. Idris", subject: "Science", growth: 74, quality: 75 },
  { name: "Ms. Lena", subject: "English", growth: 63, quality: 64 },
  { name: "Mr. Omar", subject: "Social Studies", growth: 86, quality: 89 },
  { name: "Ms. Priya", subject: "Mathematics", growth: 76, quality: 78 },
];
const tone = (v: number): Tone => (v >= 80 ? "success" : v >= 65 ? "warning" : "error");

export default function PrincipalTeachersPage() {
  return (
    <div>
      <PageHeader title="Teacher Performance" subtitle="Aggregate educator growth — for coaching and support, not surveillance." badge={<Pill tone="success">Coaching</Pill>} />

      <div className="mb-6 grid grid-cols-2 gap-4 xl:grid-cols-4">
        <MetricCard tone="brand" label="Avg Quality" value="78%" delta={{ value: "3%", up: true }} />
        <MetricCard tone="success" label="Top Performer" value="Mr. Omar" sub="89% quality" />
        <MetricCard tone="warning" label="Needs Support" value="1" sub="Below 65%" />
        <MetricCard tone="purple" label="Coaching Plans" value="3" sub="Active" />
      </div>

      <SectionCard title="All Teachers">
        <div className="overflow-x-auto rounded-xl border border-gray-100 dark:border-gray-800">
          <table className="min-w-full text-sm">
            <thead className="bg-gray-50 text-xs text-gray-500 dark:bg-white/[0.03] dark:text-gray-400">
              <tr>
                <th className="px-4 py-3 text-left font-medium">Teacher</th>
                <th className="px-4 py-3 text-left font-medium">Student Growth</th>
                <th className="px-4 py-3 text-left font-medium">Teaching Quality</th>
                <th className="px-4 py-3 text-center font-medium">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100 dark:divide-gray-800">
              {teachers.map((t) => (
                <tr key={t.name} className="hover:bg-gray-50 dark:hover:bg-white/[0.02]">
                  <td className="px-4 py-3.5">
                    <Link href={`/principal/teachers/${teacherSlug(t.name)}`} className="flex items-center gap-2.5 hover:text-brand-500">
                      <Avatar name={t.name} size={32} />
                      <div><p className="font-medium text-gray-800 hover:text-brand-500 dark:text-white/90">{t.name}</p><p className="text-xs text-gray-400">{t.subject}</p></div>
                    </Link>
                  </td>
                  <td className="px-4 py-3.5"><div className="flex items-center gap-2"><ProgressBar className="w-24" value={t.growth} tone={tone(t.growth)} /><span className="text-xs text-gray-500">{t.growth}%</span></div></td>
                  <td className="px-4 py-3.5"><div className="flex items-center gap-2"><ProgressBar className="w-24" value={t.quality} tone={tone(t.quality)} /><span className="text-xs text-gray-500">{t.quality}%</span></div></td>
                  <td className="px-4 py-3.5 text-center"><Pill tone={tone(t.quality)}>{t.quality >= 80 ? "Strong" : t.quality >= 65 ? "On track" : "Coaching"}</Pill></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </SectionCard>
    </div>
  );
}
