import type { Metadata } from "next";
import Link from "next/link";
import { PageHeader, MetricCard, SectionCard, Avatar, Pill } from "@/components/school/ui";
import { ActionButton } from "@/components/school/Toast";
import { LineTrend } from "@/components/school/charts";
import { WEAK_TOPICS, STUDENTS } from "@/lib/mock";

export const metadata: Metadata = { title: "Follow-Up Summary | School Intelligence System" };

const actions = [
  { icon: "📄", text: "Assign revision worksheet on Fractions for 12 students", tone: "brand" },
  { icon: "💬", text: "Discuss Decimals & Word Problems in next class", tone: "purple" },
  { icon: "📞", text: "Call 3 parents of high-risk students", tone: "warning" },
  { icon: "🎯", text: "Prepare PTM brief for upcoming parent-teacher meeting", tone: "success" },
];

export default function ReportsPage() {
  const attention = STUDENTS.filter((s) => s.risk !== "low");

  return (
    <div>
      <PageHeader
        title="Grade 6 Math — Follow-Up Summary"
        subtitle="Generated May 14, 2026 · Section B · Auto-generated from this week's signals."
        actions={
          <div className="flex gap-2">
            <ActionButton toast="PTM brief downloaded" tone="info" className="rounded-lg border border-gray-200 px-4 py-2.5 text-sm font-medium text-gray-700 hover:bg-gray-50 dark:border-gray-700 dark:text-gray-300">Download Brief</ActionButton>
            <ActionButton toast="Follow-up marked done" className="rounded-lg bg-brand-500 px-4 py-2.5 text-sm font-medium text-white hover:bg-brand-600">Mark Follow-Up Done</ActionButton>
          </div>
        }
      />

      <div className="mb-6 grid grid-cols-2 gap-4 xl:grid-cols-4">
        <MetricCard tone="brand" label="Class Average" value="71%" delta={{ value: "6%", up: true }} sub="vs last assessment" />
        <MetricCard tone="success" label="Students Above Target" value="20" delta={{ value: "3", up: true }} />
        <MetricCard tone="error" label="Needs Attention" value="7" delta={{ value: "2", up: false }} />
        <MetricCard tone="purple" label="Homework Completion" value="82%" delta={{ value: "8%", up: true }} />
      </div>

      <div className="grid grid-cols-12 gap-6">
        <div className="col-span-12 xl:col-span-4">
          <SectionCard title="Weak Topics">
            <div className="space-y-3">
              {WEAK_TOPICS.map((w) => (
                <div key={w.topic} className="flex items-center justify-between rounded-xl border border-gray-100 p-3 dark:border-gray-800">
                  <div>
                    <p className="text-sm font-medium text-gray-800 dark:text-white/90">{w.topic}</p>
                    <p className="text-xs text-gray-400">{w.affected} students · {w.avg}% avg</p>
                  </div>
                  <Pill tone={w.severity === "high" ? "error" : "warning"}>{w.severity}</Pill>
                </div>
              ))}
            </div>
          </SectionCard>
        </div>

        <div className="col-span-12 xl:col-span-4">
          <SectionCard title="Students Needing Attention">
            <div className="space-y-3">
              {attention.map((s) => (
                <Link key={s.id} href={`/teacher/students/${s.id}`} className="flex items-center justify-between rounded-lg px-1 py-1 transition hover:bg-gray-50 dark:hover:bg-white/[0.02]">
                  <div className="flex items-center gap-3">
                    <Avatar name={s.name} src={s.avatar} size={32} />
                    <div>
                      <p className="text-sm font-medium text-gray-800 dark:text-white/90">{s.name}</p>
                      <p className="text-xs text-gray-400">{s.weakTopics.join(", ") || "Engagement"}</p>
                    </div>
                  </div>
                  <span className="text-xs font-medium text-brand-500">View →</span>
                </Link>
              ))}
            </div>
          </SectionCard>
        </div>

        <div className="col-span-12 xl:col-span-4">
          <SectionCard title="Recommended Actions">
            <div className="space-y-2">
              {actions.map((a) => (
                <div key={a.text} className="flex items-start gap-3 rounded-xl border border-gray-100 p-3 dark:border-gray-800">
                  <span>{a.icon}</span>
                  <span className="text-sm text-gray-700 dark:text-gray-300">{a.text}</span>
                </div>
              ))}
            </div>
          </SectionCard>
        </div>

        <div className="col-span-12">
          <SectionCard title="Class Performance Trend">
            <LineTrend
              categories={["Diagnostic", "Quiz 1", "Quiz 2", "Mid-unit", "Quiz 3", "Chapter Quiz"]}
              series={[{ name: "Class average", data: [62, 65, 64, 68, 70, 71] }, { name: "Target", data: [70, 70, 70, 70, 70, 70] }]}
              height={240}
            />
          </SectionCard>
        </div>

        <div className="col-span-12">
          <div className="rounded-2xl border border-brand-100 bg-brand-25 p-5 dark:border-brand-500/20 dark:bg-brand-500/10">
            <h3 className="mb-2 text-base font-semibold text-gray-800 dark:text-white/90">PTM Brief</h3>
            <p className="text-sm text-gray-600 dark:text-gray-300">
              Overall class performance has improved with an average score of 71%, up by 6% from the last assessment. Fractions remains the weakest area, with 12 students scoring below 50% — primarily in Fractions, Decimals and Word Problems. Regular practice, targeted reteaching and parent support will help students strengthen these foundational skills before the next chapter.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
