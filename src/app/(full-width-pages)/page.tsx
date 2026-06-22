/* eslint-disable @next/next/no-img-element */
import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "School Intelligence System — AI-native learning platform for schools",
  description:
    "Turn daily school activity into timely academic intelligence. Earlier problem detection, less teacher workload, better-informed parents, and smarter academic decisions.",
};

/* Royalty-free imagery (Unsplash License — free for commercial use).
   Swap any URL here to change the landing photos. */
const PHOTOS = {
  main: "https://images.unsplash.com/photo-1573165407933-1f603352b998?auto=format&fit=crop&w=1200&q=70",
  a: "https://images.unsplash.com/photo-1565598611425-45b0878bdd0b?auto=format&fit=crop&w=800&q=70",
  b: "https://images.unsplash.com/photo-1571868200845-4fe0659ffd61?auto=format&fit=crop&w=800&q=70",
};

/* ---- small inline icon helper ---- */
const Ic = (d: React.ReactNode) => (
  <svg viewBox="0 0 24 24" className="size-6" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">{d}</svg>
);

export default function Landing() {
  return (
    <div className="min-h-screen bg-white text-gray-800 dark:bg-gray-950 dark:text-white/90">
      {/* NAV */}
      <header className="sticky top-0 z-50 border-b border-gray-100 bg-white/80 backdrop-blur dark:border-gray-800 dark:bg-gray-950/80">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4">
          <Link href="/" className="flex items-center gap-2.5">
            <span className="flex size-9 items-center justify-center rounded-xl bg-brand-500 text-white">
              <svg viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M3 9.5 12 5l9 4.5-9 4.5-9-4.5Z" /><path d="M7 11.5V16c0 1.1 2.2 2.5 5 2.5s5-1.4 5-2.5v-4.5" /><path d="M21 9.5V15" /></svg>
            </span>
            <span className="text-[15px] font-semibold">School Intelligence</span>
          </Link>
          <nav className="hidden items-center gap-8 text-sm text-gray-600 dark:text-gray-300 md:flex">
            <a href="#problem" className="hover:text-brand-500">Why it matters</a>
            <a href="#users" className="hover:text-brand-500">For everyone</a>
            <a href="#pillars" className="hover:text-brand-500">Platform</a>
            <a href="#how" className="hover:text-brand-500">How it works</a>
          </nav>
          <div className="flex items-center gap-2">
            <Link href="/signin" className="rounded-lg px-4 py-2 text-sm font-medium text-gray-600 hover:text-brand-500 dark:text-gray-300">Sign in</Link>
            <Link href="/signup" className="rounded-lg bg-brand-500 px-4 py-2 text-sm font-medium text-white shadow-theme-xs transition hover:bg-brand-600">Get started</Link>
          </div>
        </div>
      </header>

      {/* HERO */}
      <section className="relative overflow-hidden">
        <div className="pointer-events-none absolute -top-32 left-1/2 size-[640px] -translate-x-1/2 rounded-full bg-brand-500/10 blur-3xl" />
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 py-16 lg:grid-cols-2 lg:py-24">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full border border-brand-100 bg-brand-50 px-3 py-1 text-xs font-medium text-brand-600 dark:border-brand-500/20 dark:bg-brand-500/10 dark:text-brand-400">
              ● AI-native learning platform for schools
            </span>
            <h1 className="mt-5 text-4xl font-bold leading-tight tracking-tight sm:text-5xl">
              Turn daily school activity into <span className="text-brand-500">timely academic intelligence.</span>
            </h1>
            <p className="mt-5 max-w-xl text-lg text-gray-500 dark:text-gray-400">
              Your school already creates the data — books, exams, marks, attendance, feedback. We turn it into earlier problem detection, less teacher workload, better-informed parents, and smarter academic decisions.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Link href="/signup" className="rounded-xl bg-brand-500 px-6 py-3.5 text-sm font-semibold text-white shadow-theme-md transition hover:bg-brand-600">Get started free</Link>
              <Link href="/signin" className="rounded-xl border border-gray-200 px-6 py-3.5 text-sm font-semibold text-gray-700 transition hover:bg-gray-50 dark:border-gray-700 dark:text-gray-200 dark:hover:bg-white/5">School log in</Link>
            </div>
            <div className="mt-6 flex flex-wrap gap-x-6 gap-y-2 text-sm text-gray-400">
              <span className="flex items-center gap-2">✓ Not an LMS</span>
              <span className="flex items-center gap-2">✓ Not a chatbot wrapper</span>
              <span className="flex items-center gap-2">✓ Trusted academic intelligence</span>
            </div>
          </div>

          {/* Hero dashboard mock */}
          <div className="relative">
            <div className="rounded-2xl border border-gray-200 bg-white shadow-2xl shadow-brand-500/10 dark:border-gray-800 dark:bg-gray-900">
              <div className="flex items-center gap-1.5 border-b border-gray-100 px-4 py-3 dark:border-gray-800">
                <span className="size-3 rounded-full bg-error-400" /><span className="size-3 rounded-full bg-warning-400" /><span className="size-3 rounded-full bg-success-400" />
                <span className="ml-3 text-xs text-gray-400">Teacher · Grade 6 Math</span>
              </div>
              <div className="space-y-4 p-5">
                <div className="grid grid-cols-3 gap-3">
                  {[["Coverage", "68%", "brand"], ["Avg Quiz", "74%", "success"], ["At Risk", "7", "error"]].map(([l, v, t]) => (
                    <div key={l} className="rounded-xl border border-gray-100 p-3 dark:border-gray-800">
                      <p className="text-[11px] text-gray-400">{l}</p>
                      <p className={`mt-1 text-xl font-bold ${t === "brand" ? "text-brand-500" : t === "success" ? "text-success-500" : "text-error-500"}`}>{v}</p>
                    </div>
                  ))}
                </div>
                <div className="rounded-xl border border-gray-100 p-4 dark:border-gray-800">
                  <div className="mb-3 flex items-center justify-between"><p className="text-xs font-medium text-gray-500">Class mastery trend</p><span className="text-[11px] text-success-500">▲ 4%</span></div>
                  <div className="flex h-24 items-end gap-2">
                    {[42, 52, 48, 60, 64, 58, 72, 68, 78, 74, 82, 88].map((h, i) => (
                      <div key={i} className="flex-1 rounded-t bg-gradient-to-t from-brand-500/30 to-brand-500" style={{ height: `${h}%` }} />
                    ))}
                  </div>
                </div>
                <div className="flex items-center gap-3 rounded-xl bg-brand-50 p-3 dark:bg-brand-500/10">
                  <span className="flex size-8 items-center justify-center rounded-lg bg-brand-500 text-white text-sm">AI</span>
                  <p className="text-xs text-gray-600 dark:text-gray-300">3 students need Fractions support. Assign a micro-lesson pathway?</p>
                </div>
              </div>
            </div>
            <div className="absolute -bottom-5 -left-5 hidden rounded-xl border border-gray-200 bg-white px-4 py-3 shadow-lg dark:border-gray-800 dark:bg-gray-900 sm:block">
              <p className="text-[11px] text-gray-400">Readiness</p>
              <p className="text-lg font-bold text-brand-500">73%</p>
            </div>
          </div>
        </div>

        {/* data strip */}
        <div className="border-y border-gray-100 bg-gray-50/60 dark:border-gray-800 dark:bg-white/[0.02]">
          <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-center gap-x-8 gap-y-3 px-5 py-5 text-sm text-gray-400">
            <span className="font-medium text-gray-500 dark:text-gray-300">Built on data your school already creates:</span>
            {["Books", "Exams", "Marks", "Attendance", "Teacher feedback", "Reports"].map((x) => (
              <span key={x} className="flex items-center gap-1.5"><span className="size-1.5 rounded-full bg-brand-400" />{x}</span>
            ))}
          </div>
        </div>
      </section>

      {/* PROBLEM / SHIFT */}
      <section id="problem" className="mx-auto max-w-7xl px-5 py-20">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <div>
            <p className="text-sm font-semibold uppercase tracking-wide text-brand-500">The shift</p>
            <h2 className="mt-3 text-3xl font-bold sm:text-4xl">The problem isn&apos;t lack of data. It&apos;s delay.</h2>
            <p className="mt-4 text-lg text-gray-500 dark:text-gray-400">
              The data is scattered, delayed, and hard to act on. By the time leadership sees a problem, exams are close — or results are already out. We help schools see learning problems <span className="font-medium text-gray-700 dark:text-gray-200">earlier</span>, while there&apos;s still time to act.
            </p>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            {[
              { i: Ic(<path d="M4 4v16h16M8 14l3-3 3 3 4-5" />), t: "Earlier problem detection", d: "Spot weak topics and at-risk students weeks sooner." },
              { i: Ic(<path d="M20 6 9 17l-5-5" />), t: "Less teacher workload", d: "Auto-generated quizzes, AI-assisted grading, ready briefs." },
              { i: Ic(<><circle cx="12" cy="8" r="3.2" /><path d="M5.5 20a6.5 6.5 0 0 1 13 0" /></>), t: "Parents better informed", d: "Friendly progress views and home-support actions." },
              { i: Ic(<path d="m12 3 2.5 5.2 5.7.8-4.1 4 1 5.6-5.1-2.7L7 21.5l1-5.6-4.1-4 5.7-.8Z" />), t: "Better decisions", d: "Predictive readiness and intervention planning." },
            ].map((c) => (
              <div key={c.t} className="rounded-2xl border border-gray-200 p-5 dark:border-gray-800">
                <span className="flex size-11 items-center justify-center rounded-xl bg-brand-50 text-brand-500 dark:bg-brand-500/10">{c.i}</span>
                <h3 className="mt-4 font-semibold">{c.t}</h3>
                <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">{c.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FOUR USERS */}
      <section id="users" className="border-y border-gray-100 bg-gray-50/60 py-20 dark:border-gray-800 dark:bg-white/[0.02]">
        <div className="mx-auto max-w-7xl px-5">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="text-3xl font-bold sm:text-4xl">One platform, four critical users</h2>
            <p className="mt-3 text-lg text-gray-500 dark:text-gray-400">Value at the same time for everyone who shapes student outcomes.</p>
          </div>
          <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
            {[
              { c: "brand", t: "Teacher", pts: ["Lesson support", "Assessment workflow", "AI-assisted grading"] },
              { c: "purple", t: "Coordinator", pts: ["Operational visibility", "Readiness tracking", "Follow-up actions"] },
              { c: "success", t: "Parent", pts: ["Clear progress view", "Weak-topic visibility", "Home actions"] },
              { c: "warning", t: "Student", pts: ["Targeted support", "Practice pathways", "Timely interventions"] },
            ].map((u) => (
              <div key={u.t} className="rounded-2xl border border-gray-200 bg-white p-6 dark:border-gray-800 dark:bg-gray-900">
                <span className={`inline-flex rounded-lg px-3 py-1 text-sm font-semibold ${
                  u.c === "brand" ? "bg-brand-50 text-brand-600 dark:bg-brand-500/10 dark:text-brand-400"
                  : u.c === "purple" ? "bg-purple-100 text-purple-600 dark:bg-purple-500/15 dark:text-purple-400"
                  : u.c === "success" ? "bg-success-50 text-success-600 dark:bg-success-500/15 dark:text-success-500"
                  : "bg-warning-50 text-orange-500 dark:bg-warning-500/15"
                }`}>{u.t}</span>
                <ul className="mt-4 space-y-2">
                  {u.pts.map((p) => (
                    <li key={p} className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-300"><span className="text-brand-500">✓</span>{p}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PILLARS */}
      <section id="pillars" className="mx-auto max-w-7xl px-5 py-20">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-bold sm:text-4xl">Four connected product pillars</h2>
          <p className="mt-3 text-lg text-gray-500 dark:text-gray-400">Moving schools from record-keeping to improvement-driving.</p>
        </div>
        <div className="mt-12 grid gap-6 md:grid-cols-2">
          {[
            { t: "Teacher Copilot", d: "Lesson support, assessment generation, coverage capture and AI-assisted grading with teacher review.", i: Ic(<path d="M12 20h9M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4Z" />), c: "brand" },
            { t: "Student AI Tutoring", d: "Adaptive diagnostics, level-appropriate micro-lessons and practice pathways for personalized remediation.", i: Ic(<><path d="m12 3 7 4v5c0 5-3 7-7 9-4-2-7-4-7-9V7Z" /><path d="m9 12 2 2 4-4" /></>), c: "warning" },
            { t: "Parent Copilot", d: "Analytics, predictive readiness and a friendly dashboard with home-support suggestions and messaging.", i: Ic(<><circle cx="12" cy="8" r="3.2" /><path d="M5.5 20a6.5 6.5 0 0 1 13 0" /></>), c: "success" },
            { t: "AI School Brain", d: "Natural-language access to school intelligence — coverage, risk, readiness and teaching quality.", i: Ic(<path d="M8 4a3 3 0 0 0-3 3 3 3 0 0 0-1 5 3 3 0 0 0 2 4 3 3 0 0 0 5 1V5a3 3 0 0 0-3-1Z" />), c: "purple" },
          ].map((p) => (
            <div key={p.t} className="flex gap-5 rounded-2xl border border-gray-200 p-6 dark:border-gray-800">
              <span className={`flex size-12 shrink-0 items-center justify-center rounded-xl ${
                p.c === "brand" ? "bg-brand-50 text-brand-500 dark:bg-brand-500/10"
                : p.c === "warning" ? "bg-warning-50 text-orange-500 dark:bg-warning-500/15"
                : p.c === "success" ? "bg-success-50 text-success-600 dark:bg-success-500/15"
                : "bg-purple-100 text-purple-600 dark:bg-purple-500/15"
              }`}>{p.i}</span>
              <div>
                <h3 className="text-lg font-semibold">{p.t}</h3>
                <p className="mt-1.5 text-sm text-gray-500 dark:text-gray-400">{p.d}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section id="how" className="border-y border-gray-100 bg-gray-50/60 py-20 dark:border-gray-800 dark:bg-white/[0.02]">
        <div className="mx-auto max-w-7xl px-5">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="text-3xl font-bold sm:text-4xl">From books to school-wide intelligence</h2>
            <p className="mt-3 text-lg text-gray-500 dark:text-gray-400">Three steps power the Student Digital Twin behind every learner.</p>
          </div>
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {[
              { n: "01", t: "Foundation", d: "Approved books and SLOs become structured academic assets." },
              { n: "02", t: "Live activity", d: "Daily coverage, assessments, attendance and feedback flow in." },
              { n: "03", t: "Outcomes", d: "Analytics, readiness, interventions and parent visibility — school-wide." },
            ].map((s) => (
              <div key={s.n} className="rounded-2xl border border-gray-200 bg-white p-6 dark:border-gray-800 dark:bg-gray-900">
                <span className="text-3xl font-bold text-brand-500/30">{s.n}</span>
                <h3 className="mt-2 text-lg font-semibold">{s.t}</h3>
                <p className="mt-1.5 text-sm text-gray-500 dark:text-gray-400">{s.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* BUILT FOR THE REGION — real photos */}
      <section className="mx-auto max-w-7xl px-5 py-20">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <div>
            <p className="text-sm font-semibold uppercase tracking-wide text-brand-500">Modern & connected</p>
            <h2 className="mt-3 text-3xl font-bold sm:text-4xl">A tech-forward platform teachers and students actually use</h2>
            <p className="mt-4 text-lg text-gray-500 dark:text-gray-400">
              Teachers plan, assess and grade on their devices; students learn and practice online; leadership sees it all in real time. Built for forward-looking schools across the Middle East &amp; South Asia — multilingual-ready and aligned to regional curricula.
            </p>
            <ul className="mt-6 space-y-3">
              {[
                "Works on laptops, tablets and low-bandwidth connections",
                "Arabic & RTL-ready, aligned to regional curricula & exam boards",
                "Real-time data from everyday classroom activity",
                "One platform for teachers, parents and leadership",
              ].map((x) => (
                <li key={x} className="flex items-center gap-3 text-gray-700 dark:text-gray-300">
                  <span className="flex size-6 items-center justify-center rounded-full bg-success-50 text-sm text-success-600 dark:bg-success-500/15">✓</span>
                  {x}
                </li>
              ))}
            </ul>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <img src={PHOTOS.main} alt="Educators collaborating on a laptop using the platform" loading="lazy" className="col-span-2 aspect-[16/10] w-full rounded-2xl object-cover shadow-lg" />
            <img src={PHOTOS.a} alt="Students working together on laptops" loading="lazy" className="aspect-square w-full rounded-2xl object-cover" />
            <img src={PHOTOS.b} alt="A teacher and student reviewing work on a laptop" loading="lazy" className="aspect-square w-full rounded-2xl object-cover" />
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="mx-auto max-w-7xl px-5 py-20">
        <div className="relative overflow-hidden rounded-3xl bg-brand-600 px-8 py-16 text-center text-white">
          <div className="pointer-events-none absolute -right-20 -top-20 size-72 rounded-full bg-white/10 blur-2xl" />
          <h2 className="text-3xl font-bold sm:text-4xl">Become the school that proves what modern learning can be.</h2>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-white/80">Start with the data you already create every day.</p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Link href="/signup" className="rounded-xl bg-white px-6 py-3.5 text-sm font-semibold text-brand-600 transition hover:bg-white/90">Get started free</Link>
            <Link href="/signin" className="rounded-xl border border-white/30 px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-white/10">School log in</Link>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="border-t border-gray-100 dark:border-gray-800">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-5 py-8 sm:flex-row">
          <div className="flex items-center gap-2.5">
            <span className="flex size-8 items-center justify-center rounded-lg bg-brand-500 text-white">
              <svg viewBox="0 0 24 24" className="size-4" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M3 9.5 12 5l9 4.5-9 4.5-9-4.5Z" /><path d="M7 11.5V16c0 1.1 2.2 2.5 5 2.5s5-1.4 5-2.5v-4.5" /></svg>
            </span>
            <span className="text-sm font-semibold">School Intelligence System</span>
          </div>
          <p className="text-sm text-gray-400">© 2026 School Intelligence. AI-native learning platform for schools.</p>
        </div>
      </footer>
    </div>
  );
}
