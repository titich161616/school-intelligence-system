"use client";
import { useState } from "react";
import { SectionCard, Pill } from "@/components/school/ui";
import { Modal } from "@/components/ui/modal";
import { useToast } from "@/components/school/Toast";
import { AI_SUGGESTED_QUESTIONS } from "@/lib/mock";

type Msg = { role: "user" | "ai"; text: string; evidence?: { label: string; value: string }[]; actions?: string[]; followups?: string[] };

const FOLLOWUPS = ["Which Grade 8 students are most at risk?", "Show the recommended micro-lesson plan", "How does this compare to last month?"];
const ACTION_DETAIL: Record<string, string> = {
  "Create Grade 8 intervention": "Open an intervention case for the 124 flagged Grade 8 students, assigned to their coordinators with a 2-week review.",
  "Assign micro-lessons": "Push the Fractions & Word Problems micro-lesson pathways to all 124 flagged students.",
  "Notify Grade 8 teachers": "Send an in-app summary of this analysis to all Grade 8 Math teachers.",
};

const ANSWER =
  "Based on this week's signals: Grade 8 is the most at-risk cohort (readiness 66%, coverage behind by 2 topics). Fractions and Word Problems are the weakest areas school-wide. I'd prioritise reteaching in Grade 8 Math and assigning micro-lesson pathways to the 124 flagged students.";
const EVIDENCE = [
  { label: "Grade 8 readiness", value: "66%" },
  { label: "Coverage gap", value: "2 topics" },
  { label: "Flagged students", value: "124" },
  { label: "Weakest SLO", value: "Fractions 48%" },
];
const ACTIONS = ["Create Grade 8 intervention", "Assign micro-lessons", "Notify Grade 8 teachers"];

export default function SchoolBrain() {
  const { show } = useToast();
  const [messages, setMessages] = useState<Msg[]>([
    { role: "ai", text: "Hello! I'm your School Intelligence Brain. Ask me anything about coverage, readiness, risk, wellbeing or teaching quality across the school." },
  ]);
  const [input, setInput] = useState("");
  const [pending, setPending] = useState<string | null>(null);

  const send = (text: string) => {
    if (!text.trim()) return;
    setMessages((m) => [...m, { role: "user", text }, { role: "ai", text: ANSWER, evidence: EVIDENCE, actions: ACTIONS, followups: FOLLOWUPS }]);
    setInput("");
  };
  const confirmAction = () => { if (pending) show(`${pending} ✓`); setPending(null); };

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
                    <div className="max-w-[85%] space-y-3">
                      <div className="rounded-2xl border border-gray-100 bg-gray-50 px-4 py-3 text-sm text-gray-700 dark:border-gray-800 dark:bg-white/[0.03] dark:text-gray-300">{m.text}</div>
                      {m.evidence && (
                        <div className="rounded-xl border border-gray-100 p-3 dark:border-gray-800">
                          <p className="mb-2 text-xs font-medium uppercase text-gray-400">Evidence</p>
                          <div className="grid grid-cols-2 gap-2">
                            {m.evidence.map((e) => (
                              <div key={e.label} className="rounded-lg bg-gray-50 px-2.5 py-1.5 dark:bg-white/[0.03]">
                                <p className="text-[11px] text-gray-400">{e.label}</p>
                                <p className="text-sm font-semibold text-gray-800 dark:text-white/90">{e.value}</p>
                              </div>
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
                <input
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={(e) => e.key === "Enter" && send(input)}
                  placeholder="Ask about coverage, readiness, risk…"
                  className="flex-1 rounded-lg border border-gray-200 bg-transparent px-4 py-2.5 text-sm text-gray-700 focus:border-brand-300 focus:outline-none dark:border-gray-700 dark:text-gray-300"
                />
                <button onClick={() => send(input)} className="rounded-lg bg-brand-500 px-4 py-2.5 text-sm font-medium text-white hover:bg-brand-600">Send</button>
              </div>
            </div>
          </div>
        </div>

        <div className="col-span-12 space-y-6 xl:col-span-4">
          <SectionCard title="Try asking">
            <div className="space-y-2">
              {AI_SUGGESTED_QUESTIONS.map((q) => (
                <button key={q} onClick={() => send(q)} className="flex w-full items-start gap-2 rounded-xl border border-gray-100 p-3 text-left text-sm text-gray-700 transition hover:border-brand-200 hover:bg-brand-25 dark:border-gray-800 dark:text-gray-300 dark:hover:bg-brand-500/10">
                  <span className="text-brand-500">›</span> {q}
                </button>
              ))}
            </div>
          </SectionCard>
          <SectionCard title="Grounded in">
            <ul className="space-y-2 text-sm text-gray-600 dark:text-gray-300">
              {["Student digital twins", "Coverage & syllabus tracker", "Assessment & grading data", "Wellbeing & readiness engines"].map((x) => (
                <li key={x} className="flex items-center gap-2"><span className="size-1.5 rounded-full bg-brand-500" /> {x}</li>
              ))}
            </ul>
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
    </div>
  );
}
