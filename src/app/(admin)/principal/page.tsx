"use client";
import { useState } from "react";
import Link from "next/link";
import { SectionCard, Avatar, Pill, Tone } from "@/components/school/ui";
import { ActionButton } from "@/components/school/Toast";
import { Sparkline } from "@/components/school/charts";
import {
  SCHOOL_KPIS, GRADE_SNAPSHOT, BOARD_MISSION, NEXT_MOCK, BOTTLENECKS,
  PIPELINE, PIPELINE_TABS, PARENT_ENGAGEMENT, AI_SUGGESTED_QUESTIONS, teacherSlug,
} from "@/lib/mock";

const toneText: Record<string, string> = { brand: "text-brand-500", success: "text-success-500", error: "text-error-500", purple: "text-purple-500", info: "text-blue-light-500", warning: "text-orange-500" };
const toneHex: Record<string, string> = { brand: "#465fff", success: "#12b76a", error: "#f04438", purple: "#9b8afb", info: "#36bffa", warning: "#f79009" };
const qualityTone = (q: string): Tone => (q === "Good" ? "success" : q === "Fair" ? "warning" : "error");
const slug = (n: string) => n.toLowerCase().replace(/\s+/g, "-");

export default function PrincipalCommandCenter() {
  const [tab, setTab] = useState(0);

  return (
    <div>
      {/* Header */}
      <div className="mb-5 flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
        <div>
          <h1 className="text-xl font-semibold text-gray-800 dark:text-white/90">School Intelligence Command Center</h1>
          <p className="text-sm text-gray-500 dark:text-gray-400">Strategic insights for better outcomes · Spring Term 2026</p>
        </div>
        <div className="flex items-center gap-2">
          <span className="hidden items-center gap-1.5 text-xs text-gray-400 sm:flex"><span className="size-2 rounded-full bg-success-500" /> Live</span>
          <ActionButton toast="Summary exported" tone="info" className="rounded-lg border border-gray-200 px-3 py-2 text-sm font-medium text-gray-600 hover:bg-gray-50 dark:border-gray-700 dark:text-gray-300">⬇ Export</ActionButton>
          <ActionButton toast="Shared with leadership" className="rounded-lg bg-brand-500 px-3 py-2 text-sm font-medium text-white hover:bg-brand-600">Share</ActionButton>
        </div>
      </div>

      {/* KPI row */}
      <div className="mb-6 grid grid-cols-2 gap-4 lg:grid-cols-3 xl:grid-cols-6">
        {SCHOOL_KPIS.map((k) => (
          <div key={k.label} className="rounded-2xl border border-gray-200 bg-white p-4 dark:border-gray-800 dark:bg-white/[0.03]">
            <p className="text-xs text-gray-500 dark:text-gray-400">{k.label}</p>
            <p className={`mt-1 text-2xl font-bold ${toneText[k.tone]}`}>{k.value}</p>
            <p className={`mt-0.5 text-xs ${k.up ? "text-success-600" : "text-error-500"}`}>{k.up ? "▲" : "▼"} {k.delta}</p>
            <div className="mt-2"><Sparkline data={k.spark} color={toneHex[k.tone]} width={120} height={24} /></div>
          </div>
        ))}
      </div>

      {/* Row 1: performance snapshot (8) · board mission (4) */}
      <div className="grid grid-cols-12 gap-6">
        <div className="col-span-12 xl:col-span-8">
          <SectionCard title="Performance Snapshot by Grade / Section" action={<Link href="/principal/comparisons" className="text-xs font-medium text-brand-500">Full report →</Link>}>
            <div className="overflow-x-auto">
              <table className="min-w-full text-sm">
                <thead className="text-xs text-gray-400">
                  <tr><th className="py-2 text-left font-medium">Grade</th><th className="py-2 text-left font-medium">Teacher</th><th className="py-2 text-center font-medium">Avg</th><th className="py-2 text-center font-medium">Readiness</th><th className="py-2 text-center font-medium">At-Risk</th><th className="py-2 text-center font-medium">Quality</th><th className="py-2 text-center font-medium">Trend</th></tr>
                </thead>
                <tbody className="divide-y divide-gray-100 dark:divide-gray-800">
                  {GRADE_SNAPSHOT.map((g) => (
                    <tr key={g.gs}>
                      <td className="py-2.5 font-medium text-gray-800 dark:text-white/90">{g.gs}</td>
                      <td className="py-2.5"><Link href={`/principal/teachers/${teacherSlug(g.teacher)}`} className="text-gray-600 hover:text-brand-500 dark:text-gray-300">{g.teacher}</Link></td>
                      <td className="py-2.5 text-center font-semibold text-gray-800 dark:text-white/90">{g.avg}%</td>
                      <td className="py-2.5 text-center"><Pill tone={g.readiness === "On Track" ? "success" : "warning"}>{g.readiness}</Pill></td>
                      <td className="py-2.5 text-center text-gray-600 dark:text-gray-300">{g.atRisk}</td>
                      <td className="py-2.5 text-center"><Pill tone={qualityTone(g.quality)}>{g.quality}</Pill></td>
                      <td className="py-2.5"><div className="flex justify-center"><Sparkline data={g.trend} color={g.up ? "#12b76a" : "#f04438"} width={56} height={20} /></div></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </SectionCard>
        </div>

        <div className="col-span-12 xl:col-span-4">
          <SectionCard title="Board Exam Mission Control" action={<Link href="/principal/readiness" className="text-xs font-medium text-brand-500">Readiness →</Link>}>
            <div className="space-y-2.5">
              {BOARD_MISSION.map((b) => (
                <div key={b.subject} className="flex items-center justify-between rounded-xl border border-gray-100 p-3 dark:border-gray-800">
                  <div className="flex items-center gap-2.5">
                    <span className="text-base">{b.icon}</span>
                    <div>
                      <p className="text-sm font-medium text-gray-800 dark:text-white/90">{b.subject}</p>
                      <p className="text-xs text-gray-400">Mock {b.mock} · {b.weakAlert} weak SLOs</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-sm font-semibold text-gray-800 dark:text-white/90">{b.readiness}%</p>
                    <Pill tone={b.action === "On Track" ? "success" : "warning"}>{b.action}</Pill>
                  </div>
                </div>
              ))}
            </div>
            <div className="mt-3 flex items-center justify-between rounded-xl bg-brand-25 p-3 dark:bg-brand-500/10">
              <div><p className="text-xs text-gray-400">Next Board Mock</p><p className="text-sm font-medium text-gray-800 dark:text-white/90">{NEXT_MOCK}</p></div>
            </div>
          </SectionCard>
        </div>
      </div>

      {/* Row 2: intervention pipeline (8) · bottlenecks + parent (4) */}
      <div className="mt-6 grid grid-cols-12 gap-6">
        <div className="col-span-12 xl:col-span-8">
          <SectionCard title="Priority Student Intervention Pipeline" action={<Link href="/principal/interventions" className="text-xs font-medium text-brand-500">Intervention center →</Link>}>
            <div className="mb-3 flex flex-wrap gap-2">
              {PIPELINE_TABS.map((t, i) => (
                <button key={t.label} onClick={() => setTab(i)} className={`rounded-full px-3 py-1 text-xs font-medium transition ${tab === i ? "bg-brand-500 text-white" : "border border-gray-200 text-gray-500 hover:bg-gray-50 dark:border-gray-700 dark:text-gray-400"}`}>{t.label} ({t.count})</button>
              ))}
            </div>
            <div className="overflow-x-auto">
              <table className="min-w-full text-sm">
                <thead className="text-xs text-gray-400">
                  <tr><th className="py-2 text-left font-medium">Student</th><th className="py-2 text-left font-medium">Grade</th><th className="py-2 text-center font-medium">Risk</th><th className="py-2 text-left font-medium">Primary Concern</th><th className="py-2 text-left font-medium">Suggested Action</th></tr>
                </thead>
                <tbody className="divide-y divide-gray-100 dark:divide-gray-800">
                  {PIPELINE.map((r) => (
                    <tr key={r.student}>
                      <td className="py-2.5"><Link href={`/admin/students/${slug(r.student)}`} className="flex items-center gap-2 hover:text-brand-500"><Avatar name={r.student} size={26} /><span className="font-medium text-gray-800 dark:text-white/90">{r.student}</span></Link></td>
                      <td className="py-2.5 text-gray-500 dark:text-gray-400">{r.gs}</td>
                      <td className="py-2.5 text-center"><Pill tone={r.risk === "high" ? "error" : "warning"}>{r.risk === "high" ? "High" : "Med"}</Pill></td>
                      <td className="py-2.5 text-gray-600 dark:text-gray-300">{r.concern}</td>
                      <td className="py-2.5"><Pill tone="brand">{r.action}</Pill></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </SectionCard>
        </div>

        <div className="col-span-12 space-y-6 xl:col-span-4">
          <SectionCard title="Operational Bottlenecks">
            <div className="space-y-3">
              {BOTTLENECKS.map((b) => (
                <div key={b.label} className="flex items-center justify-between">
                  <div className="flex items-center gap-2.5">
                    <span className="flex size-8 items-center justify-center rounded-lg bg-gray-50 text-sm dark:bg-white/[0.03]">{b.icon}</span>
                    <div><p className="text-sm font-medium text-gray-800 dark:text-white/90">{b.label}</p><p className="text-xs text-gray-400">{b.sub}</p></div>
                  </div>
                  <span className="text-lg font-bold text-gray-800 dark:text-white/90">{b.count}</span>
                </div>
              ))}
            </div>
          </SectionCard>

          <SectionCard title="Parent Engagement" action={<Link href="/principal/parent-engagement" className="text-xs font-medium text-brand-500">Full report →</Link>}>
            <div className="grid grid-cols-2 gap-3">
              {[
                { l: "Summaries Sent", v: PARENT_ENGAGEMENT.sent, up: true },
                { l: "Open Rate", v: `${PARENT_ENGAGEMENT.open}%`, up: true },
                { l: "Response Rate", v: `${PARENT_ENGAGEMENT.response}%`, up: true },
                { l: "Non-Responsive", v: PARENT_ENGAGEMENT.nonResponsive, up: false },
              ].map((m) => (
                <div key={m.l} className="rounded-xl border border-gray-100 p-3 dark:border-gray-800">
                  <p className="text-xs text-gray-400">{m.l}</p>
                  <p className={`mt-1 text-xl font-bold ${m.up ? "text-gray-800 dark:text-white/90" : "text-orange-500"}`}>{m.v}</p>
                </div>
              ))}
            </div>
            <p className="mb-2 mt-4 text-xs font-medium uppercase text-gray-400">Recommended Actions</p>
            <div className="space-y-2">
              {PARENT_ENGAGEMENT.actions.map((a) => (
                <div key={a.text} className="flex items-center justify-between gap-2 rounded-xl border border-gray-100 p-2.5 dark:border-gray-800">
                  <span className="text-sm text-gray-700 dark:text-gray-300">{a.text}</span>
                  <ActionButton toast={a.toast} className="shrink-0 rounded-lg bg-brand-500 px-3 py-1.5 text-xs font-medium text-white hover:bg-brand-600">{a.btn}</ActionButton>
                </div>
              ))}
            </div>
          </SectionCard>
        </div>
      </div>

      {/* AI School Brain strip */}
      <div className="mt-6">
        <SectionCard title="AI School Brain" action={<Pill tone="brand">Beta</Pill>}>
          <div className="flex flex-col gap-4 lg:flex-row lg:items-center">
            <Link href="/principal/ai-brain" className="flex flex-1 items-center gap-2 rounded-lg border border-gray-200 px-3 py-2.5 dark:border-gray-700">
              <span className="flex-1 text-sm text-gray-400">Ask a question or get an insight…</span>
              <span className="text-brand-500">➤</span>
            </Link>
            <div className="flex flex-wrap gap-2">
              {AI_SUGGESTED_QUESTIONS.slice(0, 3).map((q) => (
                <Link key={q} href="/principal/ai-brain" className="rounded-full border border-gray-200 px-3 py-1.5 text-xs text-gray-600 transition hover:border-brand-200 hover:bg-brand-25 dark:border-gray-700 dark:text-gray-300 dark:hover:bg-brand-500/10">{q}</Link>
              ))}
            </div>
          </div>
        </SectionCard>
      </div>
    </div>
  );
}
