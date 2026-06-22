"use client";
import { useState } from "react";
import { SectionCard, Pill, Tone } from "@/components/school/ui";
import { Modal } from "@/components/ui/modal";
import { useToast } from "@/components/school/Toast";
import { AI_SUGGESTED_QUESTIONS } from "@/lib/mock";

type Seg = { type: "fact" | "prediction" | "recommendation"; text: string };
type Ev = { label: string; value: string; detail: { k: string; v: string }[] };
type Msg = { role: "user" | "ai"; text?: string; segments?: Seg[]; evidence?: Ev[]; actions?: string[]; followups?: string[]; unavailable?: boolean };

const segTone: Record<Seg["type"], Tone> = { fact: "brand", prediction: "purple", recommendation: "success" };
const segLabel: Record<Seg["type"], string> = { fact: "Observed fact", prediction: "Prediction", recommendation: "Recommendation" };

const SEGMENTS: Seg[] = [
  { type: "fact", text: "Grade 8 is the most at-risk cohort this week — board readiness 66% with coverage 2 topics behind plan." },
  { type: "prediction", text: "On current pace, ~18% of Grade 8 students are projected to fall below the board threshold by term end." },
  { type: "recommendation", text: "Prioritise reteaching Fractions & Word Problems in Grade 8 and assign micro-lesson pathways to the 124 flagged students." },
];
const EVIDENCE: Ev[] = [
  { label: "Grade 8 readiness", value: "66%", detail: [{ k: "Grade 8 A", v: "71%" }, { k: "Grade 8 B", v: "63%" }, { k: "Mock 3 avg", v: "68%" }, { k: "Trend", v: "▼ 3% vs Mock 2" }] },
  { label: "Coverage gap", value: "2 topics", detail: [{ k: "Planned by now", v: "8 / 10" }, { k: "Actually covered", v: "6 / 10" }, { k: "Behind", v: "Mensuration, Ratios" }] },
  { label: "Flagged students", value: "124", detail: [{ k: "High risk", v: "47" }, { k: "Watch", v: "77" }, { k: "Grade 8 share", v: "38" }] },
  { label: "Weakest SLO", value: "Fractions 48%", detail: [{ k: "Students below 60%", v: "38" }, { k: "Linked SLOs", v: "4" }, { k: "Mock accuracy", v: "51%" }] },
];
const ACTIONS = ["Create Grade 8 intervention", "Assign micro-lessons", "Notify Grade 8 teachers"];
const FOLLOWUPS = ["Which Grade 8 students are most at risk?", "Show the recommended micro-lesson plan", "How does this compare to last month?"];
const ACTION_DETAIL: Record<string, string> = {
  "Create Grade 8 intervention": "Open an intervention case for the 124 flagged Grade 8 students, assigned to their coordinators with a 2-week review.",
  "Assign micro-lessons": "Push the Fractions & Word Problems micro-lesson pathways to all 124 flagged students.",
  "Notify Grade 8 teachers": "Send an in-app summary of this analysis to all Grade 8 Math teachers.",
};
const UNAVAILABLE_Q = "what is each student's home wifi speed?";

