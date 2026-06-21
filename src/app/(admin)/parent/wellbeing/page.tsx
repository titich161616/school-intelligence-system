import type { Metadata } from "next";
import WellbeingView from "@/components/school/WellbeingView";

export const metadata: Metadata = { title: "Wellbeing | School Intelligence System" };

export default function ParentWellbeingPage() {
  return <WellbeingView title="Ayesha's Wellbeing" subtitle="Confidence, motivation and engagement — beyond grades." who="Ayesha" />;
}
