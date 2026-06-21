"use client";
import React from "react";
import Link from "next/link";
import Image from "next/image";

/* ============================================================ *
 *  School Intelligence — shared presentational primitives
 * ============================================================ */

export function PageHeader({
  title,
  subtitle,
  badge,
  actions,
}: {
  title: string;
  subtitle?: string;
  badge?: React.ReactNode;
  actions?: React.ReactNode;
}) {
  return (
    <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
      <div>
        <div className="flex items-center gap-3">
          <h1 className="text-xl font-semibold text-gray-800 dark:text-white/90">
            {title}
          </h1>
          {badge}
        </div>
        {subtitle && (
          <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">{subtitle}</p>
        )}
      </div>
      {actions && <div className="flex flex-wrap items-center gap-2">{actions}</div>}
    </div>
  );
}

export function Card({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div
      className={`rounded-2xl border border-gray-200 bg-white p-5 dark:border-gray-800 dark:bg-white/[0.03] ${className}`}
    >
      {children}
    </div>
  );
}

export function SectionCard({
  title,
  action,
  children,
  className = "",
  bodyClassName = "",
}: {
  title?: string;
  action?: React.ReactNode;
  children: React.ReactNode;
  className?: string;
  bodyClassName?: string;
}) {
  return (
    <div
      className={`rounded-2xl border border-gray-200 bg-white dark:border-gray-800 dark:bg-white/[0.03] ${className}`}
    >
      {title && (
        <div className="flex items-center justify-between border-b border-gray-100 px-5 py-4 dark:border-gray-800">
          <h3 className="text-base font-medium text-gray-800 dark:text-white/90">
            {title}
          </h3>
          {action}
        </div>
      )}
      <div className={`p-5 ${bodyClassName}`}>{children}</div>
    </div>
  );
}

const toneMap: Record<string, string> = {
  brand: "bg-brand-50 text-brand-600 dark:bg-brand-500/15 dark:text-brand-400",
  success: "bg-success-50 text-success-600 dark:bg-success-500/15 dark:text-success-500",
  warning: "bg-warning-50 text-warning-600 dark:bg-warning-500/15 dark:text-orange-400",
  error: "bg-error-50 text-error-600 dark:bg-error-500/15 dark:text-error-500",
  info: "bg-blue-light-50 text-blue-light-600 dark:bg-blue-light-500/15 dark:text-blue-light-500",
  purple: "bg-purple-100 text-purple-600 dark:bg-purple-500/15 dark:text-purple-400",
  light: "bg-gray-100 text-gray-600 dark:bg-white/5 dark:text-gray-300",
};

export type Tone = keyof typeof toneMap;

