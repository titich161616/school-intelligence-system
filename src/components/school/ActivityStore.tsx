"use client";
import React, { createContext, useContext, useEffect, useState } from "react";
import { ACTIVITY_SEED, ActivityEvent, ActivityType } from "@/lib/mock";

type Ctx = { items: ActivityEvent[]; log: (e: { teacher: string; type: ActivityType; action: string }) => void };
const ActivityContext = createContext<Ctx>({ items: ACTIVITY_SEED, log: () => {} });
export const useActivity = () => useContext(ActivityContext);

const KEY = "sis_activity";

export function ActivityProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<ActivityEvent[]>(ACTIVITY_SEED);

  useEffect(() => {
    try {
      const stored = localStorage.getItem(KEY);
      if (stored) setItems(JSON.parse(stored));
    } catch {}
  }, []);

  const log: Ctx["log"] = (e) =>
    setItems((prev) => {
      const next = [{ id: `ev${Date.now()}`, time: "Just now", ...e }, ...prev];
      try {
        localStorage.setItem(KEY, JSON.stringify(next));
      } catch {}
      return next;
    });

  return <ActivityContext.Provider value={{ items, log }}>{children}</ActivityContext.Provider>;
}
