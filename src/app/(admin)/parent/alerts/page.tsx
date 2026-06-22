import type { Metadata } from "next";
import Link from "next/link";
import { PageHeader, SectionCard, Tone } from "@/components/school/ui";
import { ActionButton } from "@/components/school/Toast";

export const metadata: Metadata = { title: "Updates | School Intelligence System" };

const alerts = [
  { icon: "📊", title: "Weekly progress summary", body: "Math homework is due tomorrow — Fractions worksheet.", when: "2h ago", tone: "brand" as Tone },
  { icon: "⭐", title: "Quiz result available", body: "Math Quiz — Fractions · Score 74%.", when: "6h ago", tone: "purple" as Tone },
  { icon: "💬", title: "Teacher note from Ms. Ayesha", body: "“Ayesha shows great curiosity in class discussions and is always eager to learn. Keep up the excellent work!”", when: "1d ago", tone: "success" as Tone },
  { icon: "📝", title: "Homework missing", body: "Decimals worksheet (page 24) was not submitted on time.", when: "3 days ago", tone: "warning" as Tone },
  { icon: "📅", title: "Upcoming event", body: "Science Fair on Friday, 24 May.", when: "2 days ago", tone: "brand" as Tone },
];

const support = [
  { icon: "📄", title: "Revise page 24 worksheet", body: "Review the worksheet from today's lesson together." },
  { icon: "💬", title: "Ask your child to explain", body: "Ask Ayesha to explain fractions in their own words." },
  { icon: "✅", title: "Ensure homework is completed", body: "Help complete and submit homework on time." },
];

export default function ParentAlertsPage() {
  return (
    <div>
      <PageHeader title="Updates" subtitle="Timely, friendly notifications about Ayesha's learning." actions={<ActionButton toast="All updates marked read" tone="info" className="rounded-lg border border-gray-200 px-4 py-2.5 text-sm font-medium text-gray-700 hover:bg-gray-50 dark:border-gray-700 dark:text-gray-300">Mark all read</ActionButton>} />

      {/* Weekly progress summary hero */}
      <div className="mb-6 flex flex-col gap-3 rounded-2xl border border-success-200 bg-success-50 p-5 dark:border-success-500/20 dark:bg-success-500/10 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-start gap-3">
          <span className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-success-500 text-lg text-white">📈</span>
          <div>
            <p className="font-semibold text-gray-800 dark:text-white/90">Weekly Progress Summary</p>
            <p className="text-sm text-gray-600 dark:text-gray-300">Ayesha is doing well overall — strong effort across all subjects. 😊</p>
          </div>
        </div>
        <Link href="/parent/progress" className="shrink-0 rounded-lg bg-success-500 px-4 py-2.5 text-center text-sm font-medium text-white hover:bg-success-600">View Full Update →</Link>
      </div>

      <div className="grid grid-cols-12 gap-6">
        <div className="col-span-12 xl:col-span-7">
          <SectionCard title="Recent Updates">
            <div className="space-y-2">
              {alerts.map((a) => (
                <div key={a.title} className="flex items-start gap-4 rounded-xl border border-gray-100 p-4 dark:border-gray-800">
                  <span className={`flex size-10 shrink-0 items-center justify-center rounded-xl text-lg ${
                    a.tone === "error" ? "bg-error-50" : a.tone === "success" ? "bg-success-50" : a.tone === "warning" ? "bg-warning-50" : a.tone === "purple" ? "bg-purple-100" : "bg-brand-50"
                  }`}>{a.icon}</span>
                  <div className="flex-1">
                    <div className="flex items-center justify-between">
                      <p className="font-medium text-gray-800 dark:text-white/90">{a.title}</p>
                      <span className="shrink-0 text-xs text-gray-400">{a.when}</span>
                    </div>
                    <p className="mt-0.5 text-sm text-gray-500 dark:text-gray-400">{a.body}</p>
                  </div>
                </div>
              ))}
            </div>
          </SectionCard>
        </div>

        {/* Home Support Suggestions */}
        <div className="col-span-12 xl:col-span-5">
          <SectionCard title="Home Support Suggestions">
            <div className="mb-4 flex items-start gap-3 rounded-xl bg-brand-25 p-3 dark:bg-brand-500/10">
              <span className="text-lg">🎯</span>
              <div>
                <p className="text-xs font-medium uppercase text-brand-500">Focus for this week</p>
                <p className="text-sm text-gray-700 dark:text-gray-300">Practice fractions for 15 minutes on 3 evenings.</p>
              </div>
            </div>
            <div className="space-y-2">
              {support.map((s) => (
                <div key={s.title} className="flex items-start gap-3 rounded-xl border border-gray-100 p-3 dark:border-gray-800">
                  <span className="text-base">{s.icon}</span>
                  <div><p className="text-sm font-medium text-gray-800 dark:text-white/90">{s.title}</p><p className="text-xs text-gray-400">{s.body}</p></div>
                </div>
              ))}
            </div>
            <div className="mt-4 flex items-start gap-3 rounded-xl border border-warning-200 bg-warning-50 p-3 dark:border-warning-500/20 dark:bg-warning-500/10">
              <span className="text-base">✉️</span>
              <div><p className="text-xs font-medium uppercase text-orange-500">School Note</p><p className="text-sm text-gray-700 dark:text-gray-300">Great progress in class! Consistent practice at home will build confidence. — Ms. Ayesha</p></div>
            </div>
            <div className="mt-4 flex flex-col gap-2 sm:flex-row">
              <ActionButton toast="Marked as seen" className="flex-1 rounded-lg bg-brand-500 px-4 py-2.5 text-sm font-medium text-white hover:bg-brand-600">✓ Mark as Seen</ActionButton>
              <Link href="/parent/messages" className="flex-1 rounded-lg border border-gray-200 px-4 py-2.5 text-center text-sm font-medium text-gray-700 hover:bg-gray-50 dark:border-gray-700 dark:text-gray-300">💬 Contact School</Link>
            </div>
          </SectionCard>
        </div>
      </div>
    </div>
  );
}
