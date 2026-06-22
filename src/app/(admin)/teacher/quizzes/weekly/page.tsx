"use client";
import { useRouter } from "next/navigation";
import { PageHeader, SectionCard, Pill } from "@/components/school/ui";
import { useToast } from "@/components/school/Toast";
import { useAssessments } from "@/components/school/AssessmentsStore";
import { useActivity } from "@/components/school/ActivityStore";
import { WEEKLY_QUIZ } from "@/lib/mock";

const STEPS = [
  { n: 1, t: "Teacher updates syllabus / SLO progress", icon: "📘" },
  { n: 2, t: "System selects approved content for taught topics", icon: "✅" },
  { n: 3, t: "AI auto-generates a quiz on what was actually taught", icon: "✦" },
  { n: 4, t: "Student completes — results timed & captured", icon: "📝" },
  { n: 5, t: "Student Digital Twin updates automatically", icon: "🧠" },
  { n: 6, t: "Analytics & readiness refresh", icon: "📊" },
];

export default function WeeklyQuizPage() {
  const { show } = useToast();
  const router = useRouter();
  const { add } = useAssessments();
  const { log } = useActivity();

  const schedule = () => {
    add({ id: `a${Date.now()}`, title: "Weekly Quiz — Fractions & Decimals", cls: "Grade 6 Math", type: "Weekly Quiz", status: "scheduled", date: new Date().toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" }), questions: WEEKLY_QUIZ.questions, marks: WEEKLY_QUIZ.marks, submissions: 0, avg: null });
    log({ teacher: "Ms. Ayesha", type: "assessment", action: "Scheduled the weekly quiz — Grade 6 Math" });
    show("Weekly quiz scheduled");
    router.push("/teacher/assessments");
  };

  return (
    <div>
      <PageHeader
        title="Automated Weekly Quiz"
        subtitle="Quizzes are generated from what was actually taught this week — keeping the Digital Twin current."
        badge={<Pill tone="brand">Auto</Pill>}
        actions={<button onClick={schedule} className="rounded-lg bg-brand-500 px-4 py-2.5 text-sm font-medium text-white hover:bg-brand-600">Generate &amp; Schedule</button>}
      />

      <div className="grid grid-cols-12 gap-6">
        <div className="col-span-12 xl:col-span-7">
          <SectionCard title="This Week's Quiz — Auto-Generated">
            <div className="rounded-xl bg-brand-25 p-3 text-sm text-gray-600 dark:bg-brand-500/10 dark:text-gray-300">{WEEKLY_QUIZ.basedOn}</div>
            <div className="mt-4 grid grid-cols-3 gap-3 text-center">
              <Stat label="Questions" value={`${WEEKLY_QUIZ.questions}`} />
              <Stat label="Total Marks" value={`${WEEKLY_QUIZ.marks}`} />
              <Stat label="Difficulty" value={WEEKLY_QUIZ.difficulty} />
            </div>
            <div className="mt-4">
              <p className="mb-2 text-sm font-medium text-gray-700 dark:text-gray-300">Topics covered this week</p>
              <div className="flex flex-wrap gap-2">
                {WEEKLY_QUIZ.topics.map((t) => <Pill key={t} tone="light">{t}</Pill>)}
              </div>
            </div>
            <div className="mt-5 flex gap-2">
              <button onClick={schedule} className="rounded-lg bg-brand-500 px-4 py-2.5 text-sm font-medium text-white hover:bg-brand-600">Generate &amp; Schedule</button>
              <button onClick={() => show("Quiz regenerated")} className="rounded-lg border border-gray-200 px-4 py-2.5 text-sm font-medium text-gray-700 hover:bg-gray-50 dark:border-gray-700 dark:text-gray-300">↻ Regenerate</button>
            </div>
          </SectionCard>
        </div>

        <div className="col-span-12 xl:col-span-5">
          <SectionCard title="How the Weekly Quiz Works">
            <ol className="relative space-y-4 border-l border-gray-100 pl-5 dark:border-gray-800">
              {STEPS.map((s) => (
                <li key={s.n} className="relative">
                  <span className="absolute -left-[26px] flex size-6 items-center justify-center rounded-full bg-white text-sm dark:bg-gray-900">{s.icon}</span>
                  <p className="text-sm text-gray-700 dark:text-gray-300"><span className="font-medium text-gray-800 dark:text-white/90">Step {s.n}.</span> {s.t}</p>
                </li>
              ))}
            </ol>
          </SectionCard>
        </div>
      </div>
    </div>
  );
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-xl border border-gray-100 p-3 dark:border-gray-800">
      <p className="text-xs text-gray-400">{label}</p>
      <p className="mt-1 text-lg font-bold text-gray-800 dark:text-white/90">{value}</p>
    </div>
  );
}
