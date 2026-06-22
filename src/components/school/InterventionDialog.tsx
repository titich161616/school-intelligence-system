"use client";
import { useState } from "react";
import { Modal } from "@/components/ui/modal";
import { useInterventions } from "@/components/school/InterventionsStore";
import { useActivity } from "@/components/school/ActivityStore";
import { useToast } from "@/components/school/Toast";

const inputCls =
  "w-full rounded-lg border border-gray-200 bg-transparent px-3 py-2.5 text-sm text-gray-700 focus:border-brand-300 focus:outline-none dark:border-gray-700 dark:text-gray-300";

export function InterventionDialog({
  open,
  onClose,
  student,
  risk = "watch",
  reason = "",
  suggested = [],
}: {
  open: boolean;
  onClose: () => void;
  student: string;
  risk?: string;
  reason?: string;
  suggested?: string[];
}) {
  const { add } = useInterventions();
  const { log } = useActivity();
  const { show } = useToast();
  const [riskState, setRisk] = useState(risk);
  const [owner, setOwner] = useState("Ms. Ayesha");
  const [plan, setPlan] = useState(suggested[0] ?? "Assign micro-lessons + targeted practice");
  const [reasonState, setReason] = useState(reason || "Flagged for additional support");
  const [tier, setTier] = useState("Tier 2 — Targeted");
  const [due, setDue] = useState("");
  const [measure, setMeasure] = useState("Reach 70% mastery on flagged topics");

  const save = () => {
    const dueLabel = due ? new Date(due).toLocaleDateString("en-US", { month: "short", day: "numeric" }) : "2 weeks";
    add({ student, risk: riskState, reason: reasonState, action: `${plan} · ${tier.split(" — ")[0]} · review by ${dueLabel}`, owner, status: "Open" });
    log({ teacher: owner, type: "intervention", action: `Created intervention plan — ${student} (${tier.split(" — ")[0]})` });
    show(`Intervention plan created for ${student.split(" ")[0]} — sent to the Coordinator`);
    onClose();
  };

  return (
    <Modal isOpen={open} onClose={onClose} className="m-4 max-w-lg p-6">
      <h3 className="text-lg font-semibold text-gray-800 dark:text-white/90">Create Intervention Plan</h3>
      <p className="mb-4 text-sm text-gray-500 dark:text-gray-400">For {student} · tracked in the Coordinator&apos;s Intervention Center</p>

      <div className="space-y-4">
        <div>
          <label className="mb-1.5 block text-xs font-medium text-gray-500 dark:text-gray-400">Risk level</label>
          <select value={riskState} onChange={(e) => setRisk(e.target.value)} className={inputCls}>
            <option value="high">High</option>
            <option value="watch">Watch</option>
          </select>
        </div>
        <div>
          <label className="mb-1.5 block text-xs font-medium text-gray-500 dark:text-gray-400">Reason</label>
          <input value={reasonState} onChange={(e) => setReason(e.target.value)} className={inputCls} />
        </div>
        <div>
          <label className="mb-1.5 block text-xs font-medium text-gray-500 dark:text-gray-400">Recommended action</label>
          <textarea value={plan} onChange={(e) => setPlan(e.target.value)} rows={2} className={inputCls} />
          {suggested.length > 1 && (
            <div className="mt-2 flex flex-wrap gap-1.5">
              {suggested.map((s) => (
                <button key={s} onClick={() => setPlan(s)} className="rounded-full border border-gray-200 px-2.5 py-1 text-xs text-gray-600 hover:border-brand-300 hover:text-brand-500 dark:border-gray-700 dark:text-gray-400">{s}</button>
              ))}
            </div>
          )}
        </div>
        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="mb-1.5 block text-xs font-medium text-gray-500 dark:text-gray-400">Support tier</label>
            <select value={tier} onChange={(e) => setTier(e.target.value)} className={inputCls}>
              <option>Tier 1 — Classroom</option><option>Tier 2 — Targeted</option><option>Tier 3 — Intensive</option>
            </select>
          </div>
          <div>
            <label className="mb-1.5 block text-xs font-medium text-gray-500 dark:text-gray-400">Owner</label>
            <input value={owner} onChange={(e) => setOwner(e.target.value)} className={inputCls} />
          </div>
        </div>
        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="mb-1.5 block text-xs font-medium text-gray-500 dark:text-gray-400">Review by</label>
            <input type="date" value={due} onChange={(e) => setDue(e.target.value)} className={inputCls} />
          </div>
          <div>
            <label className="mb-1.5 block text-xs font-medium text-gray-500 dark:text-gray-400">Success measure</label>
            <input value={measure} onChange={(e) => setMeasure(e.target.value)} className={inputCls} />
          </div>
        </div>
      </div>

      <div className="mt-6 flex justify-end gap-2">
        <button onClick={onClose} className="rounded-lg border border-gray-200 px-4 py-2.5 text-sm font-medium text-gray-700 hover:bg-gray-50 dark:border-gray-700 dark:text-gray-300">Cancel</button>
        <button onClick={save} className="rounded-lg bg-brand-500 px-5 py-2.5 text-sm font-medium text-white hover:bg-brand-600">Create Plan</button>
      </div>
    </Modal>
  );
}

export function CreateInterventionButton({
  student,
  risk,
  reason,
  suggested,
  className = "rounded-lg bg-brand-500 px-4 py-2.5 text-sm font-medium text-white hover:bg-brand-600",
  label = "Create Intervention",
}: {
  student: string;
  risk?: string;
  reason?: string;
  suggested?: string[];
  className?: string;
  label?: string;
}) {
  const [open, setOpen] = useState(false);
  return (
    <>
      <button onClick={() => setOpen(true)} className={className}>{label}</button>
      <InterventionDialog open={open} onClose={() => setOpen(false)} student={student} risk={risk} reason={reason} suggested={suggested} />
    </>
  );
}
