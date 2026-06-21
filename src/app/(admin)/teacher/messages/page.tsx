import type { Metadata } from "next";
import Inbox from "@/components/school/Inbox";
import { CONVERSATIONS } from "@/lib/mock";

export const metadata: Metadata = { title: "Messages | School Intelligence System" };

export default function TeacherMessagesPage() {
  return <Inbox title="Messages" subtitle="Conversations with parents and your coordinator." conversations={CONVERSATIONS.teacher} />;
}
