import GridShape from "@/components/common/GridShape";
import ThemeTogglerTwo from "@/components/common/ThemeTogglerTwo";
import { ThemeProvider } from "@/context/ThemeContext";
import Link from "next/link";

export default function AuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="relative p-6 bg-white z-1 dark:bg-gray-900 sm:p-0">
      <ThemeProvider>
        <div className="relative flex lg:flex-row w-full h-screen justify-center flex-col dark:bg-gray-900 sm:p-0">
          {children}
          <div className="lg:w-1/2 w-full h-full bg-brand-950 dark:bg-white/5 lg:grid items-center hidden">
            <div className="relative items-center justify-center flex z-1">
              <GridShape />
              <div className="flex flex-col items-center max-w-sm px-6 text-center">
                <Link href="/" className="mb-6 flex items-center gap-3">
                  <span className="flex size-11 items-center justify-center rounded-2xl bg-brand-500 text-white">
                    <svg viewBox="0 0 24 24" className="size-6" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M3 9.5 12 5l9 4.5-9 4.5-9-4.5Z" /><path d="M7 11.5V16c0 1.1 2.2 2.5 5 2.5s5-1.4 5-2.5v-4.5" /><path d="M21 9.5V15" /></svg>
                  </span>
                  <span className="text-xl font-semibold text-white">School Intelligence</span>
                </Link>
                <p className="text-center text-gray-400 dark:text-white/60">
                  Turn daily school activity into timely academic intelligence.
                </p>
                <div className="mt-6 space-y-2 text-left text-sm text-gray-300">
                  {["Earlier problem detection", "Less teacher workload", "Parents better informed", "Better academic decisions"].map((x) => (
                    <p key={x} className="flex items-center gap-2"><span className="text-brand-400">✓</span>{x}</p>
                  ))}
                </div>
              </div>
            </div>
          </div>
          <div className="fixed bottom-6 right-6 z-50 hidden sm:block">
            <ThemeTogglerTwo />
          </div>
        </div>
      </ThemeProvider>
    </div>
  );
}
