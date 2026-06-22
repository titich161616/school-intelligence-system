"use client";
import { useState } from "react";
import { PageHeader, SectionCard, ProgressBar, Pill, Tone } from "@/components/school/ui";
import { ActionButton, useToast } from "@/components/school/Toast";
import { Modal } from "@/components/ui/modal";
import { CURRICULUM, SLO_GOALS, CONTENT_BANK } from "@/lib/mock";

const TABS = ["Curriculum & Books", "SLO Goals", "Content & Rubrics"] as const;
const statusTone: Record<string, Tone> = { approved: "success", pending: "warning", draft: "light" };
const selCls = "w-full rounded-lg border border-gray-200 bg-transparent px-3 py-2.5 text-sm text-gray-700 focus:border-brand-300 focus:outline-none dark:border-gray-700 dark:text-gray-300";

const unitsFor = (book: string, n: number) =>
  Array.from({ length: n }, (_, i) => `Unit ${i + 1} — ${["Number & Place Value", "Fractions & Decimals", "Ratio & Proportion", "Algebra Basics", "Geometry", "Measurement", "Data & Probability", "Mensuration"][i % 8]}`);

export default function CurriculumPage() {
  const { show } = useToast();
  const [tab, setTab] = useState<(typeof TABS)[number]>("Curriculum & Books");
  const [addOpen, setAddOpen] = useState(false);
  const [unitsBook, setUnitsBook] = useState<(typeof CURRICULUM)[number] | null>(null);
  const [slo, setSlo] = useState<(typeof SLO_GOALS)[number] | null>(null);
  const [approvedBooks, setApprovedBooks] = useState<Set<string>>(new Set(CURRICULUM.filter((c) => c.approved).map((c) => c.book)));
  const [approvedContent, setApprovedContent] = useState<Set<string>>(new Set(CONTENT_BANK.filter((c) => c.status === "approved").map((c) => c.title)));

  // add form
  const [fType, setFType] = useState("Book");
  const [fName, setFName] = useState("");
  const [fGrade, setFGrade] = useState("6");
  const [fSubject, setFSubject] = useState("Mathematics");

  const saveAdd = () => {
    if (!fName.trim()) { show("Enter a name first", "error"); return; }
    show(`${fType} “${fName}” added to ${fSubject} Grade ${fGrade}`);
    setAddOpen(false); setFName("");
  };

  return (
    <div>
      <PageHeader
        title="Curriculum & SLOs"
        subtitle="The foundation — approved books and SLO goals become structured academic assets."
        actions={<button onClick={() => setAddOpen(true)} className="rounded-lg bg-brand-500 px-4 py-2.5 text-sm font-medium text-white hover:bg-brand-600">+ Add</button>}
      />

      <div className="mb-6 inline-flex flex-wrap rounded-xl border border-gray-200 bg-white p-1 dark:border-gray-800 dark:bg-white/[0.03]">
        {TABS.map((t) => (
          <button key={t} onClick={() => setTab(t)} className={`rounded-lg px-4 py-2 text-sm font-medium transition ${tab === t ? "bg-brand-500 text-white" : "text-gray-500 hover:text-gray-700 dark:text-gray-400"}`}>{t}</button>
        ))}
      </div>

      {tab === "Curriculum & Books" && (
        <SectionCard title="Approved Books & Units">
          <div className="space-y-3">
            {CURRICULUM.map((c) => {
              const approved = approvedBooks.has(c.book);
              return (
                <div key={c.book} className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-gray-100 p-4 dark:border-gray-800">
                  <div>
                    <p className="font-medium text-gray-800 dark:text-white/90">{c.book}</p>
                    <p className="text-xs text-gray-400">Grade {c.grade} {c.subject} · {c.units} units mapped</p>
                  </div>
                  <div className="flex items-center gap-2">
                    {approved ? <Pill tone="success">Approved</Pill> : <Pill tone="warning">Pending approval</Pill>}
                    <button onClick={() => setUnitsBook(c)} className="rounded-lg border border-gray-200 px-3 py-1.5 text-xs font-medium text-gray-700 hover:bg-gray-50 dark:border-gray-700 dark:text-gray-300">View units</button>
                    {!approved && (
                      <button onClick={() => { setApprovedBooks((p) => new Set(p).add(c.book)); show(`${c.book} approved`); }} className="rounded-lg bg-brand-500 px-3 py-1.5 text-xs font-medium text-white hover:bg-brand-600">Approve</button>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </SectionCard>
      )}

      {tab === "SLO Goals" && (
        <SectionCard title="Student Learning Outcomes (SLOs)">
          <div className="overflow-x-auto rounded-xl border border-gray-100 dark:border-gray-800">
            <table className="min-w-full text-sm">
              <thead className="bg-gray-50 text-xs text-gray-500 dark:bg-white/[0.03] dark:text-gray-400">
                <tr>
                  <th className="px-4 py-3 text-left font-medium">Code</th>
                  <th className="px-4 py-3 text-left font-medium">Learning Outcome</th>
                  <th className="px-4 py-3 text-left font-medium">Subject</th>
                  <th className="px-4 py-3 text-left font-medium">Mastery</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100 dark:divide-gray-800">
                {SLO_GOALS.map((s) => (
                  <tr key={s.code} onClick={() => setSlo(s)} className="cursor-pointer hover:bg-gray-50 dark:hover:bg-white/[0.02]">
                    <td className="px-4 py-3.5 font-medium text-brand-500">{s.code}</td>
                    <td className="px-4 py-3.5 text-gray-700 dark:text-gray-300">{s.text}</td>
                    <td className="px-4 py-3.5 text-gray-500 dark:text-gray-400">Gr {s.grade} {s.subject}</td>
                    <td className="px-4 py-3.5">
                      {s.mastery === 0 ? <span className="text-xs text-gray-400">Not started</span> : <div className="flex items-center gap-2"><ProgressBar className="w-24" value={s.mastery} tone={s.mastery >= 75 ? "success" : s.mastery >= 55 ? "warning" : "error"} /><span className="text-xs text-gray-500">{s.mastery}%</span></div>}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </SectionCard>
      )}

      {tab === "Content & Rubrics" && (
        <SectionCard title="Content, Rubrics & Lesson Assets — Approval Bank">
          <div className="space-y-2">
            {CONTENT_BANK.map((c) => {
              const approved = approvedContent.has(c.title);
              return (
                <div key={c.title} className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-gray-100 p-3 dark:border-gray-800">
                  <div className="flex items-center gap-3">
                    <Pill tone="brand">{c.type}</Pill>
                    <div>
                      <p className="text-sm font-medium text-gray-800 dark:text-white/90">{c.title}</p>
                      <p className="text-xs text-gray-400">{c.subject} · {c.owner}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <Pill tone={approved ? "success" : statusTone[c.status]}>{approved ? "Approved" : c.status[0].toUpperCase() + c.status.slice(1)}</Pill>
                    {!approved && <button onClick={() => { setApprovedContent((p) => new Set(p).add(c.title)); show(`${c.title} approved`); }} className="rounded-lg bg-brand-500 px-3 py-1.5 text-xs font-medium text-white hover:bg-brand-600">Approve</button>}
                  </div>
                </div>
              );
            })}
          </div>
        </SectionCard>
      )}

      {/* Add modal */}
      <Modal isOpen={addOpen} onClose={() => setAddOpen(false)} className="m-4 max-w-lg p-6">
        <h3 className="text-lg font-semibold text-gray-800 dark:text-white/90">Add to Curriculum</h3>
        <p className="mt-0.5 text-sm text-gray-400">Register a new book, SLO set, or content asset.</p>
        <div className="mt-5 space-y-4">
          <div><label className="mb-1.5 block text-xs font-medium text-gray-500 dark:text-gray-400">Type</label>
            <select value={fType} onChange={(e) => setFType(e.target.value)} className={selCls}>{["Book", "SLO Set", "Rubric", "Lesson Asset"].map((t) => <option key={t}>{t}</option>)}</select></div>
          <div><label className="mb-1.5 block text-xs font-medium text-gray-500 dark:text-gray-400">Name</label>
            <input value={fName} onChange={(e) => setFName(e.target.value)} placeholder="e.g. Oxford New Syllabus Maths D1" className={selCls} /></div>
          <div className="grid grid-cols-2 gap-4">
            <div><label className="mb-1.5 block text-xs font-medium text-gray-500 dark:text-gray-400">Grade</label>
              <select value={fGrade} onChange={(e) => setFGrade(e.target.value)} className={selCls}>{["6", "7", "8", "9", "10"].map((g) => <option key={g}>{g}</option>)}</select></div>
            <div><label className="mb-1.5 block text-xs font-medium text-gray-500 dark:text-gray-400">Subject</label>
              <select value={fSubject} onChange={(e) => setFSubject(e.target.value)} className={selCls}>{["Mathematics", "Science", "English", "Social Studies"].map((s) => <option key={s}>{s}</option>)}</select></div>
          </div>
        </div>
        <div className="mt-6 flex justify-end gap-2">
          <button onClick={() => setAddOpen(false)} className="rounded-lg border border-gray-200 px-4 py-2.5 text-sm font-medium text-gray-700 hover:bg-gray-50 dark:border-gray-700 dark:text-gray-300">Cancel</button>
          <button onClick={saveAdd} className="rounded-lg bg-brand-500 px-4 py-2.5 text-sm font-medium text-white hover:bg-brand-600">Add to Curriculum</button>
        </div>
      </Modal>

      {/* SLO detail drawer */}
      <Modal isOpen={!!slo} onClose={() => setSlo(null)} className="m-4 max-w-lg p-6">
        {slo && (
          <>
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="text-xs font-medium uppercase text-gray-400">{slo.code} · Gr {slo.grade} {slo.subject}</p>
                <h3 className="text-lg font-semibold text-gray-800 dark:text-white/90">{slo.text}</h3>
              </div>
              {slo.mastery === 0 ? <Pill tone="light">Not started</Pill> : <Pill tone={slo.mastery >= 75 ? "success" : slo.mastery >= 55 ? "warning" : "error"}>{slo.mastery}% mastery</Pill>}
            </div>

            <div className="mt-4 grid grid-cols-3 gap-3">
              <div className="rounded-xl border border-gray-100 p-3 text-center dark:border-gray-800"><p className="text-lg font-bold text-gray-800 dark:text-white/90">3</p><p className="text-xs text-gray-400">Lessons</p></div>
              <div className="rounded-xl border border-gray-100 p-3 text-center dark:border-gray-800"><p className="text-lg font-bold text-gray-800 dark:text-white/90">5</p><p className="text-xs text-gray-400">Assessments</p></div>
              <div className="rounded-xl border border-gray-100 p-3 text-center dark:border-gray-800"><p className="text-lg font-bold text-error-500">{slo.mastery === 0 ? "—" : Math.round((100 - slo.mastery) / 4)}</p><p className="text-xs text-gray-400">Weak students</p></div>
            </div>

            <p className="mb-2 mt-4 text-xs font-medium uppercase text-gray-400">Linked content</p>
            <div className="space-y-1.5">
              {[`${slo.text} — micro-lesson`, `${slo.subject} practice set`, `Chapter quiz mapped to ${slo.code}`].map((x) => (
                <div key={x} className="flex items-center justify-between rounded-lg border border-gray-100 px-3 py-2 text-sm dark:border-gray-800">
                  <span className="text-gray-700 dark:text-gray-300">{x}</span><span className="text-xs text-brand-500">Mapped ✓</span>
                </div>
              ))}
            </div>
            <div className="mt-5 flex justify-end gap-2">
              <button onClick={() => setSlo(null)} className="rounded-lg border border-gray-200 px-4 py-2.5 text-sm font-medium text-gray-700 hover:bg-gray-50 dark:border-gray-700 dark:text-gray-300">Close</button>
              <ActionButton toast={`Practice assigned for ${slo.code}`} className="rounded-lg bg-brand-500 px-4 py-2.5 text-sm font-medium text-white hover:bg-brand-600">Assign practice</ActionButton>
            </div>
          </>
        )}
      </Modal>

      {/* View units modal */}
      <Modal isOpen={!!unitsBook} onClose={() => setUnitsBook(null)} className="m-4 max-w-lg p-6">
        {unitsBook && (
          <>
            <h3 className="text-lg font-semibold text-gray-800 dark:text-white/90">{unitsBook.book}</h3>
            <p className="mt-0.5 text-sm text-gray-400">Grade {unitsBook.grade} {unitsBook.subject} · {unitsBook.units} units</p>
            <div className="mt-4 max-h-80 space-y-2 overflow-y-auto">
              {unitsFor(unitsBook.book, unitsBook.units).map((u, i) => (
                <div key={i} className="flex items-center justify-between rounded-xl border border-gray-100 p-3 dark:border-gray-800">
                  <span className="text-sm text-gray-700 dark:text-gray-300">{u}</span>
                  <Pill tone={i < unitsBook.units - 2 ? "success" : "warning"}>{i < unitsBook.units - 2 ? "Mapped" : "Pending"}</Pill>
                </div>
              ))}
            </div>
            <div className="mt-5 flex justify-end">
              <ActionButton toast={`${unitsBook.book} units synced to SLOs`} className="rounded-lg bg-brand-500 px-4 py-2.5 text-sm font-medium text-white hover:bg-brand-600">Sync units → SLOs</ActionButton>
            </div>
          </>
        )}
      </Modal>
    </div>
  );
}
