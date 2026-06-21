import type { Metadata } from "next";
import Link from "next/link";
import { PageHeader, ProgressBar, Pill } from "@/components/school/ui";
import { CLASSES } from "@/lib/mock";

export const metadata: Metadata = { title: "Classes | School Intelligence System" };

export default function ClassesPage() {
  return (
    <div>
      <PageHeader title="My Classes" subtitle="Live coverage, mastery and engagement across your sections." />

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3">
        {CLASSES.map((c) => (
          <Link
            key={c.id}
            href={`/teacher/classes/${c.id}`}
            className="group rounded-2xl border border-gray-200 bg-white p-5 transition hover:border-brand-300 hover:shadow-theme-md dark:border-gray-800 dark:bg-white/[0.03]"
          >
            <div className="flex items-center justify-between">
              <span className={`flex size-12 flex-col items-center justify-center rounded-xl text-xs font-semibold ${
                c.color === "brand" ? "bg-brand-50 text-brand-600" : c.color === "success" ? "bg-success-50 text-success-600" : "bg-purple-100 text-purple-600"
              }`}>
                <span className="text-base">{c.grade}</span>
                <span className="text-[10px]">{c.subject.slice(0, 4)}</span>
              </span>
              <Pill tone={c.color === "brand" ? "brand" : c.color === "success" ? "success" : "purple"}>Section {c.section}</Pill>
            </div>
            <h3 className="mt-4 text-base font-semibold text-gray-800 dark:text-white/90">Grade {c.grade} {c.subject}</h3>
            <p className="text-sm text-gray-500 dark:text-gray-400">{c.chapter}</p>
            <p className="mt-1 text-xs text-gray-400">{c.students} students · Room {c.room}</p>

            <div className="mt-4 space-y-3">
              <Bar label="Syllabus coverage" value={c.coverage} tone="brand" />
              <Bar label="Avg quiz score" value={c.avgQuiz} tone="success" />
              <Bar label="Homework completion" value={c.homework} tone="warning" />
            </div>
            <span className="mt-4 inline-flex items-center gap-1 text-sm font-medium text-brand-500 group-hover:gap-2 transition-all">
              Open class →
            </span>
          </Link>
        ))}
      </div>
    </div>
  );
}

function Bar({ label, value, tone }: { label: string; value: number; tone: "brand" | "success" | "warning" }) {
  return (
    <div>
      <div className="mb-1 flex items-center justify-between text-xs">
        <span className="text-gray-500 dark:text-gray-400">{label}</span>
        <span className="font-medium text-gray-700 dark:text-gray-300">{value}%</span>
      </div>
      <ProgressBar value={value} tone={tone} />
    </div>
  );
}
