"use client";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { ChevronLeftIcon, EyeCloseIcon, EyeIcon } from "@/icons";

type SignupRole = "student" | "teacher" | "parent";

const ROLE_CARDS: { id: SignupRole; title: string; meta: string; base: string; icon: React.ReactNode; tone: string }[] = [
  {
    id: "student", title: "Student", meta: "Practice, lessons & progress", base: "/student", tone: "warning",
    icon: <svg viewBox="0 0 24 24" className="size-8" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><path d="m12 3 9 5-9 5-9-5Z" /><path d="M5 10v5c0 1.6 3.1 3 7 3s7-1.4 7-3v-5" /></svg>,
  },
  {
    id: "teacher", title: "Teacher", meta: "Classes, assessments & grading", base: "/teacher", tone: "brand",
    icon: <svg viewBox="0 0 24 24" className="size-8" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><path d="M12 20h9M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4Z" /></svg>,
  },
  {
    id: "parent", title: "Parent", meta: "Your child's progress & support", base: "/parent", tone: "success",
    icon: <svg viewBox="0 0 24 24" className="size-8" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="8" r="3.2" /><path d="M5.5 20a6.5 6.5 0 0 1 13 0" /></svg>,
  },
];

const toneClass: Record<string, string> = {
  brand: "bg-brand-50 text-brand-500 dark:bg-brand-500/10",
  success: "bg-success-50 text-success-600 dark:bg-success-500/15",
  warning: "bg-warning-50 text-orange-500 dark:bg-warning-500/15",
};

export default function SignUpForm() {
  const router = useRouter();
  const [role, setRole] = useState<SignupRole | null>(null);
  const [showPassword, setShowPassword] = useState(false);

  const chosen = ROLE_CARDS.find((r) => r.id === role);

  /* -------- Step 1: role picker -------- */
  if (!role) {
    return (
      <div className="flex w-full flex-1 flex-col lg:w-1/2">
        <div className="mx-auto mb-5 w-full max-w-lg pt-10 sm:pt-12">
          <Link href="/" className="inline-flex items-center text-sm text-gray-500 transition-colors hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-300">
            <ChevronLeftIcon />
            Back to home
          </Link>
        </div>
        <div className="mx-auto flex w-full max-w-lg flex-1 flex-col justify-center py-8">
          <h1 className="mb-2 text-center text-2xl font-semibold text-gray-800 dark:text-white/90">I&apos;ll be using School Intelligence as a:</h1>
          <p className="mb-8 text-center text-sm text-gray-500 dark:text-gray-400">Choose your role to get started. You can switch later.</p>

          <div className="grid gap-4 sm:grid-cols-3">
            {ROLE_CARDS.map((r) => (
              <button
                key={r.id}
                onClick={() => setRole(r.id)}
                className="group flex flex-col items-center rounded-2xl border border-gray-200 p-6 text-center transition hover:border-brand-300 hover:shadow-theme-md dark:border-gray-700 dark:hover:border-brand-500/50"
              >
                <span className={`flex size-16 items-center justify-center rounded-2xl ${toneClass[r.tone]}`}>{r.icon}</span>
                <span className="mt-4 text-base font-semibold text-gray-800 dark:text-white/90">{r.title}</span>
                <span className="mt-1 text-xs text-gray-500 dark:text-gray-400">{r.meta}</span>
              </button>
            ))}
          </div>

          <div className="mt-8 rounded-xl border border-gray-100 bg-gray-50 p-4 text-center text-sm text-gray-500 dark:border-gray-800 dark:bg-white/[0.03] dark:text-gray-400">
            Are you a school <span className="font-medium text-gray-700 dark:text-gray-200">Coordinator</span>? Your account is set up by your school —{" "}
            <Link href="/signin" className="font-medium text-brand-500 hover:text-brand-600">sign in here</Link>.
          </div>

          <p className="mt-6 text-center text-sm text-gray-500 dark:text-gray-400">
            Already have an account?{" "}
            <Link href="/signin" className="text-brand-500 hover:text-brand-600">Sign in</Link>
          </p>
        </div>
      </div>
    );
  }

  /* -------- Step 2: details form -------- */
  return (
    <div className="flex w-full flex-1 flex-col lg:w-1/2">
      <div className="mx-auto mb-5 w-full max-w-md pt-10 sm:pt-12">
        <button onClick={() => setRole(null)} className="inline-flex items-center text-sm text-gray-500 transition-colors hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-300">
          <ChevronLeftIcon />
          Change role
        </button>
      </div>
      <div className="mx-auto flex w-full max-w-md flex-1 flex-col justify-center py-8">
        <div className="mb-6 flex items-center gap-3">
          <span className={`flex size-12 items-center justify-center rounded-xl ${toneClass[chosen!.tone]}`}>{chosen!.icon}</span>
          <div>
            <h1 className="text-xl font-semibold text-gray-800 dark:text-white/90">Create your {chosen!.title} account</h1>
            <p className="text-sm text-gray-500 dark:text-gray-400">{chosen!.meta}</p>
          </div>
        </div>

        <form
          onSubmit={(e) => {
            e.preventDefault();
            router.push(chosen!.base);
          }}
          className="space-y-4"
        >
          <div className="grid grid-cols-2 gap-4">
            <Field label="First name"><input required placeholder="Ayesha" className={inputCls} /></Field>
            <Field label="Last name"><input required placeholder="Khan" className={inputCls} /></Field>
          </div>
          <Field label="Email"><input required type="email" placeholder="you@school.edu" className={inputCls} /></Field>
          <Field label="School / Institution"><input placeholder="Springfield Public School" className={inputCls} /></Field>
          <Field label="Password">
            <div className="relative">
              <input required type={showPassword ? "text" : "password"} placeholder="Create a password" className={inputCls} />
              <button type="button" onClick={() => setShowPassword((s) => !s)} className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400">
                {showPassword ? <EyeIcon /> : <EyeCloseIcon />}
              </button>
            </div>
          </Field>

          <label className="flex items-start gap-2 text-xs text-gray-500 dark:text-gray-400">
            <input type="checkbox" required className="mt-0.5 size-4 rounded border-gray-300 text-brand-500 focus:ring-brand-500" />
            I agree to the Terms &amp; Conditions and Privacy Policy.
          </label>

          <button type="submit" className="w-full rounded-lg bg-brand-500 px-4 py-3 text-sm font-medium text-white transition hover:bg-brand-600">
            Create {chosen!.title} account
          </button>
        </form>

        <p className="mt-6 text-center text-sm text-gray-500 dark:text-gray-400">
          Already have an account?{" "}
          <Link href="/signin" className="text-brand-500 hover:text-brand-600">Sign in</Link>
        </p>
      </div>
    </div>
  );
}

const inputCls =
  "w-full rounded-lg border border-gray-200 bg-transparent px-4 py-2.5 text-sm text-gray-800 placeholder:text-gray-400 focus:border-brand-300 focus:outline-none focus:ring-3 focus:ring-brand-500/10 dark:border-gray-700 dark:text-white/90";

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div>
      <label className="mb-1.5 block text-sm font-medium text-gray-700 dark:text-gray-300">{label}</label>
      {children}
    </div>
  );
}
