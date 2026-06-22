import type { Metadata } from "next";
import Link from "next/link";
import { PageHeader, SectionCard, ProgressBar, Avatar, Pill, Tone } from "@/components/school/ui";
import { Sparkline, ScatterPlot } from "@/components/school/charts";
import ObservationForm from "@/components/school/ObservationForm";
import {
  TQ_KPIS, TEACHER_QUALITY, COVERAGE_OUTCOME, KEY_RISKS, SLO_MATRIX,
  TQ_COMPONENTS, TQ_OVERALL, COORD_ACTIONS, TQ_OBSERVATIONS, teacherSlug,
} from "@/lib/mock";

export const metadata: Metadata = { title: "Teaching Quality Analytics | School Intelligence System" };

const toneText: Record<string, string> = { brand: "text-brand-500", success: "text-success-500", warning: "text-orange-500", error: "text-error-500", purple: "text-purple-500", info: "text-blue-light-500" };
const statusTone: Record<string, Tone> = { Strong: "success", Stable: "brand", Watch: "warning", "Support Needed": "error" };
const riskTone: Record<string, Tone> = { High: "error", Medium: "warning", Positive: "success", Low: "light" };
const cell = (v: number) => v >= 80 ? "bg-success-500 text-white" : v >= 70 ? "bg-success-200 text-success-700 dark:text-success-100" : v >= 60 ? "bg-warning-200 text-orange-700 dark:text-orange-200" : "bg-error-400 text-white";

