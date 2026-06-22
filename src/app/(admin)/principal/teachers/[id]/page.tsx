"use client";
import { useParams } from "next/navigation";
import TeacherProfileView from "@/components/school/TeacherProfileView";

export default function PrincipalTeacherProfile() {
  const params = useParams();
  return <TeacherProfileView teacherId={params?.id as string} backHref="/principal/teachers" />;
}
