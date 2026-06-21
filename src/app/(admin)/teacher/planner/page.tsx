"use client";
import { useState } from "react";
import { PageHeader, SectionCard, ProgressBar, Pill } from "@/components/school/ui";
import { useToast } from "@/components/school/Toast";
import { PLANNER } from "@/lib/mock";

const TABS = ["Annual", "Monthly", "Weekly", "Daily"] as const;
const AI_ASSIST = ["Learning Outcomes", "Teaching Activities", "Homework", "Assignments", "Assessments"];

export default function PlannerPage() {
  const { show } = useToast();
  const [tab, setTab] = useState<(typeof TABS)[number]>("Annual");

  return (
    <div>
      <PageHeader
        title="AI Teacher Planner"
        subtitle="Grade 6 Math · Plan from annual scope down to daily lessons — with AI assistance."
        actions={<button onClick={() => show("AI generated a draft plan")} className="rounded-lg bg-brand-500 px-4 py-2.5 text-sm font-medium text-white hover:bg-brand-600">✦ Generate with AI</button>}
      />

      <div className="mb-6 inline-flex rounded-xl border border-gray-200 bg-white p-1 dark:border-gray-800 dark:bg-white/[0.03]">
        {TABS.map((t) => (
          <button key={t} onClick={() => setTab(t)} className={`rounded-lg px-4 py-2 text-sm font-medium transition ${tab === t ? "bg-brand-500 text-white" : "text-gray-500 hover:text-gray-700 dark:text-gray-400"}`}>{t} Plan</button>
        ))}
      </div>

      <div className="grid grid-cols-12 gap-6">
        <div className="col-span-12 xl:col-span-8">
          {tab === "Annual" && (
            <SectionCard title="Annual Plan — Terms">
              <div className="space-y-3">
                {PLANNER.annual.map((t) => (
                  <div key={t.term} className="rounded-xl border border-gray-100 p-4 dark:border-gray-800">
                    <div className="mb-2 flex items-center justify-between">
                      <p className="font-medium text-gray-800 dark:text-white/90">{t.term}</p>
                      <Pill tone={t.status === "done" ? "success" : t.status === "progress" ? "brand" : "light"}>{t.status === "done" ? "Completed" : t.status === "progress" ? "In progress" : "Upcoming"}</Pill>
                    </div>
                    <p className="text-sm text-gray-500 dark:text-gray-400">{t.topics}</p>
                  </div>
                ))}
              </div>
            </SectionCard>
          )}

          {(tab === "Weekly" || tab === "Daily" || tab === "Monthly") && (
            <SectionCard title={`${tab} Plan — Fractions & Decimals`}>
              <div className="overflow-hidden rounded-xl border border-gray-100 dark:border-gray-800">
                <table className="min-w-full text-sm">
                  <thead className="bg-gray-50 text-xs text-gray-500 dark:bg-white/[0.03] dark:text-gray-400">
                    <tr>
                      <th className="px-4 py-3 text-left font-medium">Day</th>
                      <th className="px-4 py-3 text-left font-medium">Topic</th>
                      <th className="px-4 py-3 text-left font-medium">Learning Outcome</th>
                      <th className="px-4 py-3 text-left font-medium">Homework</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100 dark:divide-gray-800">
                    {PLANNER.weekly.map((d) => (
                      <tr key={d.day}>
                        <td className="px-4 py-3.5 font-medium text-gray-800 dark:text-white/90">{d.day}</td>
                        <td className="px-4 py-3.5 text-gray-700 dark:text-gray-300">{d.topic}</td>
                        <td className="px-4 py-3.5 text-gray-500 dark:text-gray-400">{d.outcome}</td>
                        <td className="px-4 py-3.5 text-gray-500 dark:text-gray-400">{d.hw}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </SectionCard>
          )}
        </div>

        <div className="col-span-12 space-y-6 xl:col-span-4">
          <SectionCard title="Curriculum Coverage">
            <div className="space-y-3">
              {[["Term 1", 100], ["Term 2", 62], ["Term 3", 0]].map(([t, v]) => (
                <div key={t as string}>
                  <div className="mb-1 flex justify-between text-sm"><span className="text-gray-600 dark:text-gray-300">{t}</span><span className="text-gray-500">{v}%</span></div>
                  <ProgressBar value={v as number} tone={(v as number) === 100 ? "success" : (v as number) > 0 ? "brand" : "light"} />
                </div>
              ))}
            </div>
          </SectionCard>

          <SectionCard title="AI Assists With">
            <div className="space-y-2">
              {AI_ASSIST.map((a) => (
                <button key={a} onClick={() => show(`AI drafted: ${a}`)} className="flex w-full items-center justify-between rounded-xl border border-gray-100 p-3 text-left text-sm transition hover:border-brand-200 hover:bg-brand-25 dark:border-gray-800 dark:hover:bg-brand-500/10">
                  <span className="text-gray-700 dark:text-gray-300">{a}</span>
                  <span className="text-xs font-medium text-brand-500">Generate ✦</span>
                </button>
              ))}
            </div>
          </SectionCard>
        </div>
      </div>
    </div>
  );
}
