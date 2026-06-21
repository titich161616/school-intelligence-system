import type { Metadata } from "next";
import Inbox from "@/components/school/Inbox";
import { CONVERSATIONS } from "@/lib/mock";

export const metadata: Metadata = { title: "Messages | School Intelligence System" };

export default function AdminMessagesPage() {
  return <Inbox title="Messages" subtitle="Conversations with teachers and staff across the school." conversations={CONVERSATIONS.admin} />;
}
