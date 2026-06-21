import type { Metadata } from "next";
import WellbeingView from "@/components/school/WellbeingView";

export const metadata: Metadata = { title: "My Wellbeing | School Intelligence System" };

export default function StudentWellbeingPage() {
  return <WellbeingView title="My Wellbeing" subtitle="How you're feeling about learning — confidence, motivation and engagement." who="You're" />;
}
