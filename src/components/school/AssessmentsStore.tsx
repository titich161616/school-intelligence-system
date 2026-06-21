"use client";
import React, { createContext, useContext, useEffect, useState } from "react";
import { ASSESSMENTS, Assessment } from "@/lib/mock";

type Ctx = { items: Assessment[]; add: (a: Assessment) => void };
const AssessmentsContext = createContext<Ctx>({ items: ASSESSMENTS, add: () => {} });
export const useAssessments = () => useContext(AssessmentsContext);

const KEY = "sis_assessments";

export function AssessmentsProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<Assessment[]>(ASSESSMENTS);

  // hydrate from localStorage after mount (keeps created items across reloads)
  useEffect(() => {
    try {
      const stored = localStorage.getItem(KEY);
      if (stored) setItems(JSON.parse(stored));
    } catch {}
  }, []);

  const add = (a: Assessment) =>
    setItems((prev) => {
      const next = [a, ...prev];
      try {
        localStorage.setItem(KEY, JSON.stringify(next));
      } catch {}
      return next;
    });

  return <AssessmentsContext.Provider value={{ items, add }}>{children}</AssessmentsContext.Provider>;
}
