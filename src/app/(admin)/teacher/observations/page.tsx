"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { PageHeader, SectionCard, Avatar, Pill } from "@/components/school/ui";
import { useToast } from "@/components/school/Toast";
import { InterventionDialog } from "@/components/school/InterventionDialog";
import { OBSERVATION_FLAGS, STUDENTS } from "@/lib/mock";

const SUGGESTIONS: Record<string, string[]> = {
  "Confidence Issues": ["Pair with a peer mentor for low-stakes practice", "Start lessons with a quick win to build momentum", "Share specific positive feedback with parents"],
  "Learning Challenges": ["Assign a foundational micro-lesson pathway", "Break tasks into smaller scaffolded steps", "Schedule a 1:1 check-in this week"],
  "Attention Concerns": ["Seat nearer the front; use active-recall prompts", "Shorten task chunks with movement breaks", "Flag for counselor if pattern persists"],
  "Social Adjustment": ["Structured group roles to build belonging", "Buddy system for collaborative tasks", "Loop in parents on social progress"],
};

export default function ObservationsPage() {
  const { show } = useToast();
  const router = useRouter();
  const [student, setStudent] = useState(STUDENTS[2].id); // Fatima
  const [flags, setFlags] = useState<string[]>(["Confidence Issues"]);
  const [dialogOpen, setDialogOpen] = useState(false);

  const toggle = (f: string) => setFlags((p) => (p.includes(f) ? p.filter((x) => x !== f) : [...p, f]));
  const suggestions = flags.flatMap((f) => SUGGESTIONS[f] ?? []);
  const chosen = STUDENTS.find((s) => s.id === student)!;

  return (
    <div>
      <PageHeader title="Teacher Observation Engine" subtitle="Flag what you notice — AI suggests intervention plans, support activities and parent involvement." />

      <div className="grid grid-cols-12 gap-6">
        <div className="col-span-12 xl:col-span-5">
          <SectionCard title="Record an Observation">
            <div className="space-y-5">
              <div>
                <label className="mb-1.5 block text-xs font-medium text-gray-500 dark:text-gray-400">Student</label>
                <select value={student} onChange={(e) => setStudent(e.target.value)} className="w-full rounded-lg border border-gray-200 bg-transparent px-3 py-2.5 text-sm text-gray-700 focus:border-brand-300 focus:outline-none dark:border-gray-700 dark:text-gray-300">
                  {STUDENTS.map((s) => <option key={s.id} value={s.id}>{s.name}</option>)}
                </select>
              </div>

              <div>
                <p className="mb-2 text-sm font-medium text-gray-700 dark:text-gray-300">What did you observe?</p>
                <div className="space-y-2">
                  {OBSERVATION_FLAGS.map((f) => (
                    <label key={f.label} className={`flex cursor-pointer items-start gap-3 rounded-xl border p-3 transition ${
                      flags.includes(f.label) ? "border-brand-300 bg-brand-25 dark:border-brand-500/40 dark:bg-brand-500/10" : "border-gray-100 dark:border-gray-800"
                    }`}>
                      <input type="checkbox" checked={flags.includes(f.label)} onChange={() => toggle(f.label)} className="mt-0.5 size-4 rounded border-gray-300 text-brand-500 focus:ring-brand-500" />
                      <span>
                        <span className="block text-sm font-medium text-gray-800 dark:text-white/90">{f.label}</span>
                        <span className="block text-xs text-gray-500 dark:text-gray-400">{f.desc}</span>
                      </span>
                    </label>
                  ))}
                </div>
              </div>

              <textarea rows={3} placeholder="Add a note (optional)…" className="w-full rounded-lg border border-gray-200 bg-transparent px-3 py-2.5 text-sm text-gray-700 focus:border-brand-300 focus:outline-none dark:border-gray-700 dark:text-gray-300" />

              <button onClick={() => show(`Observation saved for ${chosen.name.split(" ")[0]}`)} className="w-full rounded-lg bg-brand-500 px-4 py-2.5 text-sm font-medium text-white hover:bg-brand-600">Save Observation</button>
            </div>
          </SectionCard>
        </div>

        <div className="col-span-12 space-y-6 xl:col-span-7">
          <SectionCard title="AI Suggested Support" action={<Pill tone="brand">For {chosen.name.split(" ")[0]}</Pill>}>
            {flags.length ? (
              <div className="space-y-2">
                {suggestions.map((s, i) => (
                  <div key={i} className="flex items-start gap-3 rounded-xl border border-gray-100 p-3 dark:border-gray-800">
                    <span className="flex size-7 shrink-0 items-center justify-center rounded-lg bg-brand-50 text-xs font-semibold text-brand-600 dark:bg-brand-500/15 dark:text-brand-400">{i + 1}</span>
                    <span className="text-sm text-gray-700 dark:text-gray-300">{s}</span>
                  </div>
                ))}
                <div className="mt-3 flex gap-2">
                  <button onClick={() => setDialogOpen(true)} className="flex-1 rounded-lg bg-brand-500 px-4 py-2.5 text-sm font-medium text-white hover:bg-brand-600">Create Intervention Plan</button>
                  <button onClick={() => { show("Opening message to parent"); router.push("/teacher/messages"); }} className="flex-1 rounded-lg border border-gray-200 px-4 py-2.5 text-sm font-medium text-gray-700 hover:bg-gray-50 dark:border-gray-700 dark:text-gray-300">Involve Parent</button>
                </div>
              </div>
            ) : (
              <p className="text-sm text-gray-400">Select one or more observations to see AI-suggested support.</p>
            )}
          </SectionCard>

          <SectionCard title="Recent Observations">
            <div className="space-y-3">
              {[
                { s: STUDENTS[5], flag: "Attention Concerns", when: "Today" },
                { s: STUDENTS[2], flag: "Confidence Issues", when: "Yesterday" },
                { s: STUDENTS[8], flag: "Learning Challenges", when: "2 days ago" },
              ].map((o, i) => (
                <div key={i} className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <Avatar name={o.s.name} src={o.s.avatar} size={32} />
                    <div>
                      <p className="text-sm font-medium text-gray-800 dark:text-white/90">{o.s.name}</p>
                      <p className="text-xs text-gray-400">{o.flag}</p>
                    </div>
                  </div>
                  <span className="text-xs text-gray-400">{o.when}</span>
                </div>
              ))}
            </div>
          </SectionCard>
        </div>
      </div>

      <InterventionDialog
        open={dialogOpen}
        onClose={() => setDialogOpen(false)}
        student={chosen.name}
        risk={chosen.risk === "low" ? "watch" : chosen.risk}
        reason={flags.length ? `Observed: ${flags.join(", ")}` : "Classroom observation"}
        suggested={suggestions.length ? suggestions : ["Assign micro-lessons + targeted practice"]}
      />
    </div>
  );
}
