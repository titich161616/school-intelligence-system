import Link from "next/link";
import Image from "next/image";
import { SectionCard, MetricCard, ProgressBar, Pill, Donut } from "@/components/school/ui";
import { CreateInterventionButton } from "@/components/school/InterventionDialog";
import { LineTrend, RadarMastery } from "@/components/school/charts";
import { Student, MASTERY_TOPICS } from "@/lib/mock";

export default function StudentTwinView({
  s,
  backHref,
  headerActions,
  links,
}: {
  s: Student;
  backHref: string;
  headerActions?: React.ReactNode;
  links?: { lesson: string; practice: string; message: string };
}) {
  const L = links ?? { lesson: "/teacher/lesson-support", practice: "/teacher/lesson-support", message: "/teacher/messages" };
  const radar = [Math.max(40, s.mastery - 20), s.mastery - 10, 85, 78, 70, Math.max(35, s.mastery - 25)];
  const recommended = [
    { icon: "📘", text: "Assign Fractions micro-lesson pathway", href: L.lesson },
    { icon: "✏️", text: "Targeted practice set — 15 min/day", href: L.practice },
    { icon: "📞", text: "Share progress with parent before PTM", href: L.message },
  ];
  const first = s.name.split(" ")[0];
  const timeline = [
    { icon: "📝", text: `Scored ${s.mastery}% on Chapter Quiz — Fractions & Decimals`, time: "2 days ago" },
    { icon: "📚", text: `Completed micro-lesson: ${s.weakTopics[0] ?? "Equivalent Fractions"}`, time: "3 days ago" },
    ...(s.risk === "high" ? [{ icon: "🎯", text: "Intervention plan created by Ms. Ayesha", time: "4 days ago" }] : []),
    { icon: "✅", text: `Homework submitted (${s.homework}%)`, time: "5 days ago" },
    { icon: "🟢", text: `Attendance this week: ${s.attendance}%`, time: "This week" },
    { icon: "👁", text: `Teacher observation logged for ${first}`, time: "Last week" },
  ];

  return (
    <div>
      <Link href={backHref} className="mb-4 inline-flex items-center gap-1 text-sm text-gray-500 hover:text-brand-500 dark:text-gray-400">← Back to students</Link>

      <div className="mb-6 flex flex-col gap-4 rounded-2xl border border-gray-200 bg-white p-5 dark:border-gray-800 dark:bg-white/[0.03] sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-4">
          {s.avatar && <Image src={s.avatar} alt={s.name} width={64} height={64} className="size-16 rounded-2xl object-cover" />}
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-xl font-semibold text-gray-800 dark:text-white/90">{s.name}</h1>
              <Pill tone={s.risk === "high" ? "error" : s.risk === "watch" ? "warning" : "success"}>
                {s.risk === "high" ? "High risk" : s.risk === "watch" ? "Watch" : "On track"}
              </Pill>
            </div>
            <p className="text-sm text-gray-500 dark:text-gray-400">Grade {s.grade} · Section {s.section} · Digital Twin continuously updated</p>
          </div>
        </div>
        <div className="flex gap-2">
          {headerActions ?? (
            <>
              <Link href={L.lesson} className="rounded-lg border border-gray-200 px-4 py-2.5 text-sm font-medium text-gray-700 hover:bg-gray-50 dark:border-gray-700 dark:text-gray-300">Assign Micro-Lessons</Link>
              <CreateInterventionButton
                student={s.name}
                risk={s.risk === "low" ? "watch" : s.risk}
                reason={s.weakTopics.length ? `Weak in ${s.weakTopics.join(", ")}` : "Needs support"}
                suggested={["Assign micro-lessons + targeted practice", "Small-group remediation", "Parent involvement + home support"]}
              />
            </>
          )}
        </div>
      </div>

      <div className="mb-6 grid grid-cols-2 gap-4 xl:grid-cols-4">
        <MetricCard tone="brand" label="Overall Mastery" value={`${s.mastery}%`} delta={{ value: "4%", up: true }} />
        <MetricCard tone="success" label="Attendance" value={`${s.attendance}%`} />
        <MetricCard tone="warning" label="Homework" value={`${s.homework}%`} />
        <MetricCard tone="purple" label="Predicted Readiness" value={`${Math.round(s.mastery * 0.9)}%`} sub="Board exam projection" />
      </div>

      {/* Academic Health Score — composite (per School Intelligence OS) */}
      {(() => {
        const components = [
          { label: "Attendance", value: s.attendance },
          { label: "Performance", value: s.mastery },
          { label: "Participation", value: Math.min(99, Math.round(s.attendance * 0.97)) },
          { label: "Assessments", value: Math.max(40, Math.round((s.mastery + s.homework) / 2) - 4) },
          { label: "Homework", value: s.homework },
        ];
        const score = Math.round(components.reduce((a, c) => a + c.value, 0) / components.length);
        return (
          <div className="mb-6">
            <SectionCard title="Academic Health Score" action={<Pill tone={score >= 75 ? "success" : score >= 60 ? "warning" : "error"}>Live composite</Pill>}>
              <div className="flex flex-col gap-6 lg:flex-row lg:items-center">
                <div className="flex items-center gap-4">
                  <Donut value={score} label="Health" tone={score >= 75 ? "success" : score >= 60 ? "warning" : "error"} size={120} />
                  <div className="max-w-[180px]">
                    <p className="text-sm font-medium text-gray-800 dark:text-white/90">Single actionable indicator</p>
                    <p className="text-xs text-gray-400">Combines attendance, performance, participation, assessments and homework.</p>
                  </div>
                </div>
                <div className="grid flex-1 grid-cols-1 gap-3 sm:grid-cols-2">
                  {components.map((c) => (
                    <div key={c.label}>
                      <div className="mb-1 flex justify-between text-sm">
                        <span className="text-gray-600 dark:text-gray-300">{c.label}</span>
                        <span className="font-medium text-gray-700 dark:text-gray-300">{c.value}%</span>
                      </div>
                      <ProgressBar value={c.value} tone={c.value >= 80 ? "success" : c.value >= 60 ? "brand" : "warning"} />
                    </div>
                  ))}
                </div>
              </div>
            </SectionCard>
          </div>
        );
      })()}

      <div className="grid grid-cols-12 gap-6">
        <div className="col-span-12 xl:col-span-8">
          <SectionCard title="Mastery Over Time" action={<span className="text-xs text-gray-400">Last 6 assessments</span>}>
            <LineTrend categories={["Mar", "Apr", "Apr", "May", "May", "Jun"]} series={[{ name: "Mastery", data: s.trend }]} height={240} />
          </SectionCard>

          <SectionCard title="Topic Mastery" className="mt-6">
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
              <RadarMastery
                categories={MASTERY_TOPICS}
                series={[{ name: s.name.split(" ")[0], data: radar }, { name: "Class avg", data: [70, 68, 80, 75, 72, 60] }]}
                height={280}
              />
              <div className="space-y-3">
                {MASTERY_TOPICS.map((t, i) => (
                  <div key={t}>
                    <div className="mb-1 flex justify-between text-sm">
                      <span className="text-gray-600 dark:text-gray-300">{t}</span>
                      <span className="font-medium text-gray-700 dark:text-gray-300">{radar[i]}%</span>
                    </div>
                    <ProgressBar value={radar[i]} tone={radar[i] >= 75 ? "success" : radar[i] >= 55 ? "warning" : "error"} />
                  </div>
                ))}
              </div>
            </div>
          </SectionCard>

          <SectionCard title="Activity Timeline" className="mt-6" action={<span className="text-xs text-gray-400">Recent</span>}>
            <ol className="relative space-y-4 border-l border-gray-100 pl-5 dark:border-gray-800">
              {timeline.map((e, i) => (
                <li key={i} className="relative">
                  <span className="absolute -left-[26px] flex size-6 items-center justify-center rounded-full bg-white text-sm dark:bg-gray-900">{e.icon}</span>
                  <div className="flex items-start justify-between gap-3">
                    <p className="text-sm text-gray-700 dark:text-gray-300">{e.text}</p>
                    <span className="shrink-0 text-xs text-gray-400">{e.time}</span>
                  </div>
                </li>
              ))}
            </ol>
          </SectionCard>
        </div>

        <div className="col-span-12 space-y-6 xl:col-span-4">
          <SectionCard title="Readiness Score">
            <div className="flex flex-col items-center">
              <Donut value={Math.round(s.mastery * 0.9)} label="Readiness" tone={s.mastery >= 75 ? "success" : "warning"} size={150} />
              <p className="mt-3 text-center text-xs text-gray-400">Combines mastery, coverage and assessment trends</p>
            </div>
          </SectionCard>

          <SectionCard title="Weak Topics">
            {s.weakTopics.length ? (
              <div className="space-y-2">
                {s.weakTopics.map((t) => (
                  <div key={t} className="flex items-center justify-between rounded-lg border border-gray-100 px-3 py-2.5 dark:border-gray-800">
                    <span className="text-sm text-gray-700 dark:text-gray-300">{t}</span>
                    <Pill tone="error">Needs support</Pill>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-sm text-gray-400">No weak topics flagged — performing at or above target.</p>
            )}
          </SectionCard>

          <SectionCard title="Recommended Actions">
            <ul className="space-y-2 text-sm">
              {recommended.map((r) => (
                <li key={r.text}>
                  <Link href={r.href} className="flex items-center gap-3 rounded-lg border border-gray-100 p-2.5 transition hover:border-brand-200 hover:bg-brand-25 dark:border-gray-800 dark:hover:bg-brand-500/10">
                    <span>{r.icon}</span>
                    <span className="flex-1 text-gray-700 dark:text-gray-300">{r.text}</span>
                    <span className="text-brand-500">→</span>
                  </Link>
                </li>
              ))}
            </ul>
          </SectionCard>
        </div>
      </div>
    </div>
  );
}
