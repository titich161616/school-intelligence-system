"use client";
import AssistantChat, { AiReply } from "@/components/school/AssistantChat";

function respond(q: string): AiReply {
  const lower = q.toLowerCase();
  if (lower.includes("fraction")) {
    return {
      sections: [
        { label: "Quick explanation", body: "A fraction shows part of a whole. The bottom number is how many equal parts; the top is how many you have." },
        { label: "Worked example", body: "3/4 means 3 of 4 equal parts. As a decimal, 3 ÷ 4 = 0.75." },
        { label: "Try this", body: "Which is bigger, 2/3 or 3/5? Tip: make the denominators the same first." },
      ],
    };
  }
  return { text: "Great question! Let's break it down step by step. Tell me which part feels tricky, or tap a topic and I'll create a mini-lesson and a practice question for you." };
}

export default function StudentTutorPage() {
  return (
    <AssistantChat
      title="AI Learning Assistant"
      subtitle="Your 24/7 personal tutor — instant help, adaptive practice and revision."
      greeting="Hey Ayesha 👋 I'm your AI tutor. Ask me to explain anything, or pick a topic and I'll help you practise."
      suggestions={[
        "Explain how to compare fractions",
        "Give me a practice question on decimals",
        "Help me revise for my Maths quiz",
        "Why do we need equivalent fractions?",
      ]}
      respond={respond}
    />
  );
}
