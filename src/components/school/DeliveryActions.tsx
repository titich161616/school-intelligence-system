"use client";
import { useState } from "react";
import { Modal } from "@/components/ui/modal";
import { Avatar, Pill, Tone } from "@/components/school/ui";
import { useToast } from "@/components/school/Toast";
import { STUDENTS } from "@/lib/mock";

type Quality = "Good" | "Faint" | "Skewed";
const qualityTone: Record<Quality, Tone> = { Good: "success", Faint: "warning", Skewed: "warning" };

export default function DeliveryActions({ marks = 20 }: { marks?: number }) {
  const { show } = useToast();
  const [upload, setUpload] = useState(false);
  const [manual, setManual] = useState(false);
  const [reviewing, setReviewing] = useState(false);
  const students = STUDENTS.slice(0, 6);

  // simulated scan-review rows
  const sheets = students.map((s, i) => ({
    student: s.name, avatar: s.avatar,
    pages: i === 4 ? 1 : 2,
    matched: i !== 3,
    quality: (i === 2 ? "Faint" : i === 4 ? "Skewed" : "Good") as Quality,
    confidence: i === 2 ? 71 : i === 4 ? 64 : 95,
  }));
  const matched = sheets.filter((s) => s.matched).length;
  const lowConf = sheets.filter((s) => s.confidence < 80).length;

  return (
    <>
      <div className="mt-4 space-y-2">
        <button onClick={() => setUpload(true)} className="w-full rounded-lg border border-gray-200 px-4 py-2.5 text-sm font-medium text-gray-700 hover:bg-gray-50 dark:border-gray-700 dark:text-gray-300">Upload Scanned Sheets</button>
        <button onClick={() => setManual(true)} className="w-full rounded-lg border border-gray-200 px-4 py-2.5 text-sm font-medium text-gray-700 hover:bg-gray-50 dark:border-gray-700 dark:text-gray-300">Enter Results</button>
      </div>

      {/* Upload scanned sheets */}
      <Modal isOpen={upload} onClose={() => setUpload(false)} className="m-4 max-w-lg p-6">
        <h3 className="text-lg font-semibold text-gray-800 dark:text-white/90">Upload Scanned Answer Sheets</h3>
        <p className="mb-4 text-sm text-gray-500 dark:text-gray-400">AI extracts answers, routes each question to the rubric, and auto-scores — then flags low-confidence items for your review.</p>
        <div className="flex flex-col items-center justify-center rounded-xl border-2 border-dashed border-gray-300 py-10 text-center dark:border-gray-700">
          <span className="flex size-12 items-center justify-center rounded-2xl bg-brand-50 text-brand-500 dark:bg-brand-500/10">
            <svg className="size-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6"><path d="M12 16V4m0 0 4 4m-4-4-4 4" /><path d="M4 16v2a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-2" /></svg>
          </span>
          <p className="mt-3 text-sm text-gray-600 dark:text-gray-300">Drag &amp; drop scans here, or</p>
          <button onClick={() => show("24 sheets uploaded")} className="mt-2 rounded-lg border border-gray-200 px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50 dark:border-gray-700 dark:text-gray-300">Browse files</button>
          <p className="mt-2 text-xs text-gray-400">PDF or JPG · up to 50 sheets</p>
        </div>
        <div className="mt-5 flex justify-end gap-2">
          <button onClick={() => setUpload(false)} className="rounded-lg border border-gray-200 px-4 py-2.5 text-sm font-medium text-gray-700 hover:bg-gray-50 dark:border-gray-700 dark:text-gray-300">Cancel</button>
          <button onClick={() => { setUpload(false); setReviewing(true); }} className="rounded-lg bg-brand-500 px-5 py-2.5 text-sm font-medium text-white hover:bg-brand-600">Process with AI</button>
        </div>
      </Modal>

      {/* Scan review */}
      <Modal isOpen={reviewing} onClose={() => setReviewing(false)} className="m-4 max-w-2xl p-6">
        <h3 className="text-lg font-semibold text-gray-800 dark:text-white/90">Scan Review</h3>
        <p className="mb-4 text-sm text-gray-500 dark:text-gray-400">Confirm student matching and scan quality before AI grading.</p>
        <div className="mb-4 grid grid-cols-3 gap-3">
          <div className="rounded-xl border border-gray-100 p-3 text-center dark:border-gray-800"><p className="text-lg font-bold text-gray-800 dark:text-white/90">{sheets.length}</p><p className="text-xs text-gray-400">Sheets</p></div>
          <div className="rounded-xl border border-gray-100 p-3 text-center dark:border-gray-800"><p className="text-lg font-bold text-success-600">{matched}</p><p className="text-xs text-gray-400">Matched</p></div>
          <div className="rounded-xl border border-gray-100 p-3 text-center dark:border-gray-800"><p className="text-lg font-bold text-orange-500">{lowConf}</p><p className="text-xs text-gray-400">Need a look</p></div>
        </div>
        <div className="max-h-[45vh] space-y-2 overflow-y-auto">
          {sheets.map((s) => (
            <div key={s.student} className="flex items-center justify-between gap-3 rounded-xl border border-gray-100 p-3 dark:border-gray-800">
              <div className="flex items-center gap-2.5">
                <Avatar name={s.student} src={s.avatar} size={30} />
                <div>
                  <p className="text-sm font-medium text-gray-800 dark:text-white/90">{s.student}</p>
                  <p className="text-xs text-gray-400">{s.pages} page{s.pages > 1 ? "s" : ""} · scan: {s.quality}</p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <Pill tone={qualityTone[s.quality]}>{s.quality}</Pill>
                {s.matched
                  ? <Pill tone={s.confidence >= 80 ? "success" : "warning"}>{s.confidence}%</Pill>
                  : <button onClick={() => show(`Match selected for sheet`)} className="rounded-lg border border-warning-300 bg-warning-50 px-2.5 py-1 text-xs font-medium text-orange-600 dark:border-orange-500/40 dark:bg-warning-500/10">Match student</button>}
              </div>
            </div>
          ))}
        </div>
        <div className="mt-5 flex items-center justify-between">
          <span className="text-xs text-gray-400">{matched}/{sheets.length} matched · {lowConf} low-confidence will be flagged in Grading</span>
          <button onClick={() => { show("Sheets sent to AI grading"); setReviewing(false); }} className="rounded-lg bg-brand-500 px-5 py-2.5 text-sm font-medium text-white hover:bg-brand-600">Confirm &amp; grade →</button>
        </div>
      </Modal>

      {/* Manual results entry */}
      <Modal isOpen={manual} onClose={() => setManual(false)} className="m-4 max-w-xl p-6">
        <h3 className="text-lg font-semibold text-gray-800 dark:text-white/90">Enter Results Manually</h3>
        <p className="mb-4 text-sm text-gray-500 dark:text-gray-400">Type each student&apos;s score out of {marks}. Results flow into Grading and update each Digital Twin.</p>
        <div className="max-h-[50vh] space-y-2 overflow-y-auto">
          {students.map((s) => (
            <div key={s.id} className="flex items-center justify-between rounded-xl border border-gray-100 p-2.5 dark:border-gray-800">
              <div className="flex items-center gap-2.5">
                <Avatar name={s.name} src={s.avatar} size={30} />
                <span className="text-sm text-gray-700 dark:text-gray-300">{s.name}</span>
              </div>
              <div className="flex items-center gap-1">
                <input type="number" min={0} max={marks} defaultValue={Math.round((s.mastery / 100) * marks)} className="w-16 rounded-lg border border-gray-200 bg-transparent px-2 py-1.5 text-right text-sm text-gray-700 focus:border-brand-300 focus:outline-none dark:border-gray-700 dark:text-gray-300" />
                <span className="text-xs text-gray-400">/ {marks}</span>
              </div>
            </div>
          ))}
        </div>
        <div className="mt-5 flex justify-end gap-2">
          <Pill tone="light">Auto-saved to Grading</Pill>
          <button onClick={() => { show("Results saved"); setManual(false); }} className="rounded-lg bg-brand-500 px-5 py-2.5 text-sm font-medium text-white hover:bg-brand-600">Save Results</button>
        </div>
      </Modal>
    </>
  );
}
