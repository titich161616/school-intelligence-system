"use client";
import { useState } from "react";
import Link from "next/link";
import { SectionCard, ProgressBar, Avatar, Pill } from "@/components/school/ui";
import { Modal } from "@/components/ui/modal";
import { useToast } from "@/components/school/Toast";
import { WEAK_SLO_CLUSTERS, STUDENTS } from "@/lib/mock";

type Cluster = (typeof WEAK_SLO_CLUSTERS)[number];

export default function ReadinessClusters() {
  const { show } = useToast();
  const [open, setOpen] = useState<Cluster | null>(null);

  // students behind a cluster (highest-risk first)
  const studentsFor = (c: Cluster) =>
    [...STUDENTS].sort((a, b) => a.mastery - b.mastery).slice(0, Math.min(6, Math.max(3, Math.round(c.students / 8))));

  return (
    <>
      <SectionCard title="Weak SLO Clusters" action={<span className="text-xs text-gray-400">Click a cluster to drill in</span>}>
        <div className="space-y-3">
          {WEAK_SLO_CLUSTERS.map((c) => (
            <button key={c.cluster} onClick={() => setOpen(c)} className="flex w-full items-center gap-4 rounded-xl border border-gray-100 p-3 text-left transition hover:border-brand-200 hover:bg-brand-25 dark:border-gray-800 dark:hover:bg-brand-500/10">
              <div className="w-44 shrink-0">
                <p className="text-sm font-medium text-gray-800 dark:text-white/90">{c.cluster}</p>
                <p className="text-xs text-gray-400">{c.slos} SLOs · {c.students} students</p>
              </div>
              <ProgressBar value={c.avg} tone={c.avg < 55 ? "error" : "warning"} />
              <span className="w-12 text-right text-sm font-medium text-gray-700 dark:text-gray-300">{c.avg}%</span>
              <span className="text-gray-300">›</span>
            </button>
          ))}
        </div>
      </SectionCard>

      <Modal isOpen={!!open} onClose={() => setOpen(null)} className="m-4 max-w-2xl p-6">
        {open && (
          <>
            <div className="flex items-start justify-between gap-3">
              <div>
                <h3 className="text-lg font-semibold text-gray-800 dark:text-white/90">{open.cluster}</h3>
                <p className="text-sm text-gray-400">{open.slos} SLOs · {open.students} students · avg mastery {open.avg}%</p>
              </div>
              <Pill tone={open.avg < 55 ? "error" : "warning"}>{open.avg < 55 ? "High risk" : "At risk"}</Pill>
            </div>

            {/* Why high risk */}
            <div className="mt-4 rounded-xl border border-warning-200 bg-warning-50 p-3 dark:border-warning-500/20 dark:bg-warning-500/10">
              <p className="text-xs font-medium uppercase text-orange-500">Why this is flagged</p>
              <p className="mt-1 text-sm text-gray-700 dark:text-gray-300">Average mastery is {open.avg}% across {open.slos} linked SLOs — below the 60% readiness threshold. Mock-exam accuracy on these topics is declining, and {open.students} students rely on them for upcoming board questions.</p>
            </div>

            {/* Students behind the number */}
            <p className="mb-2 mt-4 text-xs font-medium uppercase text-gray-400">Students most affected</p>
            <div className="max-h-[40vh] space-y-2 overflow-y-auto">
              {studentsFor(open).map((s) => (
                <Link key={s.id} href={`/admin/students/${s.id}`} className="flex items-center justify-between rounded-xl border border-gray-100 p-2.5 transition hover:border-brand-200 dark:border-gray-800">
                  <span className="flex items-center gap-2.5">
                    <Avatar name={s.name} src={s.avatar} size={28} />
                    <span className="text-sm font-medium text-gray-800 dark:text-white/90">{s.name}</span>
                  </span>
                  <span className="flex items-center gap-2 text-xs text-gray-400">Grade {s.grade} {s.section} · {s.mastery}% <Pill tone={s.risk === "high" ? "error" : s.risk === "watch" ? "warning" : "success"}>{s.risk}</Pill></span>
                </Link>
              ))}
            </div>

            <div className="mt-5 flex flex-wrap justify-end gap-2">
              <button onClick={() => { show(`Micro-lessons assigned for ${open.cluster}`); setOpen(null); }} className="rounded-lg border border-gray-200 px-4 py-2.5 text-sm font-medium text-gray-700 hover:bg-gray-50 dark:border-gray-700 dark:text-gray-300">Assign micro-lessons</button>
              <Link href="/admin/interventions" className="rounded-lg bg-brand-500 px-5 py-2.5 text-sm font-medium text-white hover:bg-brand-600">Open intervention center →</Link>
            </div>
          </>
        )}
      </Modal>
    </>
  );
}
