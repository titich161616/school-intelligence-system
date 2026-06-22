"use client";
import Link from "next/link";
import { useState } from "react";
import { useParams } from "next/navigation";
import { PageHeader, MetricCard, SectionCard, Avatar, Pill, Tone } from "@/components/school/ui";
import { ActionButton, useToast } from "@/components/school/Toast";
import { Modal } from "@/components/ui/modal";
import { LineTrend } from "@/components/school/charts";
import { useInterventions } from "@/components/school/InterventionsStore";
import { INTERVENTION_CASE } from "@/lib/mock";

const slug = (n: string) => n.toLowerCase().replace(/\s+/g, "-");
const statusTone: Record<string, Tone> = { Open: "warning", "In progress": "brand", Done: "success", Resolved: "success" };
const STAGES = ["Opened", "Assigned", "Monitoring", "Review", "Resolved"];
const NOTES = [
  { who: "Ms. Ayesha", when: "Wk 1", text: "Case opened — Fractions below 50%. Assigned micro-lesson pathway + 3× weekly practice." },
  { who: "Mr. Idris", when: "Wk 2", text: "Parent contacted; agreed home-support plan. Attendance improved." },
  { who: "Ms. Ayesha", when: "Wk 4", text: "Review meeting: mastery up to 61%. Continue pathway, add word-problem set." },
];

