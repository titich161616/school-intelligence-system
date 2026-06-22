"use client";
import { useState } from "react";
import { Modal } from "@/components/ui/modal";
import { Pill } from "@/components/school/ui";
import { useToast } from "@/components/school/Toast";
import { APPLICANTS } from "@/lib/mock";

export default function GenerateMeritList() {
  const { show } = useToast();
  const [open, setOpen] = useState(false);

  // Merit = blend of admission test + AI suitability, ranked high → low
  const ranked = [...APPLICANTS]
    .map((a) => ({ ...a, merit: Math.round((a.test + a.suitability) / 2) }))
    .sort((x, y) => y.merit - x.merit);

  const decision = (m: number) => (m >= 80 ? { label: "Offer", tone: "success" as const } : m >= 65 ? { label: "Waitlist", tone: "warning" as const } : { label: "Review", tone: "error" as const });

  return (
    <>
      <button onClick={() => { setOpen(true); show("Merit list generated"); }} className="rounded-lg bg-brand-500 px-4 py-2.5 text-sm font-medium text-white hover:bg-brand-600">Generate Merit List</button>

      <Modal isOpen={open} onClose={() => setOpen(false)} className="m-4 max-w-2xl p-6">
        <h3 className="text-lg font-semibold text-gray-800 dark:text-white/90">Merit List</h3>
        <p className="mb-4 text-sm text-gray-500 dark:text-gray-400">Applicants ranked by merit (admission test + AI suitability). Recommended decisions are AI-assisted; final approval is yours.</p>

        <div className="max-h-[55vh] overflow-y-auto rounded-xl border border-gray-100 dark:border-gray-800">
          <table className="min-w-full text-sm">
            <thead className="bg-gray-50 text-xs text-gray-500 dark:bg-white/[0.03] dark:text-gray-400">
              <tr>
                <th className="px-4 py-3 text-left font-medium">Rank</th>
                <th className="px-4 py-3 text-left font-medium">Applicant</th>
                <th className="px-3 py-3 text-center font-medium">Test</th>
                <th className="px-3 py-3 text-center font-medium">Suitability</th>
                <th className="px-3 py-3 text-center font-medium">Merit</th>
                <th className="px-3 py-3 text-left font-medium">Recommendation</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100 dark:divide-gray-800">
              {ranked.map((a, i) => {
                const d = decision(a.merit);
                return (
                  <tr key={a.id}>
                    <td className="px-4 py-3 font-semibold text-gray-400">#{i + 1}</td>
                    <td className="px-4 py-3 font-medium text-gray-800 dark:text-white/90">{a.name}<span className="ml-1 text-xs font-normal text-gray-400">· Gr {a.grade}</span></td>
                    <td className="px-3 py-3 text-center text-gray-600 dark:text-gray-300">{a.test}</td>
                    <td className="px-3 py-3 text-center text-gray-600 dark:text-gray-300">{a.suitability}%</td>
                    <td className="px-3 py-3 text-center font-semibold text-brand-500">{a.merit}</td>
                    <td className="px-3 py-3"><Pill tone={d.tone}>{d.label}</Pill></td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        <div className="mt-5 flex justify-end gap-2">
          <button onClick={() => show("Merit list exported (PDF)", "info")} className="rounded-lg border border-gray-200 px-4 py-2.5 text-sm font-medium text-gray-700 hover:bg-gray-50 dark:border-gray-700 dark:text-gray-300">Export</button>
          <button onClick={() => { show("Offers published to applicants"); setOpen(false); }} className="rounded-lg bg-brand-500 px-5 py-2.5 text-sm font-medium text-white hover:bg-brand-600">Publish Offers</button>
        </div>
      </Modal>
    </>
  );
}
