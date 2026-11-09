import { Clock12, Clock3, Hotel as HotelIcon } from "lucide-react";
import GoogleMapsLink from "../common/GoogleMapsLink";

export default function Hotel() {
  return (
    <section className="space-y-3">
      <div className="flex items-start gap-3">
        <div className="min-w-0 flex-1 space-y-1">
          <h2 className="text-xs font-semibold tracking-[0.16em] text-red-700 uppercase dark:text-red-400">
            Hotel
          </h2>
          <h3 className="flex min-w-0 items-center gap-2 text-xl font-semibold tracking-tight text-red-700 dark:text-red-400">
            <HotelIcon aria-hidden="true" className="size-5 shrink-0" />
            <span>Hampton By Hilton Vienna City West</span>
          </h3>
        </div>
        <GoogleMapsLink location="Hotel" />
      </div>
      <div className="mt-4 grid divide-y divide-red-200 sm:grid-cols-2 sm:divide-x sm:divide-y-0 dark:divide-red-900/70">
        <div className="py-3 first:pt-0 sm:py-0 sm:pr-5">
          <p className="text-xs font-semibold tracking-[0.16em] text-red-700 uppercase dark:text-red-400">
            Check-in
          </p>
          <p className="mt-2 text-lg font-semibold text-zinc-900 dark:text-zinc-100">
            Thursday 15th
          </p>
          <p className="flex items-center gap-2 text-sm text-zinc-600 dark:text-zinc-300">
            <Clock3
              aria-hidden="true"
              className="size-4 text-red-800 dark:text-red-300"
            />
            From 3pm
          </p>
        </div>
        <div className="py-3 last:pb-0 sm:py-0 sm:pl-5">
          <p className="text-xs font-semibold tracking-[0.16em] text-red-700 uppercase dark:text-red-400">
            Check-out
          </p>
          <p className="mt-2 text-lg font-semibold text-zinc-900 dark:text-zinc-100">
            Tuesday 20th
          </p>
          <p className="flex items-center gap-2 text-sm text-zinc-600 dark:text-zinc-300">
            <Clock12
              aria-hidden="true"
              className="size-4 text-red-800 dark:text-red-300"
            />
            By 12pm
          </p>
        </div>
      </div>
    </section>
  );
}
