"use client";
import { useState } from "react";
import { SectionCard, ProgressBar, Pill } from "@/components/school/ui";
import { useToast } from "@/components/school/Toast";

const ACTIONS = [
  { icon: "📘", title: "Practise fractions 15 min × 3 evenings", why: "Below 50% on the last two quizzes" },
  { icon: "💬", title: "Ask Ayesha to explain decimals in her own words", why: "Builds confidence and checks understanding" },
  { icon: "✅", title: "Check the Decimals worksheet is submitted", why: "One homework was missed last week" },
];

export default function ParentWeeklyPlan() {
  const { show } = useToast();
  const [done, setDone] = useState<boolean[]>([false, false, false]);
  const count = done.filter(Boolean).length;
  const toggle = (i: number) => setDone((p) => p.map((d, idx) => (idx === i ? !d : d)));

  return (
    <SectionCard title="This Week's Plan" action={<Pill tone={count === 3 ? "success" : "brand"}>{count}/3 done</Pill>}>
      <p className="mb-3 text-sm text-gray-500 dark:text-gray-400">Three small things that will help Ayesha most this week.</p>
      <ProgressBar value={(count / 3) * 100} tone={count === 3 ? "success" : "brand"} className="mb-4" />
      <div className="space-y-2">
        {ACTIONS.map((a, i) => (
          <button key={a.title} onClick={() => toggle(i)} className={`flex w-full items-start gap-3 rounded-xl border p-3 text-left transition ${done[i] ? "border-success-200 bg-success-50 dark:border-success-500/20 dark:bg-success-500/10" : "border-gray-100 hover:border-brand-200 dark:border-gray-800"}`}>
            <span className={`mt-0.5 flex size-6 shrink-0 items-center justify-center rounded-full text-xs ${done[i] ? "bg-success-500 text-white" : "border border-gray-300 text-transparent dark:border-gray-600"}`}>✓</span>
            <span className="flex-1">
              <span className={`block text-sm font-medium ${done[i] ? "text-gray-400 line-through dark:text-gray-500" : "text-gray-800 dark:text-white/90"}`}>{a.icon} {a.title}</span>
              <span className="block text-xs text-gray-400">{a.why}</span>
            </span>
          </button>
        ))}
      </div>
      {count === 3 && (
        <button onClick={() => show("Great week logged — Ms. Ayesha will see your support 🎉")} className="mt-3 w-full rounded-lg bg-success-500 px-4 py-2.5 text-sm font-medium text-white hover:bg-success-600">Mark week complete 🎉</button>
      )}
    </SectionCard>
  );
}
