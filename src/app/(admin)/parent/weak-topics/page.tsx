import type { Metadata } from "next";
import { PageHeader, SectionCard, ProgressBar, Pill } from "@/components/school/ui";
import { ActionButton } from "@/components/school/Toast";

export const metadata: Metadata = { title: "Weak Topics | School Intelligence System" };

const weak = [
  { topic: "Fractions", level: 45, tag: "Needs attention", desc: "Ayesha is finding it hard to identify and compare fractions with different denominators." },
  { topic: "Decimals", level: 70, tag: "Watch", desc: "Struggles with decimal place value and converting between decimals and fractions." },
  { topic: "Reading Comprehension", level: 72, tag: "Watch", desc: "Needs support identifying main ideas and understanding detail in passages." },
];

const actions = [
  { icon: "📄", title: "Revise page 24 worksheet", desc: "Review the worksheet from today's lesson together." },
  { icon: "💬", title: "Ask your child to explain", desc: "Have Ayesha explain fractions in her own words." },
  { icon: "✅", title: "Ensure homework is completed", desc: "Help your child complete and submit homework on time." },
];

export default function WeakTopicsPage() {
  return (
    <div>
      <PageHeader title="Weak Topics & Home Support" subtitle="The topics that need extra attention this week — and how you can help at home." />

      <div className="mb-6 rounded-2xl border border-warning-200 bg-warning-50 p-4 dark:border-warning-500/20 dark:bg-warning-500/10">
        <p className="text-sm text-gray-700 dark:text-gray-300">
          <span className="font-medium">⚠ This week:</span> Supporting your child in these areas builds confidence and improves outcomes. Practising fractions for 15 minutes on 3 evenings can make a real difference.
        </p>
      </div>

      <div className="grid grid-cols-12 gap-6">
        <div className="col-span-12 xl:col-span-7">
          <SectionCard title="Topics Needing Attention">
            <div className="space-y-3">
              {weak.map((w) => (
                <div key={w.topic} className="rounded-xl border border-gray-100 p-4 dark:border-gray-800">
                  <div className="mb-2 flex items-center justify-between">
                    <p className="font-medium text-gray-800 dark:text-white/90">{w.topic}</p>
                    <Pill tone={w.level < 55 ? "error" : "warning"}>{w.tag}</Pill>
                  </div>
                  <ProgressBar value={w.level} tone={w.level < 55 ? "error" : "warning"} />
                  <p className="mt-2 text-sm text-gray-500 dark:text-gray-400">{w.desc}</p>
                </div>
              ))}
            </div>
          </SectionCard>
        </div>

        <div className="col-span-12 xl:col-span-5">
          <SectionCard title="Home Support Suggestions">
            <div className="mb-4 rounded-xl bg-brand-25 p-3 dark:bg-brand-500/10">
              <p className="text-sm font-medium text-gray-800 dark:text-white/90">🎯 Focus this week</p>
              <p className="text-sm text-gray-600 dark:text-gray-300">Practise fractions for 15 minutes on 3 evenings.</p>
            </div>
            <div className="space-y-2">
              {actions.map((a) => (
                <div key={a.title} className="flex items-start gap-3 rounded-xl border border-gray-100 p-3 dark:border-gray-800">
                  <span className="text-lg">{a.icon}</span>
                  <div>
                    <p className="text-sm font-medium text-gray-800 dark:text-white/90">{a.title}</p>
                    <p className="text-xs text-gray-500 dark:text-gray-400">{a.desc}</p>
                  </div>
                </div>
              ))}
            </div>
            <div className="mt-4 rounded-xl border border-warning-200 bg-warning-50 p-3 dark:border-warning-500/20 dark:bg-warning-500/10">
              <p className="text-xs text-gray-600 dark:text-gray-300"><span className="font-medium">School note:</span> Great practice in class! Consistent practice at home will build confidence. — Ms. Ayesha</p>
            </div>
            <ActionButton toast="Marked as seen" className="mt-4 w-full rounded-lg bg-brand-500 px-4 py-2.5 text-sm font-medium text-white hover:bg-brand-600">Mark as Seen</ActionButton>
          </SectionCard>
        </div>
      </div>
    </div>
  );
}
