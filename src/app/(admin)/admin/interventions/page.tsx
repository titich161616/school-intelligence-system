import type { Metadata } from "next";
import Link from "next/link";
import { PageHeader, MetricCard, SectionCard, Avatar, Pill, Tone } from "@/components/school/ui";
import { ActionButton } from "@/components/school/Toast";
import { INTERVENTIONS } from "@/lib/mock";

export const metadata: Metadata = { title: "Interventions | School Intelligence System" };

const statusTone: Record<string, Tone> = { Open: "warning", "In progress": "brand", Resolved: "success" };

export default function InterventionsPage() {
  return (
    <div>
      <PageHeader
        title="Intervention Center"
        subtitle="Predicted academic risk turned into clear, trackable intervention plans."
        actions={<ActionButton toast="New intervention plan started" className="rounded-lg bg-brand-500 px-4 py-2.5 text-sm font-medium text-white hover:bg-brand-600">+ New Intervention</ActionButton>}
      />

      <div className="mb-6 grid grid-cols-2 gap-4 xl:grid-cols-4">
        <MetricCard tone="error" label="High Risk" value="3" sub="Need action now" />
        <MetricCard tone="warning" label="On Watch" value="2" />
        <MetricCard tone="brand" label="In Progress" value="2" />
        <MetricCard tone="success" label="Resolved (term)" value="18" />
      </div>

      <SectionCard title="Active Intervention Plans">
        <div className="overflow-x-auto rounded-xl border border-gray-100 dark:border-gray-800">
          <table className="min-w-full text-sm">
            <thead className="bg-gray-50 text-xs text-gray-500 dark:bg-white/[0.03] dark:text-gray-400">
              <tr>
                <th className="px-4 py-3 text-left font-medium">Student</th>
                <th className="px-4 py-3 text-left font-medium">Risk</th>
                <th className="px-4 py-3 text-left font-medium">Reason</th>
                <th className="px-4 py-3 text-left font-medium">Recommended Action</th>
                <th className="px-4 py-3 text-left font-medium">Owner</th>
                <th className="px-4 py-3 text-left font-medium">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100 dark:divide-gray-800">
              {INTERVENTIONS.map((it) => (
                <tr key={it.student} className="hover:bg-gray-50 dark:hover:bg-white/[0.02]">
                  <td className="px-4 py-3.5">
                    <Link href={`/admin/students/${it.student.toLowerCase().replace(/\s+/g, "-")}`} className="flex items-center gap-2.5 hover:text-brand-500">
                      <Avatar name={it.student} size={32} />
                      <span className="font-medium text-gray-800 hover:text-brand-500 dark:text-white/90">{it.student}</span>
                    </Link>
                  </td>
                  <td className="px-4 py-3.5"><Pill tone={it.risk === "high" ? "error" : "warning"}>{it.risk}</Pill></td>
                  <td className="px-4 py-3.5 text-gray-600 dark:text-gray-300">{it.reason}</td>
                  <td className="px-4 py-3.5 text-gray-600 dark:text-gray-300">{it.action}</td>
                  <td className="px-4 py-3.5 text-gray-600 dark:text-gray-300">{it.owner}</td>
                  <td className="px-4 py-3.5"><Pill tone={statusTone[it.status]}>{it.status}</Pill></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </SectionCard>
    </div>
  );
}
