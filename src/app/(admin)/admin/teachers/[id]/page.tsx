"use client";
import { useParams } from "next/navigation";
import TeacherProfileView from "@/components/school/TeacherProfileView";

export default function AdminTeacherProfile() {
  const params = useParams();
  return <TeacherProfileView teacherId={params?.id as string} backHref="/admin/teaching-quality" />;
}
