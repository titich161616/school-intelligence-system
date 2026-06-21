"use client";
import { useState } from "react";
import { PageHeader, Avatar, Pill } from "@/components/school/ui";
import { Conversation, ChatMsg } from "@/lib/mock";

export default function Inbox({
  title,
  subtitle,
  conversations,
}: {
  title: string;
  subtitle: string;
  conversations: Conversation[];
}) {
  const [threads, setThreads] = useState<Record<string, ChatMsg[]>>(
    () => Object.fromEntries(conversations.map((c) => [c.id, c.messages]))
  );
  const [activeId, setActiveId] = useState(conversations[0]?.id);
  const [input, setInput] = useState("");
  const [readIds, setReadIds] = useState<Set<string>>(new Set());

  const active = conversations.find((c) => c.id === activeId);
  const msgs = activeId ? threads[activeId] ?? [] : [];

  const openThread = (id: string) => {
    setActiveId(id);
    setReadIds((s) => new Set(s).add(id));
  };

  const send = () => {
    if (!input.trim() || !activeId) return;
    setThreads((t) => ({ ...t, [activeId]: [...(t[activeId] ?? []), { from: "me", text: input, time: "Now" }] }));
    setInput("");
  };

  return (
    <div>
      <PageHeader title={title} subtitle={subtitle} />

      <div className="grid grid-cols-12 gap-6">
        {/* Conversation list */}
        <div className="col-span-12 lg:col-span-4">
          <div className="overflow-hidden rounded-2xl border border-gray-200 bg-white dark:border-gray-800 dark:bg-white/[0.03]">
            <div className="border-b border-gray-100 px-4 py-3 text-sm font-medium text-gray-700 dark:border-gray-800 dark:text-gray-300">
              Conversations
            </div>
            <ul className="max-h-[560px] divide-y divide-gray-100 overflow-y-auto dark:divide-gray-800">
              {conversations.map((c) => {
                const unread = c.unread && !readIds.has(c.id);
                return (
                  <li key={c.id}>
                    <button
                      onClick={() => openThread(c.id)}
                      className={`flex w-full items-start gap-3 px-4 py-3.5 text-left transition ${
                        c.id === activeId ? "bg-brand-25 dark:bg-brand-500/10" : "hover:bg-gray-50 dark:hover:bg-white/[0.02]"
                      }`}
                    >
                      <div className="relative">
                        <Avatar name={c.name} src={c.avatar} />
                        {c.online && <span className="absolute -bottom-0.5 -right-0.5 size-3 rounded-full border-2 border-white bg-success-500 dark:border-gray-900" />}
                      </div>
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center justify-between gap-2">
                          <p className="truncate text-sm font-medium text-gray-800 dark:text-white/90">{c.name}</p>
                          {unread ? <span className="flex size-5 shrink-0 items-center justify-center rounded-full bg-brand-500 text-[10px] font-semibold text-white">{c.unread}</span> : null}
                        </div>
                        <p className="truncate text-xs text-gray-400">{c.role}</p>
                        <p className="mt-0.5 truncate text-xs text-gray-500 dark:text-gray-400">{c.preview}</p>
                      </div>
                    </button>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>

        {/* Thread */}
        <div className="col-span-12 lg:col-span-8">
          {active ? (
            <div className="flex h-[620px] flex-col rounded-2xl border border-gray-200 bg-white dark:border-gray-800 dark:bg-white/[0.03]">
              <div className="flex items-center gap-3 border-b border-gray-100 px-5 py-4 dark:border-gray-800">
                <Avatar name={active.name} src={active.avatar} />
                <div className="flex-1">
                  <p className="text-sm font-medium text-gray-800 dark:text-white/90">{active.name}</p>
                  <p className="text-xs text-gray-400">{active.role}</p>
                </div>
                {active.online && <Pill tone="success">● Online</Pill>}
              </div>

              <div className="flex-1 space-y-4 overflow-y-auto bg-gray-50 p-5 dark:bg-white/[0.02]">
                {msgs.map((m, i) => (
                  <div key={i} className={`flex ${m.from === "me" ? "justify-end" : "justify-start"}`}>
                    <div className="max-w-[75%]">
                      <div className={`rounded-2xl px-4 py-2.5 text-sm ${
                        m.from === "me" ? "bg-brand-500 text-white" : "border border-gray-100 bg-white text-gray-700 dark:border-gray-800 dark:bg-gray-900 dark:text-gray-300"
                      }`}>{m.text}</div>
                      <p className={`mt-1 text-[11px] text-gray-400 ${m.from === "me" ? "text-right" : ""}`}>{m.time}</p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="flex items-center gap-2 border-t border-gray-100 p-4 dark:border-gray-800">
                <input
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={(e) => e.key === "Enter" && send()}
                  placeholder="Type a message…"
                  className="flex-1 rounded-lg border border-gray-200 bg-transparent px-4 py-2.5 text-sm text-gray-700 focus:border-brand-300 focus:outline-none dark:border-gray-700 dark:text-gray-300"
                />
                <button onClick={send} className="rounded-lg bg-brand-500 px-4 py-2.5 text-sm font-medium text-white hover:bg-brand-600">Send</button>
              </div>
            </div>
          ) : (
            <div className="flex h-[620px] items-center justify-center rounded-2xl border border-gray-200 text-sm text-gray-400 dark:border-gray-800">
              Select a conversation
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
