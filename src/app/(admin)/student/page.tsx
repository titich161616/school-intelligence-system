import type { Metadata } from "next";
import Link from "next/link";
import { PageHeader, MetricCard, SectionCard, ProgressBar, Donut, Pill } from "@/components/school/ui";

export const metadata: Metadata = { title: "My Learning | School Intelligence System" };

const tasks = [
  { icon: "📘", title: "Fractions micro-lesson", desc: "Pathway · 3 of 6 steps", tone: "brand", cta: "Continue" },
  { icon: "✏️", title: "Decimals practice set", desc: "10 questions · ~15 min", tone: "success", cta: "Start" },
  { icon: "📖", title: "Reading comprehension", desc: "Unit 3 · assigned by Ms. Lena", tone: "purple", cta: "Open" },
];

export default function StudentHome() {
  return (
    <div>
      <PageHeader title="Hi Ayesha 👋" subtitle="Here's your learning plan for today. You're on a 5-day streak!" badge={<Pill tone="success">🔥 5-day streak</Pill>} />

      <div className="grid grid-cols-12 gap-6">
        <div className="col-span-12 xl:col-span-8">
          <div className="grid grid-cols-2 gap-4 xl:grid-cols-3">
            <MetricCard tone="brand" label="Mastery" value="78%" delta={{ value: "4%", up: true }} />
            <MetricCard tone="success" label="Quizzes Passed" value="12" />
            <MetricCard tone="purple" label="XP This Week" value="640" sub="Goal: 800" />
          </div>

          <SectionCard title="Today's Tasks" className="mt-6">
            <div className="space-y-3">
              {tasks.map((t) => (
                <div key={t.title} className="flex items-center justify-between rounded-xl border border-gray-100 p-3 dark:border-gray-800">
                  <div className="flex items-center gap-3">
                    <span className={`flex size-11 items-center justify-center rounded-xl text-lg ${
                      t.tone === "brand" ? "bg-brand-50" : t.tone === "success" ? "bg-success-50" : "bg-purple-100"
                    }`}>{t.icon}</span>
                    <div>
                      <p className="text-sm font-medium text-gray-800 dark:text-white/90">{t.title}</p>
                      <p className="text-xs text-gray-400">{t.desc}</p>
                    </div>
                  </div>
                  <Link href="/student/practice" className="rounded-lg bg-brand-500 px-4 py-2 text-xs font-medium text-white hover:bg-brand-600">{t.cta}</Link>
                </div>
              ))}
            </div>
          </SectionCard>

          <SectionCard title="My Subjects" className="mt-6">
            <div className="space-y-4">
              {[["Mathematics", 74, "warning"], ["Science", 86, "success"], ["English", 69, "warning"], ["Social Studies", 81, "success"]].map(([n, v, t]) => (
                <div key={n as string}>
                  <div className="mb-1 flex justify-between text-sm">
                    <span className="text-gray-700 dark:text-gray-300">{n}</span>
                    <span className="text-gray-500">{v}%</span>
                  </div>
                  <ProgressBar value={v as number} tone={t as "warning" | "success"} />
                </div>
              ))}
            </div>
          </SectionCard>
        </div>

        <div className="col-span-12 space-y-6 xl:col-span-4">
          <SectionCard title="Overall Mastery">
            <div className="flex flex-col items-center">
              <Donut value={78} label="Mastery" tone="brand" size={150} />
              <p className="mt-3 text-center text-xs text-gray-400">Keep practising to reach your 85% goal!</p>
            </div>
          </SectionCard>

          <SectionCard title="Focus This Week">
            <div className="space-y-2">
              {[["Fractions", 45], ["Decimals", 70]].map(([t, v]) => (
                <div key={t as string} className="rounded-xl border border-gray-100 p-3 dark:border-gray-800">
                  <div className="mb-1 flex justify-between text-sm"><span className="font-medium text-gray-800 dark:text-white/90">{t}</span><Pill tone={(v as number) < 55 ? "error" : "warning"}>{v}%</Pill></div>
                  <ProgressBar value={v as number} tone={(v as number) < 55 ? "error" : "warning"} />
                </div>
              ))}
              <Link href="/student/practice" className="mt-1 block rounded-lg bg-brand-500 px-4 py-2.5 text-center text-sm font-medium text-white hover:bg-brand-600">Practice now →</Link>
            </div>
          </SectionCard>
        </div>
      </div>
    </div>
  );
}
