import type { Metadata } from "next";
import { PageHeader, SectionCard, ProgressBar, Pill } from "@/components/school/ui";
import { ActionButton } from "@/components/school/Toast";
import { CAREER_MATCHES, SKILL_GAPS, SCHOLARSHIPS, CAREER_ROADMAP } from "@/lib/mock";

export const metadata: Metadata = { title: "Career | School Intelligence System" };

export default function StudentCareerPage() {
  return (
    <div>
      <PageHeader title="Career Intelligence" subtitle="AI-predicted strengths, career fit, university readiness and scholarships." badge={<Pill tone="purple">For Ayesha</Pill>} />

      <div className="grid grid-cols-12 gap-6">
        <div className="col-span-12 xl:col-span-7">
          <SectionCard title="Best-Fit Careers">
            <div className="space-y-3">
              {CAREER_MATCHES.map((c) => (
                <div key={c.career} className="rounded-xl border border-gray-100 p-4 dark:border-gray-800">
                  <div className="mb-1 flex items-center justify-between">
                    <p className="font-medium text-gray-800 dark:text-white/90">{c.career}</p>
                    <Pill tone={c.fit >= 80 ? "success" : "brand"}>{c.fit}% fit</Pill>
                  </div>
                  <ProgressBar value={c.fit} tone={c.fit >= 80 ? "success" : "brand"} />
                  <p className="mt-1.5 text-xs text-gray-500 dark:text-gray-400">{c.why}</p>
                </div>
              ))}
            </div>
          </SectionCard>

          <SectionCard title="Career Roadmap" className="mt-6">
            <ol className="relative space-y-5 border-l border-gray-200 pl-6 dark:border-gray-800">
              {CAREER_ROADMAP.map((r) => (
                <li key={r.phase} className="relative">
                  <span className="absolute -left-[27px] top-1 size-3 rounded-full border-2 border-white bg-brand-500 dark:border-gray-900" />
                  <p className="text-sm font-medium text-gray-800 dark:text-white/90">{r.phase}</p>
                  <p className="text-sm text-gray-500 dark:text-gray-400">{r.focus}</p>
                </li>
              ))}
            </ol>
          </SectionCard>
        </div>

        <div className="col-span-12 space-y-6 xl:col-span-5">
          <SectionCard title="University Readiness">
            <div className="rounded-xl bg-brand-25 p-4 text-center dark:bg-brand-500/10">
              <p className="text-3xl font-bold text-brand-500">78%</p>
              <p className="text-xs text-gray-500 dark:text-gray-400">On track for a STEM degree pathway</p>
            </div>
          </SectionCard>

          <SectionCard title="Skill Gaps to Close">
            <div className="space-y-3">
              {SKILL_GAPS.map((s) => (
                <div key={s.skill}>
                  <div className="mb-1 flex justify-between text-sm"><span className="text-gray-600 dark:text-gray-300">{s.skill}</span><span className="text-gray-500">{s.level}%</span></div>
                  <ProgressBar value={s.level} tone={s.level >= 70 ? "success" : "warning"} />
                </div>
              ))}
            </div>
          </SectionCard>

          <SectionCard title="Scholarship Matches">
            <div className="space-y-2">
              {SCHOLARSHIPS.map((s) => (
                <div key={s.name} className="flex items-center justify-between rounded-xl border border-gray-100 p-3 dark:border-gray-800">
                  <div>
                    <p className="text-sm font-medium text-gray-800 dark:text-white/90">{s.name}</p>
                    <p className="text-xs text-gray-400">{s.amount}</p>
                  </div>
                  <div className="flex items-center gap-2">
                    <Pill tone={s.match >= 85 ? "success" : "brand"}>{s.match}%</Pill>
                    <ActionButton toast={`Saved ${s.name}`} tone="info" className="rounded-lg border border-gray-200 px-3 py-1.5 text-xs font-medium text-gray-700 hover:bg-gray-50 dark:border-gray-700 dark:text-gray-300">Save</ActionButton>
                  </div>
                </div>
              ))}
            </div>
          </SectionCard>
        </div>
      </div>
    </div>
  );
}