export default function TeachingQualityPage() {
  return (
    <div>
      <PageHeader title="Teaching Quality Analytics" subtitle="Operational visibility into teaching progress, class outcomes, and support needs." badge={<Pill tone="brand">Karachi, Pakistan</Pill>} />

      {/* KPIs */}
      <div className="mb-6 grid grid-cols-2 gap-4 lg:grid-cols-3 xl:grid-cols-6">
        {TQ_KPIS.map((k) => (
          <div key={k.label} className="rounded-2xl border border-gray-200 bg-white p-4 dark:border-gray-800 dark:bg-white/[0.03]">
            <p className="text-xs text-gray-500 dark:text-gray-400">{k.label}</p>
            <p className={`mt-1 text-2xl font-bold ${toneText[k.tone]}`}>{k.value}</p>
            <p className={`mt-0.5 text-[11px] ${k.up ? "text-success-600" : "text-error-500"}`}>{k.up ? "▲" : "▼"} {k.delta} vs last month</p>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-12 gap-6">
        {/* Teacher Quality Overview */}
        <div className="col-span-12 xl:col-span-8">
          <SectionCard title="Teacher Quality Overview" action={<span className="text-xs text-gray-400">Strong 80%+ · Stable 70–79% · Watch 60–69% · Support &lt;60%</span>}>
            <div className="overflow-x-auto rounded-xl border border-gray-100 dark:border-gray-800">
              <table className="min-w-full text-sm">
                <thead className="bg-gray-50 text-xs text-gray-500 dark:bg-white/[0.03] dark:text-gray-400">
                  <tr>
                    <th className="px-3 py-3 text-left font-medium">Teacher</th>
                    <th className="px-3 py-3 text-center font-medium">Sec.</th>
                    <th className="px-3 py-3 text-left font-medium">Syllabus / SLO</th>
                    <th className="px-3 py-3 text-left font-medium">Mastery</th>
                    <th className="px-3 py-3 text-center font-medium">Readiness Trend</th>
                    <th className="px-3 py-3 text-center font-medium">Checking</th>
                    <th className="px-3 py-3 text-left font-medium">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100 dark:divide-gray-800">
                  {TEACHER_QUALITY.map((t) => (
                    <tr key={t.id} className="hover:bg-gray-50 dark:hover:bg-white/[0.02]">
                      <td className="px-3 py-3">
                        <Link href={`/admin/teachers/${teacherSlug(t.name)}`} className="flex items-center gap-2.5 hover:text-brand-500">
                          <Avatar name={t.name} size={30} />
                          <div><p className="font-medium text-gray-800 dark:text-white/90">{t.name}</p><p className="text-xs text-gray-400">{t.subject}</p></div>
                        </Link>
                      </td>
                      <td className="px-3 py-3 text-center text-gray-600 dark:text-gray-300">{t.sections}</td>
                      <td className="px-3 py-3"><div className="flex items-center gap-2"><ProgressBar className="w-16" value={t.coverage} tone={t.coverage >= 80 ? "success" : t.coverage >= 65 ? "warning" : "error"} /><span className="text-xs text-gray-500">{t.coverage}%</span></div></td>
                      <td className="px-3 py-3"><div className="flex items-center gap-2"><ProgressBar className="w-16" value={t.mastery} tone={t.mastery >= 80 ? "success" : t.mastery >= 65 ? "warning" : "error"} /><span className="text-xs text-gray-500">{t.mastery}%</span></div></td>
                      <td className="px-3 py-3"><div className="flex justify-center"><Sparkline data={t.trend} color={t.up ? "#12b76a" : "#f04438"} width={56} height={20} /></div></td>
                      <td className="px-3 py-3 text-center text-gray-600 dark:text-gray-300">{t.timeliness}%</td>
                      <td className="px-3 py-3"><Pill tone={statusTone[t.status]}>{t.status}</Pill></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </SectionCard>

          {/* SLO matrix */}
          <SectionCard title="Syllabus & SLO Progress by Section" className="mt-6">
            <div className="overflow-x-auto">
              <table className="min-w-full text-sm">
                <thead className="text-xs text-gray-400">
                  <tr>
                    <th className="px-2 py-2 text-left font-medium">Section</th>
                    {SLO_MATRIX.subjects.map((s) => <th key={s} className="px-2 py-2 text-center font-medium">{s}</th>)}
                    <th className="px-2 py-2 text-center font-medium">Avg</th>
                  </tr>
                </thead>
                <tbody>
                  {SLO_MATRIX.rows.map((r) => (
                    <tr key={r.section}>
                      <td className="px-2 py-1.5 font-medium text-gray-700 dark:text-gray-300">{r.section}</td>
                      {r.v.map((v, i) => (
                        <td key={i} className="px-1 py-1.5"><div className={`flex h-8 items-center justify-center rounded-md text-[11px] font-semibold ${cell(v)}`}>{v}</div></td>
                      ))}
                      <td className="px-1 py-1.5"><div className={`flex h-8 items-center justify-center rounded-md text-[11px] font-bold ${cell(r.avg)}`}>{r.avg}</div></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div className="mt-3 flex flex-wrap gap-3 text-xs text-gray-400">
              <span className="flex items-center gap-1"><span className="size-3 rounded bg-success-500" /> Excellent (80%+)</span>
              <span className="flex items-center gap-1"><span className="size-3 rounded bg-success-200" /> Good (70–79%)</span>
              <span className="flex items-center gap-1"><span className="size-3 rounded bg-warning-200" /> Developing (60–69%)</span>
              <span className="flex items-center gap-1"><span className="size-3 rounded bg-error-400" /> At Risk (&lt;60%)</span>
            </div>
          </SectionCard>
        </div>

        {/* Right: scatter + components */}
        <div className="col-span-12 space-y-6 xl:col-span-4">
          <SectionCard title="Coverage vs Class Outcome">
            <ScatterPlot series={COVERAGE_OUTCOME} xTitle="Syllabus / SLO Coverage (%)" yTitle="Student Mastery (%)" height={300} />
          </SectionCard>
          <SectionCard title="Teaching Quality Components" action={<span className="text-xs text-gray-400">How it&apos;s calculated</span>}>
            <div className="space-y-3">
              {TQ_COMPONENTS.map((c) => (
                <div key={c.label}>
                  <div className="mb-1 flex items-center justify-between">
                    <span className="text-sm text-gray-700 dark:text-gray-300">{c.label}</span>
                    <span className="text-xs text-gray-500">{c.value}% <span className="text-success-600">▲ {c.delta}</span></span>
                  </div>
                  <ProgressBar value={c.value} tone={c.value >= 80 ? "success" : c.value >= 70 ? "brand" : "warning"} />
                  <p className="mt-0.5 text-[11px] text-gray-400">{c.sub}</p>
                </div>
              ))}
              <div className="mt-2 flex items-center justify-between rounded-xl bg-brand-25 p-3 dark:bg-brand-500/10">
                <span className="text-sm font-medium text-gray-800 dark:text-white/90">Overall Teaching Quality Score</span>
                <span className="text-xl font-bold text-brand-500">{TQ_OVERALL}% <span className="text-xs text-success-600">▲ 5%</span></span>
              </div>
            </div>
          </SectionCard>
        </div>

        {/* Key risks */}
        <div className="col-span-12 xl:col-span-6">
          <SectionCard title="Key Risks & Support Needs" action={<Link href="/admin/interventions" className="text-xs font-medium text-brand-500">View all risks →</Link>}>
            <div className="space-y-2">
              {KEY_RISKS.map((r) => (
                <div key={r.text} className="flex items-start justify-between gap-3 rounded-xl border border-gray-100 p-3 dark:border-gray-800">
                  <div className="flex items-start gap-2.5">
                    <span className={r.level === "Positive" ? "text-success-500" : r.level === "High" ? "text-error-500" : "text-warning-500"}>{r.level === "Positive" ? "✓" : "⚠"}</span>
                    <div><p className="text-sm font-medium text-gray-800 dark:text-white/90">{r.text}</p><p className="text-xs text-gray-400">{r.sub}</p></div>
                  </div>
                  <Pill tone={riskTone[r.level]}>{r.level}</Pill>
                </div>
              ))}
            </div>
          </SectionCard>
        </div>

        {/* Coordinator actions + observations */}
        <div className="col-span-12 xl:col-span-6">
          <SectionCard title="Coordinator — Recommended Actions">
            <div className="space-y-2">
              {COORD_ACTIONS.map((a) => (
                <div key={a.text} className="flex items-center justify-between rounded-xl border border-gray-100 p-3 dark:border-gray-800">
                  <span className="text-sm text-gray-700 dark:text-gray-300">{a.text}</span>
                  <Pill tone={riskTone[a.level]}>{a.level}</Pill>
                </div>
              ))}
            </div>
          </SectionCard>

          <SectionCard title="Recent Observations" className="mt-6" action={<ObservationForm />}>
            <div className="space-y-3">
              {TQ_OBSERVATIONS.map((o) => (
                <div key={o.text} className="flex items-start justify-between gap-3">
                  <div className="flex items-start gap-2.5">
                    <Avatar name={o.who} size={28} />
                    <div><p className="text-sm text-gray-700 dark:text-gray-300">{o.text}</p><p className="text-xs text-gray-400">{o.who}</p></div>
                  </div>
                  <span className="shrink-0 text-xs text-gray-400">{o.when}</span>
                </div>
              ))}
            </div>
          </SectionCard>
        </div>

        {/* Engine footer */}
        <div className="col-span-12">
          <SectionCard title="How the engine scores teaching quality">
            <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
              {[
                ["📚", "Classroom Progress", "Lesson delivery vs plan, class engagement, instructional time"],
                ["🎯", "SLO Coverage", "SLO completion rate and depth of learning evidence"],
                ["📈", "Student Outcomes", "Assessments, mastery, growth and improvement trends"],
                ["🔮", "Readiness Predictions", "Board readiness model based on performance & coverage"],
                ["✅", "Checking Timeliness", "Homework & assessments checked within target time"],
                ["🔁", "Intervention Follow-through", "Implementation and impact of assigned interventions"],
              ].map(([i, t, d]) => (
                <div key={t} className="flex items-start gap-3 rounded-xl border border-gray-100 p-3 dark:border-gray-800">
                  <span className="text-lg">{i}</span>
                  <div><p className="text-sm font-medium text-gray-800 dark:text-white/90">{t}</p><p className="text-xs text-gray-400">{d}</p></div>
                </div>
              ))}
            </div>
          </SectionCard>
        </div>
      </div>
    </div>
  );
}