export default function SchoolBrain() {
  const { show } = useToast();
  const [messages, setMessages] = useState<Msg[]>([
    { role: "ai", text: "Hello! I'm your School Intelligence Brain. Ask me anything about coverage, readiness, risk, wellbeing or teaching quality across the school." },
  ]);
  const [input, setInput] = useState("");
  const [pending, setPending] = useState<string | null>(null);
  const [source, setSource] = useState<Ev | null>(null);
  const [saved, setSaved] = useState<string[]>([]);
  const [activity, setActivity] = useState<{ text: string; when: string }[]>([]);

  const send = (text: string) => {
    if (!text.trim()) return;
    const isUnavailable = text.trim().toLowerCase() === UNAVAILABLE_Q;
    setMessages((m) => [
      ...m,
      { role: "user", text },
      isUnavailable
        ? { role: "ai", unavailable: true, text: "I don't have data on that. The School Brain only reasons over school-held academic, attendance, assessment and wellbeing data — home network details aren't tracked." }
        : { role: "ai", segments: SEGMENTS, evidence: EVIDENCE, actions: ACTIONS, followups: FOLLOWUPS },
    ]);
    setInput("");
  };
  const confirmAction = () => {
    if (pending) { show(`${pending} ✓`); setActivity((a) => [{ text: pending, when: "just now" }, ...a]); }
    setPending(null);
  };
  const toggleSave = (q: string) => setSaved((s) => (s.includes(q) ? s.filter((x) => x !== q) : [...s, q]));

  return (
    <div>
      <div className="mb-6 flex items-center gap-3">
        <span className="flex size-11 items-center justify-center rounded-xl bg-brand-500 text-white">
          <svg className="size-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6"><path d="M8 4a3 3 0 0 0-3 3 3 3 0 0 0-1 5 3 3 0 0 0 2 4 3 3 0 0 0 5 1V5a3 3 0 0 0-3-1Z" /><path d="M16 4a3 3 0 0 1 3 3 3 3 0 0 1 1 5 3 3 0 0 1-2 4 3 3 0 0 1-5 1" /></svg>
        </span>
        <div>
          <h1 className="text-xl font-semibold text-gray-800 dark:text-white/90">AI School Brain</h1>
          <p className="text-sm text-gray-500 dark:text-gray-400">Natural-language access to your school intelligence.</p>
        </div>
        <Pill tone="brand">Beta</Pill>
      </div>

      <div className="grid grid-cols-12 gap-6">
        <div className="col-span-12 xl:col-span-8">
          <div className="flex h-[560px] flex-col rounded-2xl border border-gray-200 bg-white dark:border-gray-800 dark:bg-white/[0.03]">
            <div className="flex-1 space-y-4 overflow-y-auto p-5">
              {messages.map((m, i) => (
                <div key={i} className={`flex ${m.role === "user" ? "justify-end" : "justify-start"}`}>
                  {m.role === "user" ? (
                    <div className="max-w-[80%] rounded-2xl bg-brand-500 px-4 py-3 text-sm text-white">{m.text}</div>
                  ) : (
                    <div className="max-w-[88%] space-y-3">
                      {m.text && <div className={`rounded-2xl border px-4 py-3 text-sm ${m.unavailable ? "border-warning-200 bg-warning-50 text-gray-700 dark:border-warning-500/20 dark:bg-warning-500/10 dark:text-gray-300" : "border-gray-100 bg-gray-50 text-gray-700 dark:border-gray-800 dark:bg-white/[0.03] dark:text-gray-300"}`}>{m.unavailable && <span className="mr-1">⚠</span>}{m.text}</div>}
                      {m.segments && (
                        <div className="space-y-2">
                          {m.segments.map((s, si) => (
                            <div key={si} className="rounded-2xl border border-gray-100 bg-gray-50 px-4 py-3 dark:border-gray-800 dark:bg-white/[0.03]">
                              <Pill tone={segTone[s.type]}>{segLabel[s.type]}</Pill>
                              <p className="mt-1.5 text-sm text-gray-700 dark:text-gray-300">{s.text}</p>
                            </div>
                          ))}
                        </div>
                      )}
                      {m.evidence && (
                        <div className="rounded-xl border border-gray-100 p-3 dark:border-gray-800">
                          <p className="mb-2 text-xs font-medium uppercase text-gray-400">Evidence — click to see the data</p>
                          <div className="grid grid-cols-2 gap-2">
                            {m.evidence.map((e) => (
                              <button key={e.label} onClick={() => setSource(e)} className="rounded-lg bg-gray-50 px-2.5 py-1.5 text-left transition hover:bg-brand-25 dark:bg-white/[0.03] dark:hover:bg-brand-500/10">
                                <p className="text-[11px] text-gray-400">{e.label}</p>
                                <p className="text-sm font-semibold text-gray-800 dark:text-white/90">{e.value} <span className="text-[10px] font-normal text-brand-500">↗</span></p>
                              </button>
                            ))}
                          </div>
                        </div>
                      )}
                      {m.actions && (
                        <div className="flex flex-wrap items-center gap-2">
                          {m.actions.map((a) => (
                            <button key={a} onClick={() => setPending(a)} className="rounded-lg border border-brand-200 px-3 py-1.5 text-xs font-medium text-brand-600 hover:bg-brand-50 dark:border-brand-500/30 dark:text-brand-400 dark:hover:bg-brand-500/10">{a}</button>
                          ))}
                          <button onClick={() => show("Report exported")} className="rounded-lg border border-gray-200 px-3 py-1.5 text-xs font-medium text-gray-600 hover:bg-gray-50 dark:border-gray-700 dark:text-gray-400">↗ Export</button>
                        </div>
                      )}
                      {m.followups && (
                        <div>
                          <p className="mb-1.5 text-[11px] font-medium uppercase text-gray-400">Follow-up</p>
                          <div className="flex flex-wrap gap-1.5">
                            {m.followups.map((f) => (
                              <button key={f} onClick={() => send(f)} className="rounded-full border border-gray-200 px-3 py-1 text-xs text-gray-600 transition hover:border-brand-300 hover:text-brand-500 dark:border-gray-700 dark:text-gray-400">{f}</button>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>
                  )}
                </div>
              ))}
            </div>
            <div className="border-t border-gray-100 p-4 dark:border-gray-800">
              <div className="flex items-center gap-2">
                <input value={input} onChange={(e) => setInput(e.target.value)} onKeyDown={(e) => e.key === "Enter" && send(input)} placeholder="Ask about coverage, readiness, risk…" className="flex-1 rounded-lg border border-gray-200 bg-transparent px-4 py-2.5 text-sm text-gray-700 focus:border-brand-300 focus:outline-none dark:border-gray-700 dark:text-gray-300" />
                <button onClick={() => send(input)} className="rounded-lg bg-brand-500 px-4 py-2.5 text-sm font-medium text-white hover:bg-brand-600">Send</button>
              </div>
            </div>
          </div>
        </div>

        <div className="col-span-12 space-y-6 xl:col-span-4">
          <SectionCard title="Try asking">
            <div className="space-y-2">
              {AI_SUGGESTED_QUESTIONS.map((q) => (
                <div key={q} className="flex items-center gap-1 rounded-xl border border-gray-100 p-2.5 transition hover:border-brand-200 dark:border-gray-800">
                  <button onClick={() => send(q)} className="flex flex-1 items-start gap-2 text-left text-sm text-gray-700 dark:text-gray-300"><span className="text-brand-500">›</span> {q}</button>
                  <button onClick={() => toggleSave(q)} title="Save question" className={`shrink-0 text-sm ${saved.includes(q) ? "text-warning-500" : "text-gray-300 hover:text-gray-400"}`}>{saved.includes(q) ? "★" : "☆"}</button>
                </div>
              ))}
            </div>
          </SectionCard>

          {saved.length > 0 && (
            <SectionCard title="Saved questions">
              <div className="space-y-2">
                {saved.map((q) => (
                  <button key={q} onClick={() => send(q)} className="flex w-full items-start gap-2 rounded-xl border border-gray-100 p-2.5 text-left text-sm text-gray-700 transition hover:border-brand-200 hover:bg-brand-25 dark:border-gray-800 dark:text-gray-300 dark:hover:bg-brand-500/10"><span className="text-warning-500">★</span> {q}</button>
                ))}
              </div>
            </SectionCard>
          )}

          <SectionCard title="Recent AI activity">
            {activity.length === 0 ? (
              <p className="text-sm text-gray-400">Actions you confirm will be logged here.</p>
            ) : (
              <div className="space-y-2">
                {activity.map((a, i) => (
                  <div key={i} className="flex items-center justify-between rounded-xl border border-gray-100 p-2.5 dark:border-gray-800">
                    <span className="flex items-center gap-2 text-sm text-gray-700 dark:text-gray-300"><span className="text-success-500">✓</span> {a.text}</span>
                    <span className="text-xs text-gray-400">{a.when}</span>
                  </div>
                ))}
              </div>
            )}
          </SectionCard>

          <SectionCard title="Grounded in">
            <ul className="space-y-2 text-sm text-gray-600 dark:text-gray-300">
              {["Student digital twins", "Coverage & syllabus tracker", "Assessment & grading data", "Wellbeing & readiness engines"].map((x) => (
                <li key={x} className="flex items-center gap-2"><span className="size-1.5 rounded-full bg-brand-500" /> {x}</li>
              ))}
            </ul>
            <p className="mt-3 flex items-center gap-1.5 rounded-lg bg-gray-50 p-2 text-[11px] text-gray-400 dark:bg-white/[0.03]">
              <Pill tone="brand">Fact</Pill><Pill tone="purple">Prediction</Pill><Pill tone="success">Recommendation</Pill>
            </p>
          </SectionCard>
        </div>
      </div>

      {/* Action confirmation */}
      <Modal isOpen={!!pending} onClose={() => setPending(null)} className="m-4 max-w-md p-6">
        <h3 className="text-lg font-semibold text-gray-800 dark:text-white/90">Confirm action</h3>
        <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">The AI Brain is about to take an action on your school&apos;s data.</p>
        <div className="mt-4 rounded-xl border border-brand-200 bg-brand-25 p-3 dark:border-brand-500/30 dark:bg-brand-500/10">
          <p className="text-sm font-medium text-gray-800 dark:text-white/90">{pending}</p>
          <p className="mt-1 text-xs text-gray-500 dark:text-gray-400">{pending ? ACTION_DETAIL[pending] ?? "This will run the selected action." : ""}</p>
        </div>
        <div className="mt-6 flex justify-end gap-2">
          <button onClick={() => setPending(null)} className="rounded-lg border border-gray-200 px-4 py-2.5 text-sm font-medium text-gray-700 hover:bg-gray-50 dark:border-gray-700 dark:text-gray-300">Cancel</button>
          <button onClick={confirmAction} className="rounded-lg bg-brand-500 px-5 py-2.5 text-sm font-medium text-white hover:bg-brand-600">Confirm &amp; run</button>
        </div>
      </Modal>

      {/* Source drawer */}
      <Modal isOpen={!!source} onClose={() => setSource(null)} className="m-4 max-w-md p-6">
        {source && (
          <>
            <p className="text-xs font-medium uppercase text-gray-400">Source data</p>
            <h3 className="text-lg font-semibold text-gray-800 dark:text-white/90">{source.label} — {source.value}</h3>
            <div className="mt-4 space-y-2">
              {source.detail.map((d) => (
                <div key={d.k} className="flex items-center justify-between rounded-xl border border-gray-100 p-3 dark:border-gray-800">
                  <span className="text-sm text-gray-600 dark:text-gray-300">{d.k}</span>
                  <span className="text-sm font-semibold text-gray-800 dark:text-white/90">{d.v}</span>
                </div>
              ))}
            </div>
            <p className="mt-3 text-xs text-gray-400">Pulled live from the readiness &amp; assessment engines · updated today.</p>
          </>
        )}
      </Modal>
    </div>
  );
}
