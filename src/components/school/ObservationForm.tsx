"use client";
import { useState } from "react";
import { Modal } from "@/components/ui/modal";
import { useToast } from "@/components/school/Toast";

const CRITERIA = [
  "Lesson objectives clear & shared",
  "Student engagement & participation",
  "Questioning & checks for understanding",
  "Pace and time management",
  "Differentiation for weaker students",
];
const SCALE = ["Developing", "Secure", "Strong", "Exemplary"];
const TEACHERS = ["Ms. Ayesha", "Mr. Idris", "Ms. Lena", "Mr. Omar", "Ms. Priya"];

export default function ObservationForm({ className = "" }: { className?: string }) {
  const { show } = useToast();
  const [open, setOpen] = useState(false);
  const [teacher, setTeacher] = useState(TEACHERS[0]);
  const [scores, setScores] = useState<number[]>(Array(CRITERIA.length).fill(1));
  const [coaching, setCoaching] = useState("");
  const [shareAck, setShareAck] = useState(true);

  const avg = (scores.reduce((a, b) => a + b, 0) / scores.length).toFixed(1);
  const setScore = (i: number, v: number) => setScores((p) => p.map((s, idx) => (idx === i ? v : s)));

  return (
    <>
      <button onClick={() => setOpen(true)} className={className || "rounded-lg bg-brand-500 px-3 py-1.5 text-xs font-medium text-white hover:bg-brand-600"}>+ Log Observation</button>
      <Modal isOpen={open} onClose={() => setOpen(false)} className="m-4 max-w-xl p-6">
        <h3 className="text-lg font-semibold text-gray-800 dark:text-white/90">Classroom Observation</h3>
        <p className="mt-0.5 text-sm text-gray-400">Evidence-based rubric · supports coaching, not surveillance.</p>

        <div className="mt-4">
          <label className="mb-1.5 block text-xs font-medium text-gray-500 dark:text-gray-400">Teacher</label>
          <select value={teacher} onChange={(e) => setTeacher(e.target.value)} className="w-full rounded-lg border border-gray-200 bg-transparent px-3 py-2.5 text-sm text-gray-700 focus:border-brand-300 focus:outline-none dark:border-gray-700 dark:text-gray-300">
            {TEACHERS.map((t) => <option key={t}>{t}</option>)}
          </select>
        </div>

        <div className="mt-4 space-y-3">
          {CRITERIA.map((c, i) => (
            <div key={c}>
              <p className="mb-1 text-sm text-gray-700 dark:text-gray-300">{c}</p>
              <div className="flex gap-1.5">
                {SCALE.map((s, si) => (
                  <button key={s} onClick={() => setScore(i, si + 1)} className={`flex-1 rounded-lg px-2 py-1.5 text-xs font-medium transition ${scores[i] === si + 1 ? "bg-brand-500 text-white" : "border border-gray-200 text-gray-500 hover:bg-gray-50 dark:border-gray-700 dark:text-gray-400"}`}>{s}</button>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="mt-4">
          <label className="mb-1.5 block text-xs font-medium text-gray-500 dark:text-gray-400">Coaching note &amp; next step</label>
          <textarea value={coaching} onChange={(e) => setCoaching(e.target.value)} rows={2} placeholder="What went well, and one concrete next step…" className="w-full rounded-lg border border-gray-200 bg-transparent px-3 py-2.5 text-sm text-gray-700 focus:border-brand-300 focus:outline-none dark:border-gray-700 dark:text-gray-300" />
        </div>

        <label className="mt-3 flex items-center gap-2 text-sm text-gray-700 dark:text-gray-300">
          <input type="checkbox" checked={shareAck} onChange={(e) => setShareAck(e.target.checked)} className="size-4 rounded border-gray-300 text-brand-500 focus:ring-brand-500" />
          Share with {teacher.split(" ")[0]} for acknowledgement
        </label>

        <div className="mt-5 flex items-center justify-between">
          <span className="text-xs text-gray-400">Average rating: <span className="font-semibold text-gray-700 dark:text-gray-300">{avg} / 4</span></span>
          <div className="flex gap-2">
            <button onClick={() => setOpen(false)} className="rounded-lg border border-gray-200 px-4 py-2.5 text-sm font-medium text-gray-700 hover:bg-gray-50 dark:border-gray-700 dark:text-gray-300">Cancel</button>
            <button onClick={() => { show(shareAck ? `Observation saved & shared with ${teacher.split(" ")[0]}` : "Observation saved"); setOpen(false); }} className="rounded-lg bg-brand-500 px-5 py-2.5 text-sm font-medium text-white hover:bg-brand-600">Save observation</button>
          </div>
        </div>
      </Modal>
    </>
  );
}
