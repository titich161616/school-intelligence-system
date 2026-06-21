import type { Metadata } from "next";
import { PageHeader, MetricCard, SectionCard, ProgressBar, Avatar, Pill, Tone } from "@/components/school/ui";
import { ActionButton } from "@/components/school/Toast";
import { APPLICANTS, ADMISSION_PIPELINE } from "@/lib/mock";

export const metadata: Metadata = { title: "Admission Intelligence | School Intelligence System" };

const riskTone: Record<string, Tone> = { low: "success", medium: "warning", high: "error" };

export default function AdmissionsPage() {
  return (
    <div>
      <PageHeader
        title="Admission Intelligence"
        subtitle="Applications, tests, interviews and eligibility — with AI suitability and risk scoring."
        actions={<ActionButton toast="Merit list generated" className="rounded-lg bg-brand-500 px-4 py-2.5 text-sm font-medium text-white hover:bg-brand-600">Generate Merit List</ActionButton>}
      />

      <div className="mb-6 grid grid-cols-2 gap-4 xl:grid-cols-4">
        <MetricCard tone="brand" label="Applications" value="248" sub="This cycle" />
        <MetricCard tone="warning" label="In Process" value="174" sub="Test → eligibility" />
        <MetricCard tone="success" label="Enrolled" value="74" sub="30% conversion" />
        <MetricCard tone="error" label="At-Risk Admits" value="11" sub="Flagged for support" />
      </div>

      <div className="grid grid-cols-12 gap-6">
        <div className="col-span-12 xl:col-span-4">
          <SectionCard title="Admission Funnel">
            <div className="space-y-3">
              {ADMISSION_PIPELINE.map((p, i) => (
                <div key={p.stage}>
                  <div className="mb-1 flex justify-between text-sm">
                    <span className="text-gray-700 dark:text-gray-300">{p.stage}</span>
                    <span className="text-gray-500">{p.count}</span>
                  </div>
                  <ProgressBar value={(p.count / ADMISSION_PIPELINE[0].count) * 100} tone={i === ADMISSION_PIPELINE.length - 1 ? "success" : "brand"} />
                </div>
              ))}
            </div>
          </SectionCard>

          <SectionCard title="AI Features" className="mt-6">
            <div className="space-y-3 text-sm">
              {[
                ["Suitability Score", "Evaluates applicant fit from holistic data"],
                ["Readiness Prediction", "Predicts preparedness for the curriculum"],
                ["Risk Indicators", "Flags at-risk admits for early support"],
              ].map(([t, d]) => (
                <div key={t} className="flex gap-3">
                  <span className="mt-1 size-2 shrink-0 rounded-full bg-brand-500" />
                  <span><span className="font-medium text-gray-800 dark:text-white/90">{t}</span> — <span className="text-gray-500 dark:text-gray-400">{d}</span></span>
                </div>
              ))}
            </div>
          </SectionCard>
        </div>

        <div className="col-span-12 xl:col-span-8">
          <SectionCard title="Applicants">
            <div className="overflow-x-auto rounded-xl border border-gray-100 dark:border-gray-800">
              <table className="min-w-full text-sm">
                <thead className="bg-gray-50 text-xs text-gray-500 dark:bg-white/[0.03] dark:text-gray-400">
                  <tr>
                    <th className="px-4 py-3 text-left font-medium">Applicant</th>
                    <th className="px-3 py-3 text-center font-medium">Test</th>
                    <th className="px-3 py-3 text-center font-medium">Interview</th>
                    <th className="px-3 py-3 text-left font-medium">Suitability</th>
                    <th className="px-3 py-3 text-center font-medium">Risk</th>
                    <th className="px-3 py-3 text-left font-medium">Stage</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100 dark:divide-gray-800">
                  {APPLICANTS.map((a) => (
                    <tr key={a.id} className="hover:bg-gray-50 dark:hover:bg-white/[0.02]">
                      <td className="px-4 py-3.5">
                        <div className="flex items-center gap-2.5">
                          <Avatar name={a.name} size={32} />
                          <div>
                            <p className="font-medium text-gray-800 dark:text-white/90">{a.name}</p>
                            <p className="text-xs text-gray-400">Grade {a.grade} applicant</p>
                          </div>
                        </div>
                      </td>
                      <td className="px-3 py-3.5 text-center text-gray-600 dark:text-gray-300">{a.test}</td>
                      <td className="px-3 py-3.5 text-center text-gray-600 dark:text-gray-300">{a.interview}</td>
                      <td className="px-3 py-3.5">
                        <div className="flex items-center gap-2"><ProgressBar className="w-16" value={a.suitability} tone={a.suitability >= 80 ? "success" : a.suitability >= 65 ? "warning" : "error"} /><span className="text-xs text-gray-500">{a.suitability}%</span></div>
                      </td>
                      <td className="px-3 py-3.5 text-center"><Pill tone={riskTone[a.risk]}>{a.risk}</Pill></td>
                      <td className="px-3 py-3.5"><Pill tone={a.stage === "Enrolled" ? "success" : "brand"}>{a.stage}</Pill></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </SectionCard>
        </div>
      </div>
    </div>
  );
}
