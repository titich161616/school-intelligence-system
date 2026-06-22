"use client";
import React, { createContext, useContext, useEffect, useState } from "react";
import { INTERVENTIONS, Intervention } from "@/lib/mock";

type Ctx = { items: Intervention[]; add: (i: Intervention) => void };
const InterventionsContext = createContext<Ctx>({ items: INTERVENTIONS, add: () => {} });
export const useInterventions = () => useContext(InterventionsContext);

const KEY = "sis_interventions";

export function InterventionsProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<Intervention[]>(INTERVENTIONS);

  useEffect(() => {
    try {
      const stored = localStorage.getItem(KEY);
      if (stored) setItems(JSON.parse(stored));
    } catch {}
  }, []);

  const add = (i: Intervention) =>
    setItems((prev) => {
      const next = [i, ...prev];
      try {
        localStorage.setItem(KEY, JSON.stringify(next));
      } catch {}
      return next;
    });

  return <InterventionsContext.Provider value={{ items, add }}>{children}</InterventionsContext.Provider>;
}
