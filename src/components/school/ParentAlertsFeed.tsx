"use client";
import { useState } from "react";
import { SectionCard, Pill, Tone } from "@/components/school/ui";
import { Modal } from "@/components/ui/modal";
import { useToast } from "@/components/school/Toast";

type Alert = { id: string; icon: string; title: string; body: string; when: string; tone: Tone; priority: "High" | "Normal" | "Info"; detail: string };
const ALERTS: Alert[] = [
  { id: "1", icon: "⚠", title: "Fractions falling behind", body: "Below 50% on the last two Fractions quizzes.", when: "Today", tone: "error", priority: "High", detail: "Ayesha scored 47% and 49% on the last two Fractions quizzes. Her teacher has assigned a 12-minute micro-lesson and recommends 15 minutes of home practice on 3 evenings this week." },
  { id: "2", icon: "⭐", title: "Quiz result available", body: "Math Quiz — Fractions · Score 74%.", when: "6h ago", tone: "purple", priority: "Normal", detail: "Ayesha scored 74% on the Fractions quiz — slightly above the class average of 71%. Strong on equivalent fractions; needs work on word problems." },
  { id: "3", icon: "💬", title: "Teacher note from Ms. Ayesha", body: "“Great curiosity in class discussions.”", when: "1d ago", tone: "success", priority: "Info", detail: "“Ayesha shows great curiosity in class discussions and is always eager to learn. Keep up the excellent work!” — Ms. Ayesha" },
  { id: "4", icon: "📝", title: "Homework missing", body: "Decimals worksheet (page 24) not submitted.", when: "3d ago", tone: "warning", priority: "High", detail: "The Decimals worksheet on page 24 was not submitted on time. Please help Ayesha complete and submit it before Friday." },
  { id: "5", icon: "📅", title: "Upcoming event", body: "Science Fair on Friday, 24 May.", when: "2d ago", tone: "brand", priority: "Info", detail: "The school Science Fair is on Friday, 24 May at 10:00 AM in the main hall. Parents are welcome to attend." },
];
const prioTone: Record<string, Tone> = { High: "error", Normal: "brand", Info: "light" };

