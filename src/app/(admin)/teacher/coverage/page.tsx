"use client";
import { useState } from "react";
import { PageHeader, SectionCard, Avatar, Pill } from "@/components/school/ui";
import { ActionButton } from "@/components/school/Toast";
import { useActivity } from "@/components/school/ActivityStore";
import { STUDENTS } from "@/lib/mock";

const CHAPTERS: Record<string, { name: string; on: boolean }[]> = {
  "Chapter 4 — Fractions & Decimals": [
    { name: "Comparing Fractions", on: true },
    { name: "Equivalent Fractions", on: true },
    { name: "Fraction ↔ Decimal", on: true },
    { name: "Decimal Operations", on: false },
    { name: "Word Problems", on: false },
  ],
  "Chapter 5 — Ratio & Proportion": [
    { name: "Ratio Basics", on: true },
    { name: "Equivalent Ratios", on: true },
    { name: "Unitary Method", on: false },
    { name: "Direct Variation", on: false },
    { name: "Inverse Variation", on: false },
  ],
  "Chapter 3 — Factors & Multiples": [
    { name: "Factors", on: true },
    { name: "Multiples", on: true },
    { name: "Prime & Composite", on: true },
    { name: "HCF", on: false },
    { name: "LCM", on: false },
  ],
};

export default function CoveragePage() {
  const chapterKeys = Object.keys(CHAPTERS);
  const [chapter, setChapter] = useState(chapterKeys[0]);
  const [subs, setSubs] = useState(CHAPTERS[chapterKeys[0]]);
  const { log } = useActivity();
  const changeChapter = (c: string) => { setChapter(c); setSubs(CHAPTERS[c]); };
  const toggle = (i: number) => setSubs((p) => p.map((s, idx) => (idx === i ? { ...s, on: !s.on } : s)));
  const students = STUDENTS.slice(0, 6);

  return (
    <div>
      <PageHeader
        title="Grade 6 Math — Coverage Update"
        subtitle={`Section B · Current chapter: ${chapter.replace(/^Chapter \d+ — /, "")} · Room 204`}
        actions={
          <div className="flex items-center gap-2">
            <ActionButton toast="Draft saved" tone="info" className="rounded-lg border border-gray-200 px-4 py-2.5 text-sm font-medium text-gray-700 hover:bg-gray-50 dark:border-gray-700 dark:text-gray-300">Save Draft</ActionButton>
            <ActionButton toast="Coverage & student signals saved" onClick={() => log({ teacher: "Ms. Ayesha", type: "coverage", action: `Updated coverage — Grade 6 Math (${chapter.replace(/^Chapter \d+ — /, "")})` })} className="rounded-lg bg-brand-500 px-4 py-2.5 text-sm font-medium text-white hover:bg-brand-600">Save Coverage &amp; Signals</ActionButton>
          </div>
        }
      />

      <div className="mb-6 flex flex-wrap items-center gap-3 rounded-2xl border border-gray-200 bg-white px-5 py-4 dark:border-gray-800 dark:bg-white/[0.03]">
        <span className="flex size-12 flex-col items-center justify-center rounded-xl bg-brand-50 text-xs font-semibold text-brand-600">
          <span className="text-base">6</span>Math
        </span>
        <div className="flex-1">
          <p className="text-sm font-medium text-gray-800 dark:text-white/90">Syllabus progress</p>
          <p className="text-xs text-gray-400">8 of 10 topics completed</p>
        </div>
        <div className="text-right">
          <span className="text-2xl font-bold text-brand-500">80%</span>
        </div>
      </div>

      <div className="grid grid-cols-12 gap-6">
        {/* Coverage capture */}
        <div className="col-span-12 xl:col-span-5">
          <SectionCard title="1 · Coverage Capture">
            <div className="space-y-5">
              <Field label="Chapter / Topic taught today">
                <select value={chapter} onChange={(e) => changeChapter(e.target.value)} className="w-full rounded-lg border border-gray-200 bg-transparent px-3 py-2.5 text-sm text-gray-700 focus:border-brand-300 focus:outline-none dark:border-gray-700 dark:text-gray-300">
                  {chapterKeys.map((c) => <option key={c} value={c}>{c}</option>)}
                </select>
              </Field>

              <div>
                <p className="mb-2 text-sm font-medium text-gray-700 dark:text-gray-300">Sub-topics taught</p>
                <div className="space-y-2">
                  {subs.map((s, i) => (
                    <label key={s.name} className="flex cursor-pointer items-center gap-3 rounded-lg border border-gray-100 px-3 py-2.5 dark:border-gray-800">
                      <input type="checkbox" checked={s.on} onChange={() => toggle(i)} className="size-4 rounded border-gray-300 text-brand-500 focus:ring-brand-500" />
                      <span className={`text-sm ${s.on ? "text-gray-800 dark:text-white/90" : "text-gray-400"}`}>{s.name}</span>
                    </label>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-3 gap-3">
                <Field label="Status"><Select opts={["Completed", "Partial", "Revised"]} /></Field>
                <Field label="Pace"><Select opts={["On track", "Behind", "Ahead"]} /></Field>
                <Field label="Time spent"><Select opts={["45 mins", "30 mins", "60 mins"]} /></Field>
              </div>

              <Field label="Notes (optional)">
                <textarea rows={3} defaultValue="Reviewed key concepts with examples and class practice. Students worked on fraction-to-decimal conversions." className="w-full rounded-lg border border-gray-200 bg-transparent px-3 py-2.5 text-sm text-gray-700 focus:border-brand-300 focus:outline-none dark:border-gray-700 dark:text-gray-300" />
              </Field>

              <div className="rounded-xl bg-brand-25 p-3 text-xs text-gray-500 dark:bg-brand-500/10 dark:text-gray-400">
                This coverage will update the syllabus tracker and feed each student&apos;s digital twin.
              </div>
            </div>
          </SectionCard>
        </div>

        {/* Daily student signals */}
        <div className="col-span-12 xl:col-span-7">
          <SectionCard title="2 · Daily Student Signals">
            <div className="mb-4 grid grid-cols-3 gap-3">
              <Signal label="Present" value="28" sub="87%" tone="success" />
              <Signal label="Homework Done" value="24" sub="75%" tone="brand" />
              <Signal label="Engaged" value="23" sub="72%" tone="purple" />
            </div>

            <div className="overflow-x-auto rounded-xl border border-gray-100 dark:border-gray-800">
              <table className="min-w-full text-sm">
                <thead className="bg-gray-50 text-xs text-gray-500 dark:bg-white/[0.03] dark:text-gray-400">
                  <tr>
                    <th className="px-4 py-3 text-left font-medium">Student</th>
                    <th className="px-3 py-3 text-center font-medium">Attendance</th>
                    <th className="px-3 py-3 text-center font-medium">Homework</th>
                    <th className="px-3 py-3 text-center font-medium">Engagement</th>
                    <th className="px-3 py-3 text-center font-medium">Signal</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100 dark:divide-gray-800">
                  {students.map((s, i) => (
                    <tr key={s.id}>
                      <td className="px-4 py-3">
                        <div className="flex items-center gap-2">
                          <Avatar name={s.name} src={s.avatar} size={30} />
                          <span className="text-gray-700 dark:text-gray-300">{s.name}</span>
                        </div>
                      </td>
                      <td className="px-3 py-3 text-center">
                        <Seg active={s.attendance > 80 ? "P" : i % 2 ? "L" : "A"} />
                      </td>
                      <td className="px-3 py-3 text-center">
                        <span className={s.homework > 60 ? "text-success-600" : "text-warning-500"}>{s.homework > 60 ? "Done" : "Missing"}</span>
                      </td>
                      <td className="px-3 py-3 text-center">
                        <span className="text-gray-600 dark:text-gray-300">{s.mastery > 70 ? "Engaged" : "Low"}</span>
                      </td>
                      <td className="px-3 py-3 text-center">
                        {s.risk === "low" ? <Pill tone="success">Good</Pill> : <Pill tone={s.risk === "high" ? "error" : "warning"}>Attention</Pill>}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="mt-3 text-center text-xs text-gray-400">View all 32 students →</p>
          </SectionCard>
        </div>
      </div>
    </div>
  );
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div>
      <label className="mb-1.5 block text-xs font-medium text-gray-500 dark:text-gray-400">{label}</label>
      {children}
    </div>
  );
}
function Select({ opts }: { opts: string[] }) {
  return (
    <select className="w-full rounded-lg border border-gray-200 bg-transparent px-2 py-2.5 text-sm text-gray-700 focus:border-brand-300 focus:outline-none dark:border-gray-700 dark:text-gray-300">
      {opts.map((o) => <option key={o}>{o}</option>)}
    </select>
  );
}
function Signal({ label, value, sub, tone }: { label: string; value: string; sub: string; tone: "success" | "brand" | "purple" }) {
  const bg = { success: "bg-success-50 text-success-600", brand: "bg-brand-50 text-brand-600", purple: "bg-purple-100 text-purple-600" }[tone];
  return (
    <div className="rounded-xl border border-gray-100 p-3 dark:border-gray-800">
      <span className={`inline-flex rounded-lg px-2 py-0.5 text-[11px] font-medium ${bg}`}>{label}</span>
      <p className="mt-2 text-xl font-bold text-gray-800 dark:text-white/90">{value} <span className="text-xs font-normal text-gray-400">{sub}</span></p>
    </div>
  );
}
function Seg({ active }: { active: "P" | "A" | "L" }) {
  const map = { P: "bg-success-500 text-white", A: "bg-error-500 text-white", L: "bg-warning-500 text-white" };
  return (
    <span className="inline-flex gap-1">
      {(["P", "A", "L"] as const).map((x) => (
        <span key={x} className={`flex size-6 items-center justify-center rounded-md text-[11px] font-semibold ${x === active ? map[x] : "bg-gray-100 text-gray-400 dark:bg-gray-800"}`}>{x}</span>
      ))}
    </span>
  );
}
