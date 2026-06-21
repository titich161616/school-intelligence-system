"use client";
import AssistantChat, { AiReply } from "@/components/school/AssistantChat";

function respond(): AiReply {
  return {
    sections: [
      { label: "Areas of Weakness", body: "Fractions (below 50%) and word problems are the main gaps in Mathematics right now." },
      { label: "Recommended Activities", body: "15 minutes of fraction practice on 3 evenings; use the page-24 worksheet shared in Home Support." },
      { label: "Revision Plan", body: "Mon: comparing fractions · Wed: fraction↔decimal · Fri: mixed practice quiz." },
      { label: "Improvement Strategies", body: "Ask Ayesha to explain each answer in her own words; celebrate small wins to build confidence." },
      { label: "Progress Tracking", body: "I'll monitor quiz scores and update you automatically — expect a noticeable lift within 2 weeks." },
    ],
  };
}

export default function ParentAssistantPage() {
  return (
    <AssistantChat
      title="AI Parent Assistant"
      subtitle="Personalized, AI-powered guidance for supporting your child at home."
      greeting="Hi! I'm your AI assistant. Ask me anything about Ayesha's learning — for example, how to help with a subject she's finding difficult."
      suggestions={[
        "My child is struggling in Mathematics. What should I do?",
        "How can I help with reading comprehension at home?",
        "What should we focus on before the next exam?",
        "How is Ayesha's motivation trending?",
      ]}
      respond={respond}
    />
  );
}
