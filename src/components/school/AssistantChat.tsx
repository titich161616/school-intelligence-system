"use client";
import { useState } from "react";
import { PageHeader, SectionCard, Pill } from "@/components/school/ui";

export type AiReply = { text?: string; sections?: { label: string; body: string }[] };
type Msg = { role: "user"; text: string } | { role: "ai"; reply: AiReply };

export default function AssistantChat({
  title,
  subtitle,
  greeting,
  suggestions,
  respond,
}: {
  title: string;
  subtitle: string;
  greeting: string;
  suggestions: string[];
  respond: (q: string) => AiReply;
}) {
  const [messages, setMessages] = useState<Msg[]>([{ role: "ai", reply: { text: greeting } }]);
  const [input, setInput] = useState("");

  const send = (text: string) => {
    if (!text.trim()) return;
    setMessages((m) => [...m, { role: "user", text }, { role: "ai", reply: respond(text) }]);
    setInput("");
  };

  return (
    <div>
      <PageHeader title={title} subtitle={subtitle} badge={<Pill tone="brand">AI</Pill>} />

      <div className="grid grid-cols-12 gap-6">
        <div className="col-span-12 xl:col-span-8">
          <div className="flex h-[600px] flex-col rounded-2xl border border-gray-200 bg-white dark:border-gray-800 dark:bg-white/[0.03]">
            <div className="flex-1 space-y-4 overflow-y-auto p-5">
              {messages.map((m, i) =>
                m.role === "user" ? (
                  <div key={i} className="flex justify-end">
                    <div className="max-w-[80%] rounded-2xl bg-brand-500 px-4 py-3 text-sm text-white">{m.text}</div>
                  </div>
                ) : (
                  <div key={i} className="flex justify-start">
                    <div className="max-w-[85%] rounded-2xl border border-gray-100 bg-gray-50 px-4 py-3 text-sm text-gray-700 dark:border-gray-800 dark:bg-white/[0.03] dark:text-gray-300">
                      {m.reply.text && <p>{m.reply.text}</p>}
                      {m.reply.sections && (
                        <div className="space-y-2.5">
                          {m.reply.sections.map((s) => (
                            <div key={s.label}>
                              <span className="inline-flex rounded-md bg-brand-50 px-2 py-0.5 text-xs font-medium text-brand-600 dark:bg-brand-500/15 dark:text-brand-400">{s.label}</span>
                              <p className="mt-1 text-sm text-gray-600 dark:text-gray-300">{s.body}</p>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>
                )
              )}
            </div>
            <div className="border-t border-gray-100 p-4 dark:border-gray-800">
              <div className="flex items-center gap-2">
                <input
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={(e) => e.key === "Enter" && send(input)}
                  placeholder="Ask a question…"
                  className="flex-1 rounded-lg border border-gray-200 bg-transparent px-4 py-2.5 text-sm text-gray-700 focus:border-brand-300 focus:outline-none dark:border-gray-700 dark:text-gray-300"
                />
                <button onClick={() => send(input)} className="rounded-lg bg-brand-500 px-4 py-2.5 text-sm font-medium text-white hover:bg-brand-600">Send</button>
              </div>
            </div>
          </div>
        </div>

        <div className="col-span-12 xl:col-span-4">
          <SectionCard title="Try asking">
            <div className="space-y-2">
              {suggestions.map((q) => (
                <button key={q} onClick={() => send(q)} className="flex w-full items-start gap-2 rounded-xl border border-gray-100 p-3 text-left text-sm text-gray-700 transition hover:border-brand-200 hover:bg-brand-25 dark:border-gray-800 dark:text-gray-300 dark:hover:bg-brand-500/10">
                  <span className="text-brand-500">›</span> {q}
                </button>
              ))}
            </div>
          </SectionCard>
        </div>
      </div>
    </div>
  );
}
