"use client";
import { useState } from "react";
import { Modal } from "@/components/ui/modal";
import { useToast } from "@/components/school/Toast";

type Resource = {
  icon: string;
  title: string;
  desc: string;
  tone: "brand" | "success" | "purple";
  content: { heading: string; body: string }[];
};

const RESOURCES: Resource[] = [
  {
    icon: "📘", title: "Lesson Guide", tone: "brand",
    desc: "Step-by-step plan with objectives, activities and discussion prompts.",
    content: [
      { heading: "Learning Objective", body: "Identify, represent and compare simple fractions using visual models and number lines." },
      { heading: "Warm-up (5 min)", body: "Show a pizza cut into 8 equal slices. Ask: if 3 slices are taken, what fraction was eaten?" },
      { heading: "Key Concepts (15 min)", body: "A fraction is a part of a whole. Numerator = parts taken; denominator = equal parts in total. Compare using equivalent fractions." },
      { heading: "Class Activity (15 min)", body: "In pairs, use fraction strips to build 3 equivalent fractions (e.g. 1/2 = 2/4 = 4/8). Discuss patterns." },
      { heading: "Exit Ticket (5 min)", body: "Write one value less than 1/2 and one greater than 1/2." },
    ],
  },
  {
    icon: "📝", title: "Worksheet", tone: "success",
    desc: "Practice problems aligned to today's objectives.",
    content: [
      { heading: "Q1", body: "Shade 3/4 of the shape and write it as a decimal." },
      { heading: "Q2", body: "Order these fractions smallest to largest: 1/2, 3/8, 5/8, 1/4." },
      { heading: "Q3", body: "Write two fractions equivalent to 2/3." },
      { heading: "Q4", body: "A pizza has 8 slices. Sara eats 3. What fraction is left?" },
      { heading: "Q5 (challenge)", body: "Convert 7/8 to a decimal. Show your working." },
    ],
  },
  {
    icon: "📄", title: "Revision Sheet", tone: "purple",
    desc: "Key concepts and worked examples for quick revision.",
    content: [
      { heading: "Definition", body: "Fraction = numerator / denominator — a part of a whole." },
      { heading: "Equivalent fractions", body: "Multiply or divide top and bottom by the same number: 1/2 = 2/4 = 3/6." },
      { heading: "Worked example", body: "Compare 2/3 and 3/5 → make denominators equal: 10/15 vs 9/15 → 2/3 is larger." },
      { heading: "Fraction → decimal", body: "Divide numerator by denominator: 3/4 = 3 ÷ 4 = 0.75." },
      { heading: "Remember", body: "Always use equal parts when modelling fractions." },
    ],
  },
];

const toneBg: Record<string, string> = { brand: "bg-brand-50", success: "bg-success-50", purple: "bg-purple-100" };

export default function LessonResources() {
  const { show } = useToast();
  const [preview, setPreview] = useState<Resource | null>(null);

  return (
    <>
      <div className="mb-6 grid grid-cols-1 gap-4 md:grid-cols-3">
        {RESOURCES.map((r) => (
          <div key={r.title} className="rounded-2xl border border-gray-200 bg-white p-5 dark:border-gray-800 dark:bg-white/[0.03]">
            <div className="flex items-center gap-3">
              <span className={`flex size-11 items-center justify-center rounded-xl text-lg ${toneBg[r.tone]}`}>{r.icon}</span>
              <h3 className="text-base font-medium text-gray-800 dark:text-white/90">{r.title}</h3>
            </div>
            <p className="mt-3 text-sm text-gray-500 dark:text-gray-400">{r.desc}</p>
            <div className="mt-4 flex gap-2">
              <button onClick={() => setPreview(r)} className="flex-1 rounded-lg border border-gray-200 px-3 py-2 text-xs font-medium text-gray-700 hover:bg-gray-50 dark:border-gray-700 dark:text-gray-300">Preview</button>
              <button onClick={() => show(`${r.title} downloaded`, "info")} className="flex-1 rounded-lg border border-gray-200 px-3 py-2 text-xs font-medium text-gray-700 hover:bg-gray-50 dark:border-gray-700 dark:text-gray-300">Download</button>
              <button onClick={() => { show(`Sent ${r.title} to print`, "info"); if (typeof window !== "undefined") window.print(); }} className="flex-1 rounded-lg border border-gray-200 px-3 py-2 text-xs font-medium text-gray-700 hover:bg-gray-50 dark:border-gray-700 dark:text-gray-300">Print</button>
            </div>
          </div>
        ))}
      </div>

      <Modal isOpen={!!preview} onClose={() => setPreview(null)} className="m-4 max-w-2xl p-6">
        {preview && (
          <>
            <div className="mb-4 flex items-center gap-3">
              <span className={`flex size-11 items-center justify-center rounded-xl text-lg ${toneBg[preview.tone]}`}>{preview.icon}</span>
              <div>
                <h3 className="text-lg font-semibold text-gray-800 dark:text-white/90">{preview.title}</h3>
                <p className="text-xs text-gray-400">Grade 6 Math · Understanding Fractions</p>
              </div>
            </div>
            <div className="max-h-[60vh] space-y-3 overflow-y-auto pr-1">
              {preview.content.map((c) => (
                <div key={c.heading} className="rounded-xl border border-gray-100 p-3 dark:border-gray-800">
                  <p className="text-xs font-semibold uppercase tracking-wide text-brand-500">{c.heading}</p>
                  <p className="mt-1 text-sm text-gray-700 dark:text-gray-300">{c.body}</p>
                </div>
              ))}
            </div>
            <div className="mt-5 flex justify-end gap-2">
              <button onClick={() => show(`${preview.title} downloaded`, "info")} className="rounded-lg border border-gray-200 px-4 py-2.5 text-sm font-medium text-gray-700 hover:bg-gray-50 dark:border-gray-700 dark:text-gray-300">Download</button>
              <button onClick={() => setPreview(null)} className="rounded-lg bg-brand-500 px-5 py-2.5 text-sm font-medium text-white hover:bg-brand-600">Close</button>
            </div>
          </>
        )}
      </Modal>
    </>
  );
}
