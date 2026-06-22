"use client";
import { useState } from "react";
import { PageHeader, SectionCard, ProgressBar, Pill, Tone } from "@/components/school/ui";
import { ActionButton } from "@/components/school/Toast";
import { CURRICULUM, SLO_GOALS, CONTENT_BANK } from "@/lib/mock";

const TABS = ["Curriculum & Books", "SLO Goals", "Content & Rubrics"] as const;
const statusTone: Record<string, Tone> = { approved: "success", pending: "warning", draft: "light" };

export default function CurriculumPage() {
  const [tab, setTab] = useState<(typeof TABS)[number]>("Curriculum & Books");

  return (
    <div>
      <PageHeader
        title="Curriculum & SLOs"
        subtitle="The foundation — approved books and SLO goals become structured academic assets."
        actions={<ActionButton toast="New item added" className="rounded-lg bg-brand-500 px-4 py-2.5 text-sm font-medium text-white hover:bg-brand-600">+ Add</ActionButton>}
      />

      <div className="mb-6 inline-flex flex-wrap rounded-xl border border-gray-200 bg-white p-1 dark:border-gray-800 dark:bg-white/[0.03]">
        {TABS.map((t) => (
          <button key={t} onClick={() => setTab(t)} className={`rounded-lg px-4 py-2 text-sm font-medium transition ${tab === t ? "bg-brand-500 text-white" : "text-gray-500 hover:text-gray-700 dark:text-gray-400"}`}>{t}</button>
        ))}
      </div>

      {tab === "Curriculum & Books" && (
        <SectionCard title="Approved Books & Units">
          <div className="space-y-3">
            {CURRICULUM.map((c) => (
              <div key={c.book} className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-gray-100 p-4 dark:border-gray-800">
                <div>
                  <p className="font-medium text-gray-800 dark:text-white/90">{c.book}</p>
                  <p className="text-xs text-gray-400">Grade {c.grade} {c.subject} · {c.units} units mapped</p>
                </div>
                <div className="flex items-center gap-2">
                  {c.approved ? <Pill tone="success">Approved</Pill> : <Pill tone="warning">Pending approval</Pill>}
                  <ActionButton toast={`${c.book} — units opened`} tone="info" className="rounded-lg border border-gray-200 px-3 py-1.5 text-xs font-medium text-gray-700 hover:bg-gray-50 dark:border-gray-700 dark:text-gray-300">View units</ActionButton>
                </div>
              </div>
            ))}
          </div>
        </SectionCard>
      )}

      {tab === "SLO Goals" && (
        <SectionCard title="Student Learning Outcomes (SLOs)">
          <div className="overflow-x-auto rounded-xl border border-gray-100 dark:border-gray-800">
            <table className="min-w-full text-sm">
              <thead className="bg-gray-50 text-xs text-gray-500 dark:bg-white/[0.03] dark:text-gray-400">
                <tr>
                  <th className="px-4 py-3 text-left font-medium">Code</th>
                  <th className="px-4 py-3 text-left font-medium">Learning Outcome</th>
                  <th className="px-4 py-3 text-left font-medium">Subject</th>
                  <th className="px-4 py-3 text-left font-medium">Mastery</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100 dark:divide-gray-800">
                {SLO_GOALS.map((s) => (
                  <tr key={s.code}>
                    <td className="px-4 py-3.5 font-medium text-gray-800 dark:text-white/90">{s.code}</td>
                    <td className="px-4 py-3.5 text-gray-700 dark:text-gray-300">{s.text}</td>
                    <td className="px-4 py-3.5 text-gray-500 dark:text-gray-400">Gr {s.grade} {s.subject}</td>
                    <td className="px-4 py-3.5">
                      {s.mastery === 0 ? <span className="text-xs text-gray-400">Not started</span> : <div className="flex items-center gap-2"><ProgressBar className="w-24" value={s.mastery} tone={s.mastery >= 75 ? "success" : s.mastery >= 55 ? "warning" : "error"} /><span className="text-xs text-gray-500">{s.mastery}%</span></div>}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </SectionCard>
      )}

      {tab === "Content & Rubrics" && (
        <SectionCard title="Content, Rubrics & Lesson Assets — Approval Bank">
          <div className="space-y-2">
            {CONTENT_BANK.map((c) => (
              <div key={c.title} className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-gray-100 p-3 dark:border-gray-800">
                <div className="flex items-center gap-3">
                  <Pill tone="brand">{c.type}</Pill>
                  <div>
                    <p className="text-sm font-medium text-gray-800 dark:text-white/90">{c.title}</p>
                    <p className="text-xs text-gray-400">{c.subject} · {c.owner}</p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <Pill tone={statusTone[c.status]}>{c.status[0].toUpperCase() + c.status.slice(1)}</Pill>
                  {c.status !== "approved" && <ActionButton toast={`${c.title} approved`} className="rounded-lg bg-brand-500 px-3 py-1.5 text-xs font-medium text-white hover:bg-brand-600">Approve</ActionButton>}
                </div>
              </div>
            ))}
          </div>
        </SectionCard>
      )}
    </div>
  );
}
