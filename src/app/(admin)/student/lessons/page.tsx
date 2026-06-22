import type { Metadata } from "next";
import Link from "next/link";
import { PageHeader, SectionCard, ProgressBar, Pill } from "@/components/school/ui";

export const metadata: Metadata = { title: "Micro-Lessons | School Intelligence System" };

const pathways = [
  { title: "Understanding Fractions", topic: "Fractions", steps: 6, done: 3, tone: "brand" },
  { title: "Decimals & Place Value", topic: "Decimals", steps: 5, done: 1, tone: "warning" },
  { title: "Reading for Meaning", topic: "Reading Comp.", steps: 4, done: 0, tone: "purple" },
];

const steps = [
  { title: "What is a fraction?", type: "Video", time: "4 min", done: true },
  { title: "Numerator & denominator", type: "Reading", time: "5 min", done: true },
  { title: "Equivalent fractions", type: "Interactive", time: "8 min", done: true },
  { title: "Comparing fractions", type: "Interactive", time: "8 min", done: false },
  { title: "Practice quiz", type: "Quiz", time: "10 min", done: false },
  { title: "Mastery check", type: "Assessment", time: "6 min", done: false },
];

export default function LessonsPage() {
  return (
    <div>
      <PageHeader title="Micro-Lessons" subtitle="Short, focused lessons that target exactly what you need." />

      <div className="grid grid-cols-12 gap-6">
        <div className="col-span-12 xl:col-span-5">
          <SectionCard title="My Pathways">
            <div className="space-y-3">
              {pathways.map((p) => (
                <Link key={p.title} href={`/student/lessons/${p.title.toLowerCase().replace(/\s+/g, "-")}`} className="block rounded-xl border border-gray-100 p-4 transition hover:border-brand-300 dark:border-gray-800 dark:hover:border-brand-500/40">
                  <div className="mb-2 flex items-center justify-between">
                    <p className="font-medium text-gray-800 dark:text-white/90">{p.title}</p>
                    <Pill tone={p.tone as never}>{p.topic}</Pill>
                  </div>
                  <ProgressBar value={(p.done / p.steps) * 100} tone={p.tone as never} />
                  <p className="mt-1.5 text-xs text-gray-400">{p.done} of {p.steps} steps completed</p>
                </Link>
              ))}
            </div>
          </SectionCard>
        </div>

        <div className="col-span-12 xl:col-span-7">
          <SectionCard title="Understanding Fractions — Steps" action={<Pill tone="brand">3 of 6 done</Pill>}>
            <ol className="space-y-2">
              {steps.map((s, i) => (
                <li key={s.title} className="flex items-center gap-3 rounded-xl border border-gray-100 p-3 dark:border-gray-800">
                  <span className={`flex size-8 shrink-0 items-center justify-center rounded-full text-xs font-bold ${
                    s.done ? "bg-success-500 text-white" : "border border-gray-300 text-gray-400 dark:border-gray-600"
                  }`}>{s.done ? "✓" : i + 1}</span>
                  <div className="flex-1">
                    <p className={`text-sm font-medium ${s.done ? "text-gray-400 line-through" : "text-gray-800 dark:text-white/90"}`}>{s.title}</p>
                    <p className="text-xs text-gray-400">{s.type} · {s.time}</p>
                  </div>
                  {!s.done && i === 3 ? (
                    <Link href="/student/practice" className="rounded-lg bg-brand-500 px-4 py-2 text-xs font-medium text-white hover:bg-brand-600">Continue</Link>
                  ) : !s.done ? (
                    <span className="text-xs text-gray-400">Locked</span>
                  ) : null}
                </li>
              ))}
            </ol>
          </SectionCard>
        </div>
      </div>
    </div>
  );
}
