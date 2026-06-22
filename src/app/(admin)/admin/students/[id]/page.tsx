import type { Metadata } from "next";
import { notFound } from "next/navigation";
import StudentTwinView from "@/components/school/StudentTwinView";
import { STUDENTS } from "@/lib/mock";

export const metadata: Metadata = { title: "Student Digital Twin | School Intelligence System" };

export default async function AdminStudentTwin({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const s = STUDENTS.find((x) => x.id === id);
  if (!s) return notFound();
  return <StudentTwinView s={s} backHref="/admin/students" links={{ lesson: "/admin/interventions", practice: "/admin/interventions", message: "/admin/messages" }} />;
}