export default function InterventionCasePage() {
  const params = useParams();
  const id = params?.id as string;
  const { items } = useInterventions();
  const { show } = useToast();
  const it = items.find((x) => slug(x.student) === id) ?? items[0];
  const C = INTERVENTION_CASE;

  const [closeOpen, setCloseOpen] = useState(false);
  const [outcome, setOutcome] = useState("Improved — continue monitoring");
  const [nextRec, setNextRec] = useState("Reassess in 2 weeks; keep on micro-lesson pathway.");
  const [resolved, setResolved] = useState(false);
  const currentStage = resolved ? 4 : 2; // Monitoring

  return (
    <div>
      <Link href="/admin/interventions" className="mb-4 inline-flex items-center gap-1 text-sm text-gray-500 hover:text-brand-500 dark:text-gray-400">← Back to Intervention Center</Link>

      <PageHeader
        title={`Intervention — ${it.student}`}
        subtitle={`${it.reason} · owner: ${it.owner}`}
        badge={<Pill tone={it.risk === "high" ? "error" : "warning"}>{it.risk} risk</Pill>}
        actions={
          <div className="flex gap-2">
            <ActionButton toast="Reassessment scheduled" tone="info" className="rounded-lg border border-gray-200 px-4 py-2.5 text-sm font-medium text-gray-700 hover:bg-gray-50 dark:border-gray-700 dark:text-gray-300">Schedule Reassessment</ActionButton>
            <Link href={`/admin/students/${slug(it.student)}`} className="rounded-lg bg-brand-500 px-4 py-2.5 text-sm font-medium text-white hover:bg-brand-600">Open Student Twin →</Link>
          </div>
        }
      />

      {/* Lifecycle stepper */}
      <div className="mb-6 flex items-center overflow-x-auto rounded-2xl border border-gray-200 bg-white px-4 py-4 dark:border-gray-800 dark:bg-white/[0.03]">
        {STAGES.map((s, i) => (
          <div key={s} className="flex items-center">
            <div className="flex items-center gap-2">
              <span className={`flex size-7 items-center justify-center rounded-full text-xs font-semibold ${i < currentStage ? "bg-success-500 text-white" : i === currentStage ? "bg-brand-500 text-white" : "bg-gray-100 text-gray-400 dark:bg-gray-800"}`}>{i < currentStage ? "✓" : i + 1}</span>
              <span className={`text-sm font-medium ${i === currentStage ? "text-gray-800 dark:text-white/90" : "text-gray-400"}`}>{s}</span>
            </div>
            {i < STAGES.length - 1 && <span className={`mx-3 h-px w-8 sm:w-12 ${i < currentStage ? "bg-success-500" : "bg-gray-200 dark:bg-gray-700"}`} />}
          </div>
        ))}
      </div>

      <div className="mb-6 grid grid-cols-2 gap-4 xl:grid-cols-4">
        <MetricCard tone="error" label="Mastery (before)" value={`${C.impact.before}%`} sub="At case start" />
        <MetricCard tone="success" label="Mastery (now)" value={`${C.impact.after}%`} delta={{ value: `${C.impact.after - C.impact.before}%`, up: true }} />
        <MetricCard tone="brand" label="Attendance" value={C.impact.attendance} sub="Since intervention" />
        <MetricCard tone="warning" label="Status" value={it.status} />
      </div>

      <div className="grid grid-cols-12 gap-6">
        <div className="col-span-12 xl:col-span-8">
          <SectionCard title="Owner Tasks & Workflow">
            <div className="overflow-x-auto rounded-xl border border-gray-100 dark:border-gray-800">
              <table className="min-w-full text-sm">
                <thead className="bg-gray-50 text-xs text-gray-500 dark:bg-white/[0.03] dark:text-gray-400">
                  <tr><th className="px-4 py-3 text-left font-medium">Task</th><th className="px-4 py-3 text-left font-medium">Owner</th><th className="px-4 py-3 text-left font-medium">Status</th></tr>
                </thead>
                <tbody className="divide-y divide-gray-100 dark:divide-gray-800">
                  {C.tasks.map((t) => (
                    <tr key={t.task}>
                      <td className="px-4 py-3.5 text-gray-700 dark:text-gray-300">{t.task}</td>
                      <td className="px-4 py-3.5">
                        <div className="flex items-center gap-2"><Avatar name={t.owner} size={26} /><span className="text-gray-600 dark:text-gray-300">{t.owner}</span></div>
                      </td>
                      <td className="px-4 py-3.5"><Pill tone={statusTone[t.status] ?? "light"}>{t.status}</Pill></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <ActionButton toast="Task added" tone="info" className="mt-3 rounded-lg border border-dashed border-gray-300 px-4 py-2 text-sm font-medium text-gray-500 hover:border-brand-300 hover:text-brand-500 dark:border-gray-700">+ Add task</ActionButton>
          </SectionCard>

          <SectionCard title="Progress Since Intervention" className="mt-6">
            <LineTrend categories={["Wk1", "Wk2", "Wk3", "Wk4", "Wk5", "Wk6"]} series={[{ name: "Mastery", data: C.progress }]} height={220} />
          </SectionCard>

          <SectionCard title="Case Timeline & Meeting Notes" className="mt-6" action={<ActionButton toast="Note added to case" tone="info" className="text-xs font-medium text-brand-500">+ Add note</ActionButton>}>
            <div className="space-y-4">
              {NOTES.map((n, i) => (
                <div key={i} className="flex gap-3">
                  <div className="flex flex-col items-center">
                    <span className="flex size-7 items-center justify-center rounded-full bg-brand-50 text-xs font-semibold text-brand-600 dark:bg-brand-500/10">{n.when}</span>
                    {i < NOTES.length - 1 && <span className="my-1 w-px flex-1 bg-gray-200 dark:bg-gray-700" />}
                  </div>
                  <div className="pb-1">
                    <p className="text-sm text-gray-700 dark:text-gray-300">{n.text}</p>
                    <p className="mt-0.5 text-xs text-gray-400">{n.who}</p>
                  </div>
                </div>
              ))}
            </div>
          </SectionCard>
        </div>

        <div className="col-span-12 space-y-6 xl:col-span-4">
          <SectionCard title="Evidence">
            <div className="space-y-3">
              {C.evidence.map((e) => (
                <div key={e.label} className="rounded-xl border border-gray-100 p-3 dark:border-gray-800">
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-600 dark:text-gray-300">{e.label}</span>
                    <span className="font-semibold text-gray-800 dark:text-white/90">{e.value}</span>
                  </div>
                  <p className="text-xs text-gray-400">{e.note}</p>
                </div>
              ))}
            </div>
          </SectionCard>

          <div className="rounded-2xl border border-success-200 bg-success-50 p-5 dark:border-success-500/20 dark:bg-success-500/10">
            <h3 className="text-base font-semibold text-gray-800 dark:text-white/90">Impact</h3>
            <p className="mt-2 text-sm text-gray-600 dark:text-gray-300">
              Mastery improved from {C.impact.before}% to {C.impact.after}% ({C.impact.after - C.impact.before} points) with attendance up {C.impact.attendance}. Recommend continuing the pathway and reassessing in 2 weeks.
            </p>
            {resolved
              ? <Pill tone="success">✓ Resolved — {outcome}</Pill>
              : <button onClick={() => setCloseOpen(true)} className="mt-3 rounded-lg bg-brand-500 px-4 py-2.5 text-sm font-medium text-white hover:bg-brand-600">Review &amp; Close Case</button>}
          </div>
        </div>
      </div>

      {/* Close / resolve modal */}
      <Modal isOpen={closeOpen} onClose={() => setCloseOpen(false)} className="m-4 max-w-md p-6">
        <h3 className="text-lg font-semibold text-gray-800 dark:text-white/90">Close Intervention — {it.student}</h3>
        <p className="mt-0.5 text-sm text-gray-400">Record the outcome and the next recommendation before resolving.</p>
        <div className="mt-5 space-y-4">
          <div>
            <label className="mb-1.5 block text-xs font-medium text-gray-500 dark:text-gray-400">Outcome</label>
            <select value={outcome} onChange={(e) => setOutcome(e.target.value)} className="w-full rounded-lg border border-gray-200 bg-transparent px-3 py-2.5 text-sm text-gray-700 focus:border-brand-300 focus:outline-none dark:border-gray-700 dark:text-gray-300">
              {["Improved — target met", "Improved — continue monitoring", "No change — escalate to Tier 3", "Paused — parent unavailable"].map((o) => <option key={o}>{o}</option>)}
            </select>
          </div>
          <div>
            <label className="mb-1.5 block text-xs font-medium text-gray-500 dark:text-gray-400">Next recommendation</label>
            <textarea value={nextRec} onChange={(e) => setNextRec(e.target.value)} rows={2} className="w-full rounded-lg border border-gray-200 bg-transparent px-3 py-2.5 text-sm text-gray-700 focus:border-brand-300 focus:outline-none dark:border-gray-700 dark:text-gray-300" />
          </div>
        </div>
        <div className="mt-6 flex justify-end gap-2">
          <button onClick={() => setCloseOpen(false)} className="rounded-lg border border-gray-200 px-4 py-2.5 text-sm font-medium text-gray-700 hover:bg-gray-50 dark:border-gray-700 dark:text-gray-300">Cancel</button>
          <button onClick={() => { setResolved(true); setCloseOpen(false); show(`Case resolved for ${it.student.split(" ")[0]}`); }} className="rounded-lg bg-success-500 px-5 py-2.5 text-sm font-medium text-white hover:bg-success-600">Resolve case ✓</button>
        </div>
      </Modal>
    </div>
  );
}
