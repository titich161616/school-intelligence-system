"use client";
import React, { useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import { getRoleFromPath, ROLE_ORDER, ROLES } from "@/lib/roles";

export default function RoleSwitcher() {
  const pathname = usePathname();
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const active = getRoleFromPath(pathname);
  const current = ROLES[active];

  return (
    <div className="relative">
      <button
        onClick={() => setOpen((o) => !o)}
        className="flex items-center gap-2 rounded-lg border border-gray-200 bg-white px-3 py-2 text-sm font-medium text-gray-700 transition hover:bg-gray-50 dark:border-gray-700 dark:bg-gray-800 dark:text-gray-300 dark:hover:bg-white/[0.03]"
      >
        <span className="size-2 rounded-full bg-brand-500" />
        <span className="hidden sm:inline">{current.label} view</span>
        <span className="sm:hidden">{current.label}</span>
        <svg className={`size-4 transition ${open ? "rotate-180" : ""}`} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="m6 9 6 6 6-6" /></svg>
      </button>

      {open && (
        <>
          <div className="fixed inset-0 z-40" onClick={() => setOpen(false)} />
          <div className="absolute right-0 z-50 mt-2 w-64 rounded-2xl border border-gray-200 bg-white p-2 shadow-theme-lg dark:border-gray-800 dark:bg-gray-900">
            <p className="px-3 py-2 text-xs uppercase tracking-wide text-gray-400">Switch role</p>
            {ROLE_ORDER.map((r) => {
              const role = ROLES[r];
              const isActive = r === active;
              return (
                <button
                  key={r}
                  onClick={() => {
                    setOpen(false);
                    router.push(role.base);
                  }}
                  className={`flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left transition ${
                    isActive ? "bg-brand-50 dark:bg-brand-500/15" : "hover:bg-gray-50 dark:hover:bg-white/[0.03]"
                  }`}
                >
                  <span className={`flex size-9 items-center justify-center rounded-lg text-sm font-semibold ${isActive ? "bg-brand-500 text-white" : "bg-gray-100 text-gray-600 dark:bg-gray-800 dark:text-gray-300"}`}>
                    {role.label[0]}
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block text-sm font-medium text-gray-800 dark:text-white/90">{role.label}</span>
                    <span className="block truncate text-xs text-gray-400">{role.personName}</span>
                  </span>
                  {isActive && <span className="size-2 rounded-full bg-brand-500" />}
                </button>
              );
            })}
          </div>
        </>
      )}
    </div>
  );
}
