import { PageHeader, SectionCard, MetricCard, Donut, Pill, Tone } from "@/components/school/ui";
import { LineTrend } from "@/components/school/charts";
import { WELLBEING, WELLBEING_SIGNALS } from "@/lib/mock";

export default function WellbeingView({
  title,
  subtitle,
  who = "This student",
}: {
  title: string;
  subtitle: string;
  who?: string;
}) {
  const riskTone: Tone = WELLBEING.risk === "Low" ? "success" : WELLBEING.risk === "Medium" ? "warning" : "error";

  return (
    <div>
      <PageHeader title={title} subtitle={subtitle} badge={<Pill tone="purple">Beyond grades</Pill>} />

      <div className="grid grid-cols-2 gap-4 xl:grid-cols-4">
        <MetricCard tone="brand" label="Confidence" value={`${WELLBEING.confidence}%`} delta={{ value: "3%", up: true }} />
        <MetricCard tone="warning" label="Motivation" value={`${WELLBEING.motivation}%`} delta={{ value: "6%", up: false }} />
        <MetricCard tone="success" label="Engagement" value={`${WELLBEING.engagement}%`} delta={{ value: "2%", up: true }} />
        <MetricCard tone={riskTone} label="Academic Stress" value={`${WELLBEING.academicStress}%`} sub={`Academic risk: ${WELLBEING.risk}`} delta={{ value: "3%", up: false }} />
      </div>

      <div className="mt-6 grid grid-cols-12 gap-6">
        <div className="col-span-12 xl:col-span-8">
          <SectionCard title="Wellbeing Over Time">
            <LineTrend
              categories={["Jan", "Feb", "Mar", "Apr", "May", "Jun"]}
              series={[
                { name: "Confidence", data: WELLBEING.trend.confidence },
                { name: "Motivation", data: WELLBEING.trend.motivation },
                { name: "Engagement", data: WELLBEING.trend.engagement },
                { name: "Academic Stress", data: WELLBEING.trend.academicStress },
              ]}
              colors={["#465fff", "#f79009", "#12b76a", "#f04438"]}
              height={280}
            />
          </SectionCard>
        </div>

        <div className="col-span-12 xl:col-span-4">
          <SectionCard title="Overall Wellbeing">
            <div className="flex flex-col items-center">
              <Donut value={Math.round((WELLBEING.confidence + WELLBEING.motivation + WELLBEING.engagement) / 3)} label="Wellbeing" tone="purple" size={150} />
              <p className="mt-3 text-center text-xs text-gray-400">{who} is building healthy learning habits.</p>
            </div>
          </SectionCard>
        </div>

        <div className="col-span-12">
          <SectionCard title="AI Detection — Early Signals" >
            <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
              {WELLBEING_SIGNALS.map((s) => (
                <div key={s.label} className={`rounded-xl border p-4 ${
                  s.status === "clear" ? "border-success-200 bg-success-50 dark:border-success-500/20 dark:bg-success-500/10"
                  : "border-warning-200 bg-warning-50 dark:border-warning-500/20 dark:bg-warning-500/10"
                }`}>
                  <div className="flex items-center justify-between">
                    <p className="text-sm font-medium text-gray-800 dark:text-white/90">{s.label}</p>
                    <Pill tone={s.status === "clear" ? "success" : "warning"}>{s.status === "clear" ? "Clear" : "Watch"}</Pill>
                  </div>
                  <p className="mt-1.5 text-xs text-gray-500 dark:text-gray-400">{s.note}</p>
                </div>
              ))}
            </div>
            <p className="mt-4 rounded-xl bg-brand-25 p-3 text-sm text-gray-600 dark:bg-brand-500/10 dark:text-gray-300">
              Early detection turns wellbeing data into proactive support — building better learners, not just better scores.
            </p>
          </SectionCard>
        </div>
      </div>
    </div>
  );
}
