"use client";
import { useState } from "react";
import { PageHeader, MetricCard, SectionCard, Avatar, Pill, Tone } from "@/components/school/ui";
import { ActionButton, useToast } from "@/components/school/Toast";
import { Modal } from "@/components/ui/modal";
import { GRADE_ROWS } from "@/lib/mock";

const confTone: Record<string, Tone> = { high: "success", medium: "warning", low: "error" };
const statusTone: Record<string, Tone> = { ready: "success", review: "warning", approved: "brand" };
const statusLabel: Record<string, string> = { ready: "Ready", review: "Review needed", approved: "Approved" };

export default function GradingPage() {
  const { show } = useToast();
  const [selected, setSelected] = useState(2); // Fatima Noor flagged
  const row = GRADE_ROWS[selected];

  const [overrides, setOverrides] = useState<Record<number, number>>({});
  const [overrideLog, setOverrideLog] = useState<{ student: string; from: number; to: number; reason: string }[]>([]);
  const [adjustOpen, setAdjustOpen] = useState(false);
  const [scriptOpen, setScriptOpen] = useState(false);
  const [releaseOpen, setReleaseOpen] = useState(false);
  const [notifyStudents, setNotifyStudents] = useState(true);
  const [notifyParents, setNotifyParents] = useState(true);
  const [adjustVal, setAdjustVal] = useState(0);
  const [adjustReason, setAdjustReason] = useState("");

  const shownScore = overrides[selected] ?? row.suggestion;
  const openAdjust = () => { setAdjustVal(shownScore); setAdjustReason(""); setAdjustOpen(true); };
  const saveAdjust = () => {
    const v = Math.max(0, Math.min(100, adjustVal));
    setOverrides((p) => ({ ...p, [selected]: v }));
    setOverrideLog((l) => [{ student: row.student, from: row.suggestion, to: v, reason: adjustReason || "No reason given" }, ...l]);
    show(`${row.student}'s score set to ${v}%`);
    setAdjustOpen(false);
  };

  // generic rubric breakdown for the full-script view
  const rubric = [
    { c: "States the correct concept", max: 3, got: shownScore >= 70 ? 3 : shownScore >= 45 ? 2 : 1 },
    { c: "Uses correct terminology", max: 2, got: shownScore >= 60 ? 2 : 1 },
    { c: "Explanation / working shown", max: 3, got: shownScore >= 75 ? 3 : shownScore >= 50 ? 2 : 1 },
    { c: "Reaches valid conclusion", max: 2, got: shownScore >= 65 ? 2 : shownScore >= 40 ? 1 : 0 },
  ];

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
            <div className="mt-4 flex flex-wrap items-center justify-between gap-2">
              <ActionButton toast="All 24 results approved" className="rounded-lg border border-gray-200 px-4 py-2.5 text-sm font-medium text-gray-700 hover:bg-gray-50 dark:border-gray-700 dark:text-gray-300">Approve All Results</ActionButton>
              <button onClick={() => setReleaseOpen(true)} className="rounded-lg bg-brand-500 px-5 py-2.5 text-sm font-medium text-white hover:bg-brand-600">Preview &amp; Release Results →</button>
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
                  <p className="text-xs font-medium text-gray-500 dark:text-gray-400">{overrides[selected] !== undefined ? "Teacher-Adjusted Score" : "System Score Suggestion"}</p>
                  <p className="mt-1 text-2xl font-bold text-warning-600 dark:text-orange-400">{shownScore}%{overrides[selected] !== undefined && <span className="ml-2 text-xs font-normal text-gray-400 line-through">{row.suggestion}%</span>}</p>
                  <p className="text-xs text-gray-500 dark:text-gray-400">Confidence: <span className="font-medium capitalize">{row.confidence}</span></p>
                  <p className="mt-1 text-xs text-gray-500 dark:text-gray-400">Flagged reason: {row.reason}</p>
                </div>
              ) : (
                <div className="rounded-xl border border-success-200 bg-success-50 p-3 dark:border-success-500/20 dark:bg-success-500/10">
                  <p className="text-xs font-medium text-gray-500 dark:text-gray-400">{overrides[selected] !== undefined ? "Teacher-Adjusted Score" : "Auto-Scored"}</p>
                  <p className="mt-1 text-2xl font-bold text-success-600 dark:text-success-500">{shownScore}%{overrides[selected] !== undefined && <span className="ml-2 text-xs font-normal text-gray-400 line-through">{row.suggestion}%</span>}</p>
                  <p className="text-xs text-gray-500 dark:text-gray-400">Confidence: <span className="font-medium capitalize">{row.confidence}</span> · no review needed</p>
                  <p className="mt-1 text-xs text-gray-500 dark:text-gray-400">{row.reason}</p>
                </div>
              )}

              <div>
                <p className="mb-2 text-xs font-medium uppercase text-gray-400">Quick Actions</p>
                <div className="space-y-2">
                  <button onClick={openAdjust} className="flex w-full items-center gap-2 rounded-lg border border-gray-200 px-3 py-2.5 text-sm font-medium text-gray-700 transition hover:bg-gray-50 dark:border-gray-700 dark:text-gray-300"><span>✎</span> Adjust Score</button>
                  <ActBtn icon="✓" label="Approve" primary toast={`${row.student}'s response approved`} />
                  <button onClick={() => setScriptOpen(true)} className="flex w-full items-center gap-2 rounded-lg border border-gray-200 px-3 py-2.5 text-sm font-medium text-gray-700 transition hover:bg-gray-50 dark:border-gray-700 dark:text-gray-300"><span>↗</span> View Full Script</button>
                </div>
              </div>

              {overrideLog.length > 0 && (
                <div>
                  <p className="mb-2 text-xs font-medium uppercase text-gray-400">Override history</p>
                  <div className="space-y-1.5">
                    {overrideLog.slice(0, 4).map((o, i) => (
                      <div key={i} className="rounded-lg border border-gray-100 px-3 py-2 text-xs dark:border-gray-800">
                        <p className="text-gray-700 dark:text-gray-300"><span className="font-medium">{o.student}</span>: {o.from}% → <span className="font-semibold text-brand-500">{o.to}%</span></p>
                        <p className="text-gray-400">{o.reason}</p>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              <div className="flex items-center justify-between border-t border-gray-100 pt-3 text-xs text-gray-400 dark:border-gray-800">
                <button onClick={() => setSelected((s) => Math.max(0, s - 1))} className="hover:text-gray-600 dark:hover:text-gray-300">← Previous</button>
                <span>{selected + 1} of {GRADE_ROWS.length} students</span>
                <button onClick={() => setSelected((s) => Math.min(GRADE_ROWS.length - 1, s + 1))} className="text-brand-500 hover:text-brand-600">Next →</button>
              </div>
            </div>
          </SectionCard>
        </div>
      </div>

      {/* Adjust Score modal */}
      <Modal isOpen={adjustOpen} onClose={() => setAdjustOpen(false)} className="m-4 max-w-md p-6">
        <h3 className="text-lg font-semibold text-gray-800 dark:text-white/90">Adjust Score — {row.student}</h3>
        <p className="mt-0.5 text-sm text-gray-400">{row.question}</p>
        <div className="mt-5">
          <label className="mb-1.5 block text-xs font-medium text-gray-500 dark:text-gray-400">Score (%)</label>
          <div className="flex items-center gap-4">
            <input type="range" min={0} max={100} value={adjustVal} onChange={(e) => setAdjustVal(Number(e.target.value))} className="flex-1 accent-brand-500" />
            <input type="number" min={0} max={100} value={adjustVal} onChange={(e) => setAdjustVal(Number(e.target.value))} className="w-20 rounded-lg border border-gray-200 bg-transparent px-3 py-2 text-sm text-gray-700 focus:border-brand-300 focus:outline-none dark:border-gray-700 dark:text-gray-300" />
          </div>
          <p className="mt-1 text-xs text-gray-400">AI suggested {row.suggestion}% · {row.confidence} confidence</p>
        </div>
        <div className="mt-4">
          <label className="mb-1.5 block text-xs font-medium text-gray-500 dark:text-gray-400">Reason (optional)</label>
          <textarea value={adjustReason} onChange={(e) => setAdjustReason(e.target.value)} rows={2} placeholder="e.g. Correct method, minor arithmetic slip" className="w-full rounded-lg border border-gray-200 bg-transparent px-3 py-2.5 text-sm text-gray-700 focus:border-brand-300 focus:outline-none dark:border-gray-700 dark:text-gray-300" />
        </div>
        <div className="mt-6 flex justify-end gap-2">
          <button onClick={() => setAdjustOpen(false)} className="rounded-lg border border-gray-200 px-4 py-2.5 text-sm font-medium text-gray-700 hover:bg-gray-50 dark:border-gray-700 dark:text-gray-300">Cancel</button>
          <button onClick={saveAdjust} className="rounded-lg bg-brand-500 px-4 py-2.5 text-sm font-medium text-white hover:bg-brand-600">Save Score</button>
        </div>
      </Modal>

      {/* Full Script modal */}
      <Modal isOpen={scriptOpen} onClose={() => setScriptOpen(false)} className="m-4 max-w-2xl p-6">
        <div className="flex items-center gap-2.5">
          <Avatar name={row.student} src={row.avatar} size={36} />
          <div><h3 className="text-lg font-semibold text-gray-800 dark:text-white/90">{row.student} — Full Script</h3><p className="text-xs text-gray-400">Grade 7 Science · Photosynthesis · {row.question}</p></div>
        </div>
        <div className="mt-5 grid gap-4 sm:grid-cols-2">
          <div>
            <p className="mb-1 text-xs font-medium uppercase text-gray-400">Question</p>
            <div className="rounded-xl bg-gray-50 p-3 text-sm text-gray-700 dark:bg-white/[0.03] dark:text-gray-300">{row.question} — explain the process and why it matters for the plant.</div>
            <p className="mb-1 mt-4 text-xs font-medium uppercase text-gray-400">Student Response</p>
            <div className="rounded-xl bg-gray-50 p-3 text-sm text-gray-700 dark:bg-white/[0.03] dark:text-gray-300">{row.response}</div>
          </div>
          <div>
            <p className="mb-1 text-xs font-medium uppercase text-gray-400">Rubric Breakdown</p>
            <div className="space-y-2">
              {rubric.map((r) => (
                <div key={r.c} className="flex items-center justify-between rounded-xl border border-gray-100 p-2.5 dark:border-gray-800">
                  <span className="text-sm text-gray-700 dark:text-gray-300">{r.c}</span>
                  <span className={`text-sm font-semibold ${r.got === r.max ? "text-success-600" : r.got === 0 ? "text-error-500" : "text-orange-500"}`}>{r.got}/{r.max}</span>
                </div>
              ))}
            </div>
            <div className="mt-3 flex items-center justify-between rounded-xl bg-brand-25 p-3 dark:bg-brand-500/10">
              <span className="text-sm font-medium text-gray-800 dark:text-white/90">Total</span>
              <span className="text-lg font-bold text-brand-500">{shownScore}%</span>
            </div>
          </div>
        </div>
        <div className="mt-6 flex justify-end gap-2">
          <button onClick={() => { setScriptOpen(false); openAdjust(); }} className="rounded-lg border border-gray-200 px-4 py-2.5 text-sm font-medium text-gray-700 hover:bg-gray-50 dark:border-gray-700 dark:text-gray-300">Adjust Score</button>
          <button onClick={() => { show(`${row.student}'s response approved`); setScriptOpen(false); }} className="rounded-lg bg-brand-500 px-4 py-2.5 text-sm font-medium text-white hover:bg-brand-600">Approve</button>
        </div>
      </Modal>

      {/* Result Release Preview */}
      <Modal isOpen={releaseOpen} onClose={() => setReleaseOpen(false)} className="m-4 max-w-2xl p-6">
        <h3 className="text-lg font-semibold text-gray-800 dark:text-white/90">Release Results</h3>
        <p className="mb-4 text-sm text-gray-500 dark:text-gray-400">Preview exactly what students and parents will receive before you release.</p>
        <div className="grid gap-4 sm:grid-cols-2">
          {/* Student view */}
          <div>
            <p className="mb-1.5 text-xs font-medium uppercase text-gray-400">Student sees</p>
            <div className="rounded-2xl border border-gray-100 p-4 dark:border-gray-800">
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium text-gray-800 dark:text-white/90">Photosynthesis Quiz</span>
                <span className="rounded-full bg-success-50 px-2.5 py-0.5 text-sm font-bold text-success-600 dark:bg-success-500/10">76%</span>
              </div>
              <p className="mt-1 text-xs text-gray-400">Grade 7 Science · 24 questions</p>
              <div className="mt-3 rounded-xl bg-gray-50 p-3 text-xs text-gray-600 dark:bg-white/[0.03] dark:text-gray-300">
                <p className="font-medium text-gray-700 dark:text-gray-200">What went well</p>
                <p>Strong on light-reaction basics.</p>
                <p className="mt-1.5 font-medium text-gray-700 dark:text-gray-200">Focus next</p>
                <p>Revisit the role of chlorophyll — a 12-min micro-lesson is ready for you.</p>
              </div>
            </div>
          </div>
          {/* Parent view */}
          <div>
            <p className="mb-1.5 text-xs font-medium uppercase text-gray-400">Parent sees</p>
            <div className="rounded-2xl border border-gray-100 p-4 dark:border-gray-800">
              <div className="flex items-center gap-2"><span>📈</span><span className="text-sm font-medium text-gray-800 dark:text-white/90">Ayesha&apos;s quiz result</span></div>
              <p className="mt-2 text-sm text-gray-600 dark:text-gray-300">Ayesha scored <span className="font-semibold">76%</span> on the Photosynthesis quiz — above the class average.</p>
              <div className="mt-3 rounded-xl bg-brand-25 p-3 text-xs text-gray-600 dark:bg-brand-500/10 dark:text-gray-300">
                <p className="font-medium text-gray-700 dark:text-gray-200">How you can help</p>
                <p>Spend 10 minutes reviewing chlorophyll together this week. We&apos;ve added a guided activity.</p>
              </div>
            </div>
          </div>
        </div>
        <div className="mt-5 space-y-2">
          <label className="flex items-center gap-2 text-sm text-gray-700 dark:text-gray-300"><input type="checkbox" checked={notifyStudents} onChange={(e) => setNotifyStudents(e.target.checked)} className="size-4 rounded border-gray-300 text-brand-500 focus:ring-brand-500" /> Notify students in-app</label>
          <label className="flex items-center gap-2 text-sm text-gray-700 dark:text-gray-300"><input type="checkbox" checked={notifyParents} onChange={(e) => setNotifyParents(e.target.checked)} className="size-4 rounded border-gray-300 text-brand-500 focus:ring-brand-500" /> Send parent summaries</label>
        </div>
        <div className="mt-5 flex items-center justify-between">
          <span className="text-xs text-gray-400">24 results · {[notifyStudents && "students", notifyParents && "parents"].filter(Boolean).join(" & ") || "no one"} notified</span>
          <div className="flex gap-2">
            <button onClick={() => setReleaseOpen(false)} className="rounded-lg border border-gray-200 px-4 py-2.5 text-sm font-medium text-gray-700 hover:bg-gray-50 dark:border-gray-700 dark:text-gray-300">Cancel</button>
            <button onClick={() => { show("Results released to students & parents"); setReleaseOpen(false); }} className="rounded-lg bg-success-500 px-5 py-2.5 text-sm font-medium text-white hover:bg-success-600">Release results ✓</button>
          </div>
        </div>
      </Modal>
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
