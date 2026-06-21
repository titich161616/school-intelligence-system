"use client";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { ChevronLeftIcon, EyeCloseIcon, EyeIcon } from "@/icons";

const DEMO = [
  { label: "Coordinator", base: "/admin", tone: "purple" },
  { label: "Principal", base: "/principal", tone: "purple" },
  { label: "School Owner", base: "/owner", tone: "purple" },
  { label: "Teacher", base: "/teacher", tone: "brand" },
  { label: "Parent", base: "/parent", tone: "success" },
  { label: "Student", base: "/student", tone: "warning" },
];

const toneBtn: Record<string, string> = {
  purple: "border-purple-200 text-purple-600 hover:bg-purple-50 dark:border-purple-500/30 dark:text-purple-400",
  brand: "border-brand-200 text-brand-600 hover:bg-brand-50 dark:border-brand-500/30 dark:text-brand-400",
  success: "border-success-200 text-success-600 hover:bg-success-50 dark:border-success-500/30 dark:text-success-500",
  warning: "border-warning-200 text-orange-500 hover:bg-warning-50 dark:border-warning-500/30",
};

const inputCls =
  "w-full rounded-lg border border-gray-200 bg-transparent px-4 py-2.5 text-sm text-gray-800 placeholder:text-gray-400 focus:border-brand-300 focus:outline-none focus:ring-3 focus:ring-brand-500/10 dark:border-gray-700 dark:text-white/90";

export default function SignInForm() {
  const router = useRouter();
  const [showPassword, setShowPassword] = useState(false);

  return (
    <div className="flex w-full flex-1 flex-col lg:w-1/2">
      <div className="mx-auto mb-5 w-full max-w-md pt-10 sm:pt-12">
        <Link href="/" className="inline-flex items-center text-sm text-gray-500 transition-colors hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-300">
          <ChevronLeftIcon />
          Back to home
        </Link>
      </div>
      <div className="mx-auto flex w-full max-w-md flex-1 flex-col justify-center py-8">
        <div className="mb-6">
          <h1 className="mb-2 text-2xl font-semibold text-gray-800 dark:text-white/90">Sign in</h1>
          <p className="text-sm text-gray-500 dark:text-gray-400">Welcome back. Coordinators and all staff sign in here.</p>
        </div>

        <form
          onSubmit={(e) => {
            e.preventDefault();
            router.push("/teacher");
          }}
          className="space-y-4"
        >
          <div>
            <label className="mb-1.5 block text-sm font-medium text-gray-700 dark:text-gray-300">Email</label>
            <input required type="email" placeholder="you@school.edu" className={inputCls} />
          </div>
          <div>
            <label className="mb-1.5 block text-sm font-medium text-gray-700 dark:text-gray-300">Password</label>
            <div className="relative">
              <input required type={showPassword ? "text" : "password"} placeholder="Enter your password" className={inputCls} />
              <button type="button" onClick={() => setShowPassword((s) => !s)} className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400">
                {showPassword ? <EyeIcon /> : <EyeCloseIcon />}
              </button>
            </div>
          </div>
          <div className="flex items-center justify-between">
            <label className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400">
              <input type="checkbox" className="size-4 rounded border-gray-300 text-brand-500 focus:ring-brand-500" /> Keep me signed in
            </label>
            <Link href="/reset-password" className="text-sm text-brand-500 hover:text-brand-600">Forgot password?</Link>
          </div>
          <button type="submit" className="w-full rounded-lg bg-brand-500 px-4 py-3 text-sm font-medium text-white transition hover:bg-brand-600">
            Sign in
          </button>
        </form>

        {/* Demo quick-entry */}
        <div className="mt-8">
          <div className="relative mb-4 text-center">
            <span className="relative z-10 bg-white px-3 text-xs uppercase tracking-wide text-gray-400 dark:bg-gray-900">Demo · continue as</span>
            <span className="absolute left-0 top-1/2 h-px w-full bg-gray-100 dark:bg-gray-800" />
          </div>
          <div className="grid grid-cols-2 gap-3">
            {DEMO.map((d) => (
              <button
                key={d.label}
                onClick={() => router.push(d.base)}
                className={`rounded-lg border px-4 py-2.5 text-sm font-medium transition ${toneBtn[d.tone]}`}
              >
                {d.label}
              </button>
            ))}
          </div>
        </div>

        <p className="mt-6 text-center text-sm text-gray-500 dark:text-gray-400">
          New here?{" "}
          <Link href="/signup" className="text-brand-500 hover:text-brand-600">Create an account</Link>
        </p>
      </div>
    </div>
  );
}
