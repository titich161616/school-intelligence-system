"use client";
import { useState } from "react";
import { PageHeader, MetricCard, SectionCard, Avatar, Pill, Tone } from "@/components/school/ui";
import { ActionButton, useToast } from "@/components/school/Toast";
import { GRADE_ROWS } from "@/lib/mock";

const confTone: Record<string, Tone> = { high: "success", medium: "warning", low: "error" };
const statusTone: Record<string, Tone> = { ready: "success", review: "warning", approved: "brand" };
const statusLabel: Record<string, string> = { ready: "Ready", review: "Review needed", approved: "Approved" };

export default function GradingPage() {
  const [selected, setSelected] = useState(2); // Fatima Noor flagged
  const row = GRADE_ROWS[selected];

  return (
    <div>
      <PageHeader title="Grade 7 Science — Grading Review" subtitle="Q4 · Photosynthesis · AI-scored, teacher-approved" />

      <div className="mb-6 grid grid-cols-2 gap-4 xl:grid-cols-4">
        <MetricCard tone="brand" label="Total Submissions" value="24" sub="100% of assigned" />
        <MetricCard tone="success" label="Auto-Scored" value="18" sub="75% of submissions" />
        <MetricCard tone="warning" label="Needs Review" value="6" sub="25% of submissions" />
        <MetricCard tone="purple" label="Average Score" value="76%" sub="Class average" />
      </div>

      <SectionCard title="AI Grading Pipeline" className="mb-6" action={<span className="text-xs text-gray-400">High-stakes grading stays teacher-approved</span>}>
        <div className="flex flex-wrap items-center gap-2">
          {[
            { t: "Answer Extraction", d: "Read & map answers", done: true },
            { t: "Question Routing", d: "Send to rubric", done: true },
            { t: "Scoring", d: "Apply rubric", done: true },
            { t: "Confidence / Risk", d: "Flag low confidence", active: true },
            { t: "Teacher Review", d: "Approve / override", active: false },
            { t: "Approved Score", d: "Saved to twin", active: false },
          ].map((s, i, arr) => (
            <div key={s.t} className="flex items-center">
              <div className={`rounded-xl border px-3 py-2 ${s.done ? "border-success-200 bg-success-50 dark:border-success-500/20 dark:bg-success-500/10" : s.active ? "border-brand-300 bg-brand-25 dark:border-brand-500/40 dark:bg-brand-500/10" : "border-gray-100 dark:border-gray-800"}`}>
                <p className="flex items-center gap-1.5 text-xs font-medium text-gray-800 dark:text-white/90">
                  <span className={`flex size-4 items-center justify-center rounded-full text-[9px] ${s.done ? "bg-success-500 text-white" : s.active ? "bg-brand-500 text-white" : "bg-gray-200 text-gray-500 dark:bg-gray-700"}`}>{s.done ? "✓" : i + 1}</span>
                  {s.t}
                </p>
                <p className="mt-0.5 text-[11px] text-gray-400">{s.d}</p>
              </div>
              {i < arr.length - 1 && <span className="mx-1 text-gray-300 dark:text-gray-600">→</span>}
            </div>
          ))}
        </div>
        <div className="mt-3 flex flex-wrap gap-4 text-xs text-gray-500 dark:text-gray-400">
          <span>Auto-scored: <span className="font-medium text-success-600">18</span></span>
          <span>Routed to rubric: <span className="font-medium text-gray-700 dark:text-gray-300">24</span></span>
          <span>Low-confidence (needs review): <span className="font-medium text-warning-600">6</span></span>
        </div>
      </SectionCard>

      <div className="grid grid-cols-12 gap-6">
        <div className="col-span-12 xl:col-span-8">
          <SectionCard title="Student Results" action={<span className="text-xs text-gray-400">Showing 1–7 of 24</span>}>
            <div className="overflow-x-auto rounded-xl border border-gray-100 dark:border-gray-800">
              <table className="min-w-full text-sm">
                <thead className="bg-gray-50 text-xs text-gray-500 dark:bg-white/[0.03] dark:text-gray-400">
                  <tr>
                    <th className="px-4 py-3 text-left font-medium">Student</th>
                    <th className="px-4 py-3 text-center font-medium">Score</th>
                    <th className="px-4 py-3 text-center font-medium">Confidence</th>
                    <th className="px-4 py-3 text-center font-medium">Flagged</th>
                    <th className="px-4 py-3 text-left font-medium">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100 dark:divide-gray-800">
                  {GRADE_ROWS.map((r, i) => (
                    <tr
                      key={r.student}
                      onClick={() => setSelected(i)}
                      className={`cursor-pointer ${i === selected ? "bg-brand-25 dark:bg-brand-500/10" : "hover:bg-gray-50 dark:hover:bg-white/[0.02]"}`}
                    >
                      <td className="px-4 py-3.5">
                        <div className="flex items-center gap-2.5">
                          <Avatar name={r.student} src={r.avatar} size={32} />
                          <span className="font-medium text-gray-800 dark:text-white/90">{r.student}</span>
                        </div>
                      </td>
                      <td className="px-4 py-3.5 text-center font-semibold text-gray-800 dark:text-white/90">{r.score}%</td>
                      <td className="px-4 py-3.5 text-center"><Pill tone={confTone[r.confidence]}>{r.confidence}</Pill></td>
                      <td className="px-4 py-3.5 text-center text-gray-600 dark:text-gray-300">{r.flagged || "—"}</td>
                      <td className="px-4 py-3.5"><Pill tone={statusTone[r.status]}>{statusLabel[r.status]}</Pill></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div className="mt-4 flex items-center justify-between">
              <ActionButton toast="Selected results approved" className="rounded-lg border border-gray-200 px-4 py-2.5 text-sm font-medium text-gray-700 hover:bg-gray-50 dark:border-gray-700 dark:text-gray-300">Approve Selected</ActionButton>
              <ActionButton toast="All 24 results approved" className="rounded-lg bg-brand-500 px-5 py-2.5 text-sm font-medium text-white hover:bg-brand-600">Approve All Results</ActionButton>
            </div>
          </SectionCard>
        </div>

        {/* Flagged response */}
        <div className="col-span-12 xl:col-span-4">
          <SectionCard title="Flagged Response">
            <div className="space-y-4">
              <div className="flex items-center gap-2.5">
                <Avatar name={row.student} src={row.avatar} size={36} />
                <div>
                  <p className="text-sm font-medium text-gray-800 dark:text-white/90">{row.student}</p>
                  <p className="text-xs text-gray-400">{row.question} · {row.flagged} flagged</p>
                </div>
              </div>

              <div>
                <p className="mb-1 text-xs font-medium uppercase text-gray-400">Student Response</p>
                <div className="rounded-xl bg-gray-50 p-3 text-sm text-gray-700 dark:bg-white/[0.03] dark:text-gray-300">
                  {row.response}
                </div>
              </div>

              {row.flagged > 0 ? (
                <div className="rounded-xl border border-warning-200 bg-warning-50 p-3 dark:border-warning-500/20 dark:bg-warning-500/10">
                  <p className="text-xs font-medium text-gray-500 dark:text-gray-400">System Score Suggestion</p>
                  <p className="mt-1 text-2xl font-bold text-warning-600 dark:text-orange-400">{row.suggestion}%</p>
                  <p className="text-xs text-gray-500 dark:text-gray-400">Confidence: <span className="font-medium capitalize">{row.confidence}</span></p>
                  <p className="mt-1 text-xs text-gray-500 dark:text-gray-400">Flagged reason: {row.reason}</p>
                </div>
              ) : (
                <div className="rounded-xl border border-success-200 bg-success-50 p-3 dark:border-success-500/20 dark:bg-success-500/10">
                  <p className="text-xs font-medium text-gray-500 dark:text-gray-400">Auto-Scored</p>
                  <p className="mt-1 text-2xl font-bold text-success-600 dark:text-success-500">{row.suggestion}%</p>
                  <p className="text-xs text-gray-500 dark:text-gray-400">Confidence: <span className="font-medium capitalize">{row.confidence}</span> · no review needed</p>
                  <p className="mt-1 text-xs text-gray-500 dark:text-gray-400">{row.reason}</p>
                </div>
              )}

              <div>
                <p className="mb-2 text-xs font-medium uppercase text-gray-400">Quick Actions</p>
                <div className="space-y-2">
                  <ActBtn icon="✎" label="Adjust Score" toast="Score adjustment opened" />
                  <ActBtn icon="✓" label="Approve" primary toast="Response approved" />
                  <ActBtn icon="↗" label="View Full Script" toast="Opening full script" />
                </div>
              </div>

              <div className="flex items-center justify-between border-t border-gray-100 pt-3 text-xs text-gray-400 dark:border-gray-800">
                <button onClick={() => setSelected((s) => Math.max(0, s - 1))} className="hover:text-gray-600 dark:hover:text-gray-300">← Previous</button>
                <span>{selected + 1} of {GRADE_ROWS.length} students</span>
                <button onClick={() => setSelected((s) => Math.min(GRADE_ROWS.length - 1, s + 1))} className="text-brand-500 hover:text-brand-600">Next →</button>
              </div>
            </div>
          </SectionCard>
        </div>
      </div>
    </div>
  );
}

function ActBtn({ icon, label, primary, toast }: { icon: string; label: string; primary?: boolean; toast: string }) {
  const { show } = useToast();
  return (
    <button
      onClick={() => show(toast)}
      className={`flex w-full items-center gap-2 rounded-lg px-3 py-2.5 text-sm font-medium transition ${
        primary ? "bg-brand-500 text-white hover:bg-brand-600" : "border border-gray-200 text-gray-700 hover:bg-gray-50 dark:border-gray-700 dark:text-gray-300"
      }`}
    >
      <span>{icon}</span> {label}
    </button>
  );
}
