import type { Metadata } from "next";
import Inbox from "@/components/school/Inbox";
import { CONVERSATIONS } from "@/lib/mock";

export const metadata: Metadata = { title: "Messages | School Intelligence System" };

export default function ParentMessagesPage() {
  return <Inbox title="Messages" subtitle="Direct line to your child's teachers." conversations={CONVERSATIONS.parent} />;
}
