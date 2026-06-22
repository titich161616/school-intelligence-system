"use client";
import { useState } from "react";
import { Modal } from "@/components/ui/modal";
import { Pill } from "@/components/school/ui";
import { useToast } from "@/components/school/Toast";

const SUMMARY = `Assalam-o-Alaikum Mr. Khan 👋

Weekly update for *Ayesha (Grade 6)*:

📈 Mastery: 78% (up 4% this week)
✅ Attendance: 94% · Homework: 88%
⭐ Strong: Science, Geometry
⚠️ Focus: Fractions, Decimals

🏠 Home support this week:
• 15 min of fraction practice on 3 evenings
• Review the page-24 worksheet together

Great progress — keep it up! — Ms. Ayesha`;

export default function ParentSummary() {
  const { show } = useToast();
  const [open, setOpen] = useState(false);

  return (
    <>
      <button onClick={() => setOpen(true)} className="rounded-lg border border-gray-200 px-4 py-2.5 text-sm font-medium text-gray-700 hover:bg-gray-50 dark:border-gray-700 dark:text-gray-300">Weekly Summary</button>

      <Modal isOpen={open} onClose={() => setOpen(false)} className="m-4 max-w-lg p-6">
        <div className="mb-4 flex items-center gap-2">
          <h3 className="text-lg font-semibold text-gray-800 dark:text-white/90">Weekly Summary</h3>
          <Pill tone="success">AI-generated</Pill>
        </div>
        <p className="mb-4 text-sm text-gray-500 dark:text-gray-400">A friendly, parent-ready summary you can send by WhatsApp or email.</p>

        <div className="rounded-2xl border border-gray-100 bg-gray-50 p-4 dark:border-gray-800 dark:bg-white/[0.03]">
          <pre className="whitespace-pre-wrap font-sans text-sm leading-relaxed text-gray-700 dark:text-gray-300">{SUMMARY}</pre>
        </div>

        <div className="mt-5 flex flex-wrap justify-end gap-2">
          <button onClick={() => show("Summary copied")} className="rounded-lg border border-gray-200 px-4 py-2.5 text-sm font-medium text-gray-700 hover:bg-gray-50 dark:border-gray-700 dark:text-gray-300">Copy</button>
          <button onClick={() => { show("Sent via email"); setOpen(false); }} className="rounded-lg border border-gray-200 px-4 py-2.5 text-sm font-medium text-gray-700 hover:bg-gray-50 dark:border-gray-700 dark:text-gray-300">✉ Email</button>
          <button onClick={() => { show("Sent via WhatsApp"); setOpen(false); }} className="rounded-lg bg-success-500 px-5 py-2.5 text-sm font-medium text-white hover:bg-success-600">Send on WhatsApp</button>
        </div>
      </Modal>
    </>
  );
}
