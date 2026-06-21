import type { Metadata } from "next";
import { PageHeader, SectionCard, Pill, Tone } from "@/components/school/ui";
import { ActionButton } from "@/components/school/Toast";

export const metadata: Metadata = { title: "Alerts | School Intelligence System" };

const alerts = [
  { icon: "⚠", title: "Fractions falling behind", body: "Ayesha scored below 50% on the last two Fractions quizzes. Home practice recommended.", when: "Today", tone: "error" as Tone },
  { icon: "📅", title: "Upcoming assessment", body: "Chapter Quiz — Ratio & Proportion scheduled for May 20.", when: "Yesterday", tone: "brand" as Tone },
  { icon: "📈", title: "Mastery improving", body: "Overall mastery rose 4% this month — keep up the home support!", when: "2 days ago", tone: "success" as Tone },
  { icon: "📝", title: "Homework missing", body: "Decimals worksheet (page 24) was not submitted on time.", when: "3 days ago", tone: "warning" as Tone },
  { icon: "💬", title: "Message from teacher", body: "Ms. Ayesha shared feedback after today's class.", when: "4 days ago", tone: "purple" as Tone },
];

export default function ParentAlertsPage() {
  return (
    <div>
      <PageHeader title="Alerts" subtitle="Timely, friendly notifications about Ayesha's learning." actions={<ActionButton toast="All alerts marked read" tone="info" className="rounded-lg border border-gray-200 px-4 py-2.5 text-sm font-medium text-gray-700 hover:bg-gray-50 dark:border-gray-700 dark:text-gray-300">Mark all read</ActionButton>} />

      <SectionCard>
        <div className="space-y-2">
          {alerts.map((a) => (
            <div key={a.title} className="flex items-start gap-4 rounded-xl border border-gray-100 p-4 dark:border-gray-800">
              <span className={`flex size-10 shrink-0 items-center justify-center rounded-xl text-lg ${
                a.tone === "error" ? "bg-error-50" : a.tone === "success" ? "bg-success-50" : a.tone === "warning" ? "bg-warning-50" : a.tone === "purple" ? "bg-purple-100" : "bg-brand-50"
              }`}>{a.icon}</span>
              <div className="flex-1">
                <div className="flex items-center justify-between">
                  <p className="font-medium text-gray-800 dark:text-white/90">{a.title}</p>
                  <span className="text-xs text-gray-400">{a.when}</span>
                </div>
                <p className="mt-0.5 text-sm text-gray-500 dark:text-gray-400">{a.body}</p>
              </div>
            </div>
          ))}
        </div>
      </SectionCard>
    </div>
  );
}
