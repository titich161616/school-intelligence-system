import type { Metadata } from "next";
import Inbox from "@/components/school/Inbox";
import { CONVERSATIONS } from "@/lib/mock";

export const metadata: Metadata = { title: "Messages | School Intelligence System" };

export default function StudentMessagesPage() {
  return <Inbox title="Messages" subtitle="Messages from your teachers." conversations={CONVERSATIONS.student} />;
}
