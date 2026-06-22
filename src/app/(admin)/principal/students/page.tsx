"use client";
import { useMemo, useState } from "react";
import Link from "next/link";
import { PageHeader, SectionCard, ProgressBar, Avatar, Pill, Tone } from "@/components/school/ui";
import { Sparkline } from "@/components/school/charts";
import { STUDENTS, GRADE_SNAPSHOT, teacherSlug } from "@/lib/mock";

const riskTone: Record<string, Tone> = { low: "success", watch: "warning", high: "error" };
const riskLabel: Record<string, string> = { low: "On Track", watch: "Watch", high: "At Risk" };

export default function PrincipalStudentsByGrade() {
  // group students by "grade section"
  const groups = useMemo(() => {
    const map = new Map<string, typeof STUDENTS>();
    for (const s of STUDENTS) {
      const key = `Grade ${s.grade} ${s.section}`;
      if (!map.has(key)) map.set(key, []);
      map.get(key)!.push(s);
    }
    // order by GRADE_SNAPSHOT order, then any extras
    const order = GRADE_SNAPSHOT.map((g) => g.gs);
    return [...map.entries()].sort((a, b) => order.indexOf(a[0]) - order.indexOf(b[0]));
  }, []);

  const [active, setActive] = useState<string>(groups[0]?.[0] ?? "");
  const meta = (gs: string) => GRADE_SNAPSHOT.find((g) => g.gs === gs);

  const totalStudents = STUDENTS.length;
  const totalAtRisk = STUDENTS.filter((s) => s.risk === "high").length;

  return (
    <div>
      <PageHeader title="Students by Grade" subtitle="Every grade and section, with its own roster, performance and risk profile." badge={<Pill tone="brand">{groups.length} sections · {totalStudents} students</Pill>} />

      {/* Grade / section overview cards */}
      <div className="mb-6 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {groups.map(([gs, list]) => {
          const m = meta(gs);
          const avg = Math.round(list.reduce((a, s) => a + s.mastery, 0) / list.length);
          const atRisk = list.filter((s) => s.risk === "high").length;
          const isActive = active === gs;
          return (
            <button key={gs} onClick={() => setActive(gs)} className={`rounded-2xl border p-4 text-left transition ${isActive ? "border-brand-500 bg-brand-25 dark:bg-brand-500/10" : "border-gray-200 bg-white hover:border-brand-200 dark:border-gray-800 dark:bg-white/[0.03]"}`}>
              <div className="flex items-center justify-between">
                <p className="font-semibold text-gray-800 dark:text-white/90">{gs}</p>
                {m && <Pill tone={m.readiness === "On Track" ? "success" : "warning"}>{m.readiness}</Pill>}
              </div>
              {m && <p className="mt-0.5 text-xs text-gray-400">{m.teacher}</p>}
              <div className="mt-3 flex items-end justify-between">
                <div>
                  <p className="text-2xl font-bold text-gray-800 dark:text-white/90">{avg}%</p>
                  <p className="text-xs text-gray-400">avg mastery · {list.length} students</p>
                </div>
                <div className="text-right">
                  <p className={`text-sm font-bold ${atRisk ? "text-error-500" : "text-success-500"}`}>{atRisk}</p>
                  <p className="text-xs text-gray-400">at risk</p>
                </div>
              </div>
            </button>
          );
        })}
      </div>

      {/* Roster for the selected grade/section */}
      <SectionCard
        title={`${active} — Roster`}
        action={meta(active) ? <Link href={`/principal/teachers/${teacherSlug(meta(active)!.teacher)}`} className="text-xs font-medium text-brand-500">{meta(active)!.teacher} →</Link> : undefined}
      >
        <div className="overflow-x-auto">
          <table className="min-w-full text-sm">
            <thead className="text-xs text-gray-400">
              <tr>
                <th className="py-2 text-left font-medium">Student</th>
                <th className="py-2 text-left font-medium">Mastery</th>
                <th className="py-2 text-center font-medium">Attendance</th>
                <th className="py-2 text-center font-medium">Homework</th>
                <th className="py-2 text-left font-medium">Weak Topics</th>
                <th className="py-2 text-center font-medium">Trend</th>
                <th className="py-2 text-center font-medium">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100 dark:divide-gray-800">
              {(groups.find(([gs]) => gs === active)?.[1] ?? []).map((s) => (
                <tr key={s.id} className="hover:bg-gray-50 dark:hover:bg-white/[0.02]">
                  <td className="py-2.5">
                    <Link href={`/admin/students/${s.id}`} className="flex items-center gap-2.5 hover:text-brand-500">
                      <Avatar name={s.name} src={s.avatar} size={30} />
                      <span className="font-medium text-gray-800 dark:text-white/90">{s.name}</span>
                    </Link>
                  </td>
                  <td className="py-2.5"><div className="flex items-center gap-2"><ProgressBar className="w-20" value={s.mastery} tone={s.mastery >= 75 ? "success" : s.mastery >= 60 ? "warning" : "error"} /><span className="text-xs text-gray-500">{s.mastery}%</span></div></td>
                  <td className="py-2.5 text-center text-gray-600 dark:text-gray-300">{s.attendance}%</td>
                  <td className="py-2.5 text-center text-gray-600 dark:text-gray-300">{s.homework}%</td>
                  <td className="py-2.5 text-gray-500 dark:text-gray-400">{s.weakTopics.length ? s.weakTopics.join(", ") : "—"}</td>
                  <td className="py-2.5"><div className="flex justify-center"><Sparkline data={s.trend} color={s.trend[s.trend.length - 1] >= s.trend[0] ? "#12b76a" : "#f04438"} width={56} height={20} /></div></td>
                  <td className="py-2.5 text-center"><Pill tone={riskTone[s.risk]}>{riskLabel[s.risk]}</Pill></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-3 text-xs text-gray-400">Showing {groups.find(([gs]) => gs === active)?.[1].length ?? 0} students in {active}. School-wide: {totalAtRisk} at-risk across {totalStudents} students.</p>
      </SectionCard>
    </div>
  );
}
