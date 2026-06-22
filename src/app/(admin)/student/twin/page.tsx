import type { Metadata } from "next";
import Link from "next/link";
import StudentTwinView from "@/components/school/StudentTwinView";
import { ActionButton } from "@/components/school/Toast";
import { STUDENTS } from "@/lib/mock";

export const metadata: Metadata = { title: "My Digital Twin | School Intelligence System" };

export default function StudentTwinPage() {
  const s = STUDENTS[0]; // Ayesha
  return (
    <StudentTwinView
      s={s}
      backHref="/student"
      links={{ lesson: "/student/lessons", practice: "/student/practice", message: "/student/messages" }}
      headerActions={
        <>
          <ActionButton toast="Progress report downloaded" tone="info" className="rounded-lg border border-gray-200 px-4 py-2.5 text-sm font-medium text-gray-700 hover:bg-gray-50 dark:border-gray-700 dark:text-gray-300">Download Report</ActionButton>
          <Link href="/student/practice" className="rounded-lg bg-brand-500 px-4 py-2.5 text-sm font-medium text-white hover:bg-brand-600">Practice Weak Topics</Link>
        </>
      }
    />
  );
}
