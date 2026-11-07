import type { ReactNode } from "react";
import InfoCard from "../components/common/InfoCard";

export default function ItineraryDay({
  day,
  children,
}: {
  day: number;
  children: ReactNode;
}) {
  return (
    <InfoCard>
      <div className="mb-4 flex items-center gap-3">
        <span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-amber-700 text-sm font-semibold text-white dark:bg-amber-500 dark:text-zinc-950">
          {day}
        </span>
        <p className="text-xs font-semibold tracking-[0.16em] text-amber-700 uppercase dark:text-amber-400">
          Day {day}
        </p>
      </div>
      <div className="space-y-4 border-l border-amber-200 pl-4 sm:pl-5 dark:border-amber-900/70">
        {children}
      </div>
    </InfoCard>
  );
}