export default function ParentAlertsFeed() {
  const { show } = useToast();
  const [open, setOpen] = useState<Alert | null>(null);
  const [acked, setAcked] = useState<Set<string>>(new Set());
  const [prefs, setPrefs] = useState(false);
  const [ptm, setPtm] = useState(false);
  const ack = (id: string) => setAcked((p) => new Set(p).add(id));
  const inputCls = "w-full rounded-lg border border-gray-200 bg-transparent px-3 py-2.5 text-sm text-gray-700 focus:border-brand-300 focus:outline-none dark:border-gray-700 dark:text-gray-300";

  return (
    <SectionCard
      title="Recent Updates"
      action={
        <div className="flex gap-2">
          <button onClick={() => setPrefs(true)} className="rounded-lg border border-gray-200 px-3 py-1.5 text-xs font-medium text-gray-600 hover:bg-gray-50 dark:border-gray-700 dark:text-gray-300">Preferences</button>
          <button onClick={() => setPtm(true)} className="rounded-lg bg-brand-500 px-3 py-1.5 text-xs font-medium text-white hover:bg-brand-600">Book meeting</button>
        </div>
      }
    >
      <div className="space-y-2">
        {ALERTS.map((a) => (
          <div key={a.id} className={`flex items-start gap-4 rounded-xl border p-4 ${acked.has(a.id) ? "border-gray-100 opacity-60 dark:border-gray-800" : "border-gray-100 dark:border-gray-800"}`}>
            <span className={`flex size-10 shrink-0 items-center justify-center rounded-xl text-lg ${a.tone === "error" ? "bg-error-50" : a.tone === "success" ? "bg-success-50" : a.tone === "warning" ? "bg-warning-50" : a.tone === "purple" ? "bg-purple-100" : "bg-brand-50"}`}>{a.icon}</span>
            <div className="flex-1">
              <div className="flex flex-wrap items-center gap-2">
                <button onClick={() => setOpen(a)} className="font-medium text-gray-800 hover:text-brand-500 dark:text-white/90">{a.title}</button>
                <Pill tone={prioTone[a.priority]}>{a.priority}</Pill>
                <span className="ml-auto text-xs text-gray-400">{a.when}</span>
              </div>
              <p className="mt-0.5 text-sm text-gray-500 dark:text-gray-400">{a.body}</p>
              <div className="mt-2 flex gap-3 text-xs">
                <button onClick={() => setOpen(a)} className="font-medium text-brand-500">View details</button>
                {acked.has(a.id) ? <span className="text-success-600">✓ Acknowledged</span> : <button onClick={() => ack(a.id)} className="font-medium text-gray-500 hover:text-gray-700 dark:text-gray-400">Mark acknowledged</button>}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Detail */}
      <Modal isOpen={!!open} onClose={() => setOpen(null)} className="m-4 max-w-md p-6">
        {open && (
          <>
            <div className="flex items-center gap-2"><span className="text-xl">{open.icon}</span><Pill tone={prioTone[open.priority]}>{open.priority} priority</Pill></div>
            <h3 className="mt-2 text-lg font-semibold text-gray-800 dark:text-white/90">{open.title}</h3>
            <p className="text-xs text-gray-400">{open.when}</p>
            <p className="mt-3 text-sm text-gray-600 dark:text-gray-300">{open.detail}</p>
            <div className="mt-5 flex justify-end gap-2">
              {!acked.has(open.id) && <button onClick={() => { ack(open.id); show("Acknowledged"); }} className="rounded-lg border border-gray-200 px-4 py-2.5 text-sm font-medium text-gray-700 hover:bg-gray-50 dark:border-gray-700 dark:text-gray-300">Acknowledge</button>}
              <button onClick={() => { show("Opening message to teacher"); setOpen(null); }} className="rounded-lg bg-brand-500 px-4 py-2.5 text-sm font-medium text-white hover:bg-brand-600">Reply to teacher</button>
            </div>
          </>
        )}
      </Modal>

      {/* Preferences */}
      <Modal isOpen={prefs} onClose={() => setPrefs(false)} className="m-4 max-w-md p-6">
        <h3 className="text-lg font-semibold text-gray-800 dark:text-white/90">Notification Preferences</h3>
        <div className="mt-4 space-y-3">
          {["Quiz results", "Homework reminders", "Teacher notes", "Attendance alerts", "Weekly summary"].map((p, i) => (
            <label key={p} className="flex items-center justify-between text-sm text-gray-700 dark:text-gray-300">{p}<input type="checkbox" defaultChecked={i !== 3} className="size-4 rounded border-gray-300 text-brand-500 focus:ring-brand-500" /></label>
          ))}
          <div>
            <label className="mb-1.5 mt-2 block text-xs font-medium text-gray-500 dark:text-gray-400">Language</label>
            <select className={inputCls}>{["English", "Urdu", "Arabic", "Hindi"].map((l) => <option key={l}>{l}</option>)}</select>
          </div>
          <div>
            <label className="mb-1.5 block text-xs font-medium text-gray-500 dark:text-gray-400">Channel</label>
            <select className={inputCls}>{["In-app + Email", "In-app only", "Email only", "WhatsApp"].map((c) => <option key={c}>{c}</option>)}</select>
          </div>
        </div>
        <div className="mt-5 flex justify-end"><button onClick={() => { show("Preferences saved"); setPrefs(false); }} className="rounded-lg bg-brand-500 px-5 py-2.5 text-sm font-medium text-white hover:bg-brand-600">Save</button></div>
      </Modal>

      {/* PTM booking */}
      <Modal isOpen={ptm} onClose={() => setPtm(false)} className="m-4 max-w-md p-6">
        <h3 className="text-lg font-semibold text-gray-800 dark:text-white/90">Book a Parent-Teacher Meeting</h3>
        <p className="mt-0.5 text-sm text-gray-400">Request a slot with Ms. Ayesha (Mathematics).</p>
        <div className="mt-4 space-y-4">
          <div><label className="mb-1.5 block text-xs font-medium text-gray-500 dark:text-gray-400">Date</label><input type="date" className={inputCls} /></div>
          <div><label className="mb-1.5 block text-xs font-medium text-gray-500 dark:text-gray-400">Preferred time</label><select className={inputCls}>{["3:30 PM", "4:00 PM", "4:30 PM", "5:00 PM"].map((t) => <option key={t}>{t}</option>)}</select></div>
          <div><label className="mb-1.5 block text-xs font-medium text-gray-500 dark:text-gray-400">Topic</label><input placeholder="e.g. Fractions progress" className={inputCls} /></div>
        </div>
        <div className="mt-5 flex justify-end gap-2">
          <button onClick={() => setPtm(false)} className="rounded-lg border border-gray-200 px-4 py-2.5 text-sm font-medium text-gray-700 hover:bg-gray-50 dark:border-gray-700 dark:text-gray-300">Cancel</button>
          <button onClick={() => { show("Meeting request sent to Ms. Ayesha"); setPtm(false); }} className="rounded-lg bg-brand-500 px-5 py-2.5 text-sm font-medium text-white hover:bg-brand-600">Request meeting</button>
        </div>
      </Modal>
    </SectionCard>
  );
}
