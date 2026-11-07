import type { ReactNode } from "react";

export default function InfoCard({ children }: { children: ReactNode }) {
  return (
    <section className="rounded-2xl border border-zinc-200 bg-gradient-to-br from-white via-white to-zinc-50 p-5 shadow-sm sm:p-7 dark:border-amber-900/60 dark:from-zinc-900 dark:via-zinc-900 dark:to-amber-950/40">
      {children}
    </section>
  );
}
