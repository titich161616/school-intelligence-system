"use client";
import { useState } from "react";
import { Modal } from "@/components/ui/modal";
import { Avatar, Pill } from "@/components/school/ui";
import { useToast } from "@/components/school/Toast";
import { STUDENTS } from "@/lib/mock";

export default function DeliveryActions({ marks = 20 }: { marks?: number }) {
  const { show } = useToast();
  const [upload, setUpload] = useState(false);
  const [manual, setManual] = useState(false);
  const students = STUDENTS.slice(0, 6);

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
          <button onClick={() => { show("Processing sheets with AI…"); setUpload(false); }} className="rounded-lg bg-brand-500 px-5 py-2.5 text-sm font-medium text-white hover:bg-brand-600">Process with AI</button>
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
