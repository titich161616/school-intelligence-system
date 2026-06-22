import type { Metadata } from "next";
import Link from "next/link";
import { PageHeader, SectionCard, Donut, Pill } from "@/components/school/ui";
import { DIAGNOSTIC } from "@/lib/mock";

export const metadata: Metadata = { title: "Baseline Diagnostic | School Intelligence System" };

export default function DiagnosticPage() {
  const D = DIAGNOSTIC;
  return (
    <div>
      <PageHeader title="Baseline Diagnostic & Tutoring Track" subtitle="A quick diagnostic places you on the right learning track and assigns level-appropriate micro-lessons." badge={<Pill tone="brand">Personalized</Pill>} />

      <div className="grid grid-cols-12 gap-6">
        <div className="col-span-12 xl:col-span-4">
          <SectionCard title="Your Diagnostic Result">
            <div className="flex flex-col items-center">
              <Donut value={D.score} label={D.level} tone={D.score >= 75 ? "success" : D.score >= 55 ? "warning" : "error"} size={150} />
              <p className="mt-3 text-center text-sm text-gray-600 dark:text-gray-300">Level: <span className="font-medium">{D.level}</span></p>
              <p className="text-center text-xs text-gray-400">Placed on the right track for you</p>
            </div>
          </SectionCard>
        </div>

        <div className="col-span-12 xl:col-span-8">
          <div className="grid gap-6 sm:grid-cols-2">
            <SectionCard title="Strengths">
              <div className="space-y-2">
                {D.strengths.map((s) => (
                  <div key={s} className="flex items-center gap-2 rounded-lg border border-gray-100 px-3 py-2.5 text-sm dark:border-gray-800">
                    <span className="text-success-500">✓</span><span className="text-gray-700 dark:text-gray-300">{s}</span>
                  </div>
                ))}
              </div>
            </SectionCard>
            <SectionCard title="Focus Areas">
              <div className="space-y-2">
                {D.gaps.map((g) => (
                  <div key={g} className="flex items-center justify-between rounded-lg border border-gray-100 px-3 py-2.5 text-sm dark:border-gray-800">
                    <span className="text-gray-700 dark:text-gray-300">{g}</span><Pill tone="error">Needs work</Pill>
                  </div>
                ))}
              </div>
            </SectionCard>
          </div>

          <SectionCard title="Your Tutoring Track" className="mt-6" action={<Pill tone="purple">{D.track}</Pill>}>
            <ol className="relative space-y-4 border-l border-gray-100 pl-5 dark:border-gray-800">
              {D.steps.map((s, i) => (
                <li key={i} className="relative">
                  <span className={`absolute -left-[27px] flex size-5 items-center justify-center rounded-full text-[10px] font-bold ${s.status === "done" ? "bg-success-500 text-white" : s.status === "active" ? "bg-brand-500 text-white" : "border border-gray-300 text-gray-400 dark:border-gray-600"}`}>{s.status === "done" ? "✓" : i + 1}</span>
                  <p className={`text-sm ${s.status === "active" ? "font-medium text-gray-800 dark:text-white/90" : "text-gray-600 dark:text-gray-300"}`}>{s.name}</p>
                </li>
              ))}
            </ol>
            <Link href="/student/lessons" className="mt-5 inline-block rounded-lg bg-brand-500 px-5 py-2.5 text-sm font-medium text-white hover:bg-brand-600">Start my track →</Link>
          </SectionCard>
        </div>
      </div>
    </div>
  );
}
