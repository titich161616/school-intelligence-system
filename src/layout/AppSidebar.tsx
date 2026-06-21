"use client";
import React from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useSidebar } from "../context/SidebarContext";
import { getRoleFromPath, ROLES } from "@/lib/roles";

const AppSidebar: React.FC = () => {
  const { isExpanded, isMobileOpen, isHovered, setIsHovered } = useSidebar();
  const pathname = usePathname();
  const role = ROLES[getRoleFromPath(pathname)];
  const open = isExpanded || isHovered || isMobileOpen;

  const isActive = (path: string) =>
    path === role.base ? pathname === path : pathname === path || pathname.startsWith(path + "/");

  return (
    <aside
      className={`fixed left-0 top-0 z-50 mt-16 flex h-screen flex-col border-r border-gray-200 bg-white px-5 transition-all duration-300 ease-in-out dark:border-gray-800 dark:bg-gray-900 lg:mt-0
        ${open ? "w-[290px]" : "w-[90px]"}
        ${isMobileOpen ? "translate-x-0" : "-translate-x-full"} xl:translate-x-0`}
      onMouseEnter={() => !isExpanded && setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Brand */}
      <div className={`flex py-8 ${!open ? "justify-center" : "justify-start"}`}>
        <Link href={role.base} className="flex items-center gap-2.5">
          <span className="flex size-9 shrink-0 items-center justify-center rounded-xl bg-brand-500 text-white shadow-theme-sm">
            <svg viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
              <path d="M3 9.5 12 5l9 4.5-9 4.5-9-4.5Z" />
              <path d="M7 11.5V16c0 1.1 2.2 2.5 5 2.5s5-1.4 5-2.5v-4.5" />
              <path d="M21 9.5V15" />
            </svg>
          </span>
          {open && (
            <span className="leading-tight">
              <span className="block text-sm font-semibold text-gray-800 dark:text-white/90">School Intelligence</span>
              <span className="block text-[11px] text-gray-400">AI-native learning platform</span>
            </span>
          )}
        </Link>
      </div>

      {/* Nav */}
      <div className="no-scrollbar flex flex-col overflow-y-auto pb-10 duration-300 ease-linear">
        <nav className="flex flex-col gap-6">
          {role.nav.map((section) => (
            <div key={section.title}>
              <h2
                className={`mb-3 text-xs uppercase tracking-wider text-gray-400 ${!open ? "flex justify-center" : ""}`}
              >
                {open ? section.title : "•••"}
              </h2>
              <ul className="flex flex-col gap-1">
                {section.items.map((item) => {
                  const active = isActive(item.path);
                  return (
                    <li key={item.path}>
                      <Link
                        href={item.path}
                        className={`menu-item group ${active ? "menu-item-active" : "menu-item-inactive"} ${!open ? "lg:justify-center" : "lg:justify-start"}`}
                      >
                        <span className={active ? "menu-item-icon-active" : "menu-item-icon-inactive"}>
                          {item.icon}
                        </span>
                        {open && <span className="menu-item-text">{item.name}</span>}
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}
        </nav>

        {/* Current viewer card */}
        {open && (
          <div className="mt-8 rounded-2xl border border-gray-100 bg-gray-50 p-4 dark:border-gray-800 dark:bg-white/[0.03]">
            <div className="flex items-center gap-3">
              <Image src={role.avatar} alt={role.personName} width={40} height={40} className="size-10 rounded-full object-cover" />
              <div className="min-w-0">
                <p className="truncate text-sm font-medium text-gray-800 dark:text-white/90">{role.personName}</p>
                <p className="truncate text-xs text-gray-400">{role.personMeta}</p>
              </div>
            </div>
            <span className="mt-3 inline-flex rounded-full bg-brand-50 px-2.5 py-0.5 text-xs font-medium text-brand-600 dark:bg-brand-500/15 dark:text-brand-400">
              {role.label} view
            </span>
          </div>
        )}
      </div>
    </aside>
  );
};

export default AppSidebar;
