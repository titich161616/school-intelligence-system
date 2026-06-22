"use client";
import Link from "next/link";
import { PageHeader, SectionCard, ProgressBar, Avatar, Pill, Tone } from "@/components/school/ui";
import { ActionButton } from "@/components/school/Toast";
import { LineTrend } from "@/components/school/charts";
import { PARENT_ENGAGEMENT, PE_OPEN_TREND, PE_BY_GRADE, PE_NON_RESPONSIVE } from "@/lib/mock";

const KPIS = [
  { l: "Weekly Summaries Sent", v: PARENT_ENGAGEMENT.sent, d: `▲ ${PARENT_ENGAGEMENT.sentDelta} vs last week`, up: true, tone: "brand" },
  { l: "Open Rate", v: `${PARENT_ENGAGEMENT.open}%`, d: `▲ ${PARENT_ENGAGEMENT.openDelta} vs last week`, up: true, tone: "success" },
  { l: "Response Rate", v: `${PARENT_ENGAGEMENT.response}%`, d: `▲ ${PARENT_ENGAGEMENT.responseDelta} vs last week`, up: true, tone: "info" },
  { l: "Non-Responsive Families", v: PARENT_ENGAGEMENT.nonResponsive, d: `▼ ${PARENT_ENGAGEMENT.nonDelta} vs last week`, up: false, tone: "warning" },
];
const toneText: Record<string, string> = { brand: "text-brand-500", success: "text-success-500", info: "text-blue-light-500", warning: "text-orange-500" };
const barTone: Record<string, Tone> = { success: "success", warning: "warning", error: "error" };

export default function ParentEngagementPage() {
  return (
    <div>
      <PageHeader title="Parent Engagement" subtitle="How well families are informed, reached, and responding across the school." badge={<Pill tone="brand">This week</Pill>} />

      {/* KPIs */}
      <div className="mb-6 grid grid-cols-2 gap-4 xl:grid-cols-4">
        {KPIS.map((k) => (
          <div key={k.l} className="rounded-2xl border border-gray-200 bg-white p-4 dark:border-gray-800 dark:bg-white/[0.03]">
            <p className="text-xs text-gray-500 dark:text-gray-400">{k.l}</p>
            <p className={`mt-1 text-2xl font-bold ${toneText[k.tone]}`}>{k.v}</p>
            <p className={`mt-0.5 text-xs ${k.up ? "text-success-600" : "text-error-500"}`}>{k.d}</p>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-12 gap-6">
        {/* Engagement by grade */}
        <div className="col-span-12 xl:col-span-8">
          <SectionCard title="Engagement by Grade / Section">
            <div className="overflow-x-auto">
              <table className="min-w-full text-sm">
                <thead className="text-xs text-gray-400">
                  <tr><th className="py-2 text-left font-medium">Grade / Section</th><th className="py-2 text-center font-medium">Summaries</th><th className="py-2 text-left font-medium">Open Rate</th><th className="py-2 text-left font-medium">Response Rate</th><th className="py-2 text-center font-medium">Non-Responsive</th></tr>
                </thead>
                <tbody className="divide-y divide-gray-100 dark:divide-gray-800">
                  {PE_BY_GRADE.map((g) => (
                    <tr key={g.grade}>
                      <td className="py-2.5 font-medium text-gray-800 dark:text-white/90">{g.grade}</td>
                      <td className="py-2.5 text-center text-gray-600 dark:text-gray-300">{g.sent}</td>
                      <td className="py-2.5"><div className="flex items-center gap-2"><ProgressBar className="w-20" value={g.open} tone={barTone[g.tone]} /><span className="text-xs text-gray-500">{g.open}%</span></div></td>
                      <td className="py-2.5"><div className="flex items-center gap-2"><ProgressBar className="w-20" value={g.response} tone={g.response >= 40 ? "success" : g.response >= 30 ? "warning" : "error"} /><span className="text-xs text-gray-500">{g.response}%</span></div></td>
                      <td className="py-2.5 text-center"><Pill tone={g.nonResp >= 7 ? "error" : g.nonResp >= 5 ? "warning" : "success"}>{g.nonResp}</Pill></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </SectionCard>

          {/* Non-responsive families */}
          <SectionCard title="Non-Responsive Families" className="mt-6" action={<span className="text-xs text-gray-400">Priority outreach</span>}>
            <div className="space-y-2">
              {PE_NON_RESPONSIVE.map((f) => (
                <div key={f.child} className="flex flex-col gap-2 rounded-xl border border-gray-100 p-3 dark:border-gray-800 sm:flex-row sm:items-center sm:justify-between">
                  <div className="flex items-center gap-3">
                    <Avatar name={f.parent} size={32} />
                    <div>
                      <p className="text-sm font-medium text-gray-800 dark:text-white/90">{f.parent} <span className="text-xs font-normal text-gray-400">· parent of {f.child}</span></p>
                      <p className="text-xs text-gray-400">{f.grade} · last contact {f.last} · {f.attempts} attempts</p>
                    </div>
                  </div>
                  <div className="flex gap-2">
                    <ActionButton toast={`Reminder sent to ${f.parent}`} tone="info" className="rounded-lg border border-gray-200 px-3 py-1.5 text-xs font-medium text-gray-600 hover:bg-gray-50 dark:border-gray-700 dark:text-gray-300">Send reminder</ActionButton>
                    <ActionButton toast={`Call logged for ${f.parent}`} className="rounded-lg bg-brand-500 px-3 py-1.5 text-xs font-medium text-white hover:bg-brand-600">Log call</ActionButton>
                  </div>
                </div>
              ))}
            </div>
          </SectionCard>
        </div>

        {/* Right: open-rate trend + recommended actions */}
        <div className="col-span-12 space-y-6 xl:col-span-4">
          <SectionCard title="Open Rate Trend">
            <LineTrend categories={["W1", "W2", "W3", "W4", "W5", "W6", "W7"]} series={[{ name: "Open rate", data: PE_OPEN_TREND }]} height={200} />
            <p className="mt-2 text-center text-xs text-gray-400">+14 points over 7 weeks</p>
          </SectionCard>

          <SectionCard title="Recommended Actions">
            <div className="space-y-2">
              {PARENT_ENGAGEMENT.actions.map((a) => (
                <div key={a.text} className="flex items-center justify-between gap-2 rounded-xl border border-gray-100 p-3 dark:border-gray-800">
                  <span className="text-sm text-gray-700 dark:text-gray-300">{a.text}</span>
                  <ActionButton toast={a.toast} className="shrink-0 rounded-lg bg-brand-500 px-3 py-1.5 text-xs font-medium text-white hover:bg-brand-600">{a.btn}</ActionButton>
                </div>
              ))}
              <Link href="/principal/operations" className="block rounded-xl border border-dashed border-gray-200 p-3 text-center text-xs font-medium text-brand-500 hover:bg-brand-25 dark:border-gray-700 dark:hover:bg-brand-500/10">Open full action queue →</Link>
            </div>
          </SectionCard>
        </div>
      </div>
    </div>
  );
}
