import type { Metadata } from "next";
import { PageHeader, SectionCard, Pill } from "@/components/school/ui";
import { ActionButton } from "@/components/school/Toast";

export const metadata: Metadata = { title: "Lesson Support | School Intelligence System" };

const resources = [
  { icon: "📘", title: "Lesson Guide", desc: "Step-by-step plan with objectives, activities and discussion prompts.", tone: "brand" },
  { icon: "📝", title: "Worksheet", desc: "Practice problems aligned to today's objectives.", tone: "success" },
  { icon: "📄", title: "Revision Sheet", desc: "Key concepts and worked examples for quick revision.", tone: "purple" },
];

const lesson = [
  { tag: "Learning Objective", body: "Students will be able to identify, represent and compare simple fractions using visual models and number lines." },
  { tag: "Warm-up Activity (5 min)", body: "Show a pizza cut into 8 equal slices. Ask: 'If 3 slices are taken, what fraction of the pizza did he eat?' Invite students to share their answers." },
  { tag: "Key Concepts (15 min)", body: "A fraction represents a part of a whole. The top number (numerator) tells how many parts; the bottom (denominator) tells how many equal parts in total. Compare fractions using visual models and equivalent fractions." },
  { tag: "Class Activity (15 min)", body: "Students work in pairs. Provide fraction strips and ask them to create 3 different equivalent fractions. Examples: 1/2 = 2/4 = 4/8. Discuss patterns as a class." },
  { tag: "Exit Ticket (5 min)", body: "On a sticky note, write one thing that is less than 1/2 and one thing that is greater than 1/2. Submit before leaving." },
];

export default function LessonSupportPage() {
  return (
    <div>
      <PageHeader title="Grade 6 Math — Lesson Support" subtitle="Section B · Current chapter: Fractions & Decimals · Room 204" badge={<Pill tone="brand">Lesson 1 of 4</Pill>} />

      <div className="mb-6 grid grid-cols-1 gap-4 md:grid-cols-3">
        {resources.map((r) => (
          <div key={r.title} className="rounded-2xl border border-gray-200 bg-white p-5 dark:border-gray-800 dark:bg-white/[0.03]">
            <div className="flex items-center gap-3">
              <span className={`flex size-11 items-center justify-center rounded-xl text-lg ${
                r.tone === "brand" ? "bg-brand-50" : r.tone === "success" ? "bg-success-50" : "bg-purple-100"
              }`}>{r.icon}</span>
              <h3 className="text-base font-medium text-gray-800 dark:text-white/90">{r.title}</h3>
            </div>
            <p className="mt-3 text-sm text-gray-500 dark:text-gray-400">{r.desc}</p>
            <div className="mt-4 flex gap-2">
              <ActionButton toast={`${r.title} preview opened`} tone="info" className="flex-1 rounded-lg border border-gray-200 px-3 py-2 text-xs font-medium text-gray-700 hover:bg-gray-50 dark:border-gray-700 dark:text-gray-300">Preview</ActionButton>
              <ActionButton toast={`${r.title} downloaded`} tone="info" className="flex-1 rounded-lg border border-gray-200 px-3 py-2 text-xs font-medium text-gray-700 hover:bg-gray-50 dark:border-gray-700 dark:text-gray-300">Download</ActionButton>
              <ActionButton toast={`Sent ${r.title} to print`} tone="info" className="flex-1 rounded-lg border border-gray-200 px-3 py-2 text-xs font-medium text-gray-700 hover:bg-gray-50 dark:border-gray-700 dark:text-gray-300">Print</ActionButton>
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-12 gap-6">
        <div className="col-span-12 xl:col-span-8">
          <SectionCard title="Lesson Guide Preview — Understanding Fractions">
            <div className="space-y-4">
              {lesson.map((l) => (
                <div key={l.tag} className="rounded-xl border border-gray-100 p-4 dark:border-gray-800">
                  <span className="inline-flex rounded-md bg-brand-50 px-2.5 py-0.5 text-xs font-medium text-brand-600 dark:bg-brand-500/15 dark:text-brand-400">{l.tag}</span>
                  <p className="mt-2 text-sm text-gray-700 dark:text-gray-300">{l.body}</p>
                </div>
              ))}
            </div>
          </SectionCard>
        </div>

        <div className="col-span-12 xl:col-span-4">
          <SectionCard title="Teaching Notes">
            <div className="space-y-4">
              <div className="rounded-xl bg-gray-50 p-3 dark:bg-white/[0.03]">
                <p className="text-xs text-gray-400">Estimated Duration</p>
                <p className="text-lg font-bold text-gray-800 dark:text-white/90">45 minutes</p>
              </div>
              <div>
                <p className="mb-2 text-sm font-medium text-gray-700 dark:text-gray-300">Suggested Questions</p>
                <ul className="space-y-2 text-sm text-gray-600 dark:text-gray-300">
                  <li className="flex gap-2"><span className="text-brand-500">?</span>How is a fraction different from a whole number?</li>
                  <li className="flex gap-2"><span className="text-brand-500">?</span>What does the denominator tell us?</li>
                  <li className="flex gap-2"><span className="text-brand-500">?</span>Why is it important to use equal parts?</li>
                </ul>
              </div>
              <div className="rounded-xl border border-warning-200 bg-warning-50 p-3 dark:border-warning-500/20 dark:bg-warning-500/10">
                <p className="text-sm font-medium text-gray-700 dark:text-gray-300">💡 Optional Activity</p>
                <p className="mt-1 text-xs text-gray-500 dark:text-gray-400">Fraction Scavenger Hunt — students find real-life fractions in the classroom (e.g. half-full bottle).</p>
              </div>
              <ActionButton toast="Marked as used in class" className="w-full rounded-lg bg-brand-500 px-4 py-2.5 text-sm font-medium text-white hover:bg-brand-600">Mark Used in Class</ActionButton>
            </div>
          </SectionCard>
        </div>
      </div>
    </div>
  );
}