export function MetricCard({
  icon,
  label,
  value,
  sub,
  delta,
  tone = "brand",
}: {
  icon?: React.ReactNode;
  label: string;
  value: React.ReactNode;
  sub?: string;
  delta?: { value: string; up?: boolean };
  tone?: Tone;
}) {
  return (
    <div className="rounded-2xl border border-gray-200 bg-white p-5 dark:border-gray-800 dark:bg-white/[0.03]">
      <div className="flex items-start justify-between">
        {icon && (
          <div className={`flex size-11 items-center justify-center rounded-xl ${toneMap[tone]}`}>
            {icon}
          </div>
        )}
        {delta && (
          <span
            className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-xs font-medium ${
              delta.up
                ? "bg-success-50 text-success-600 dark:bg-success-500/15 dark:text-success-500"
                : "bg-error-50 text-error-600 dark:bg-error-500/15 dark:text-error-500"
            }`}
          >
            {delta.up ? "▲" : "▼"} {delta.value}
          </span>
        )}
      </div>
      <div className="mt-4">
        <span className="text-sm text-gray-500 dark:text-gray-400">{label}</span>
        <h4 className="mt-1 text-2xl font-bold text-gray-800 dark:text-white/90">{value}</h4>
        {sub && <p className="mt-1 text-xs text-gray-400">{sub}</p>}
      </div>
    </div>
  );
}

export function ProgressBar({
  value,
  tone = "brand",
  className = "",
}: {
  value: number;
  tone?: Tone;
  className?: string;
}) {
  const bar: Record<string, string> = {
    brand: "bg-brand-500",
    success: "bg-success-500",
    warning: "bg-warning-500",
    error: "bg-error-500",
    info: "bg-blue-light-500",
    purple: "bg-purple-500",
  };
  return (
    <div className={`h-2 w-full overflow-hidden rounded-full bg-gray-100 dark:bg-gray-800 ${className}`}>
      <div
        className={`h-full rounded-full ${bar[tone]}`}
        style={{ width: `${Math.min(100, Math.max(0, value))}%` }}
      />
    </div>
  );
}

export function Pill({
  children,
  tone = "brand",
}: {
  children: React.ReactNode;
  tone?: Tone;
}) {
  return (
    <span className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-xs font-medium ${toneMap[tone]}`}>
      {children}
    </span>
  );
}

const initialsBg = [
  "bg-brand-100 text-brand-600",
  "bg-success-50 text-success-600",
  "bg-warning-50 text-orange-500",
  "bg-purple-100 text-purple-600",
  "bg-blue-light-50 text-blue-light-600",
  "bg-error-50 text-error-600",
];

export function Avatar({
  name,
  src,
  size = 36,
}: {
  name: string;
  src?: string;
  size?: number;
}) {
  if (src) {
    return (
      <Image
        src={src}
        alt={name}
        width={size}
        height={size}
        className="rounded-full object-cover"
        style={{ width: size, height: size }}
      />
    );
  }
  const initials = name
    .split(" ")
    .map((w) => w[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();
  const idx = name.charCodeAt(0) % initialsBg.length;
  return (
    <span
      className={`flex shrink-0 items-center justify-center rounded-full text-xs font-semibold ${initialsBg[idx]}`}
      style={{ width: size, height: size }}
    >
      {initials}
    </span>
  );
}

export function QuickAction({
  icon,
  title,
  desc,
  href = "#",
  tone = "brand",
}: {
  icon: React.ReactNode;
  title: string;
  desc?: string;
  href?: string;
  tone?: Tone;
}) {
  return (
    <Link
      href={href}
      className="flex items-start gap-3 rounded-xl border border-gray-100 p-3 transition hover:border-brand-200 hover:bg-brand-25 dark:border-gray-800 dark:hover:border-brand-500/40 dark:hover:bg-brand-500/10"
    >
      <span className={`flex size-9 shrink-0 items-center justify-center rounded-lg ${toneMap[tone]}`}>
        {icon}
      </span>
      <span className="min-w-0">
        <span className="block text-sm font-medium text-gray-800 dark:text-white/90">{title}</span>
        {desc && <span className="block text-xs text-gray-500 dark:text-gray-400">{desc}</span>}
      </span>
    </Link>
  );
}

export function Donut({
  value,
  label,
  tone = "brand",
  size = 120,
}: {
  value: number;
  label?: string;
  tone?: Tone;
  size?: number;
}) {
  const stroke: Record<string, string> = {
    brand: "#465fff",
    success: "#12b76a",
    warning: "#f79009",
    error: "#f04438",
    info: "#36bffa",
    purple: "#9b8afb",
  };
  const r = size / 2 - 9;
  const c = 2 * Math.PI * r;
  return (
    <div className="relative" style={{ width: size, height: size }}>
      <svg width={size} height={size} className="-rotate-90">
        <circle cx={size / 2} cy={size / 2} r={r} strokeWidth={9} className="stroke-gray-100 dark:stroke-gray-800" fill="none" />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={r}
          strokeWidth={9}
          stroke={stroke[tone]}
          strokeLinecap="round"
          strokeDasharray={c}
          strokeDashoffset={c - (value / 100) * c}
          fill="none"
        />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <span className="text-xl font-bold text-gray-800 dark:text-white/90">{value}%</span>
        {label && <span className="text-[11px] text-gray-400">{label}</span>}
      </div>
    </div>
  );
}
