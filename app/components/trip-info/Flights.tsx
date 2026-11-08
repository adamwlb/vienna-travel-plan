import { Clock, Clock9, Plane } from "lucide-react";
import MapPin from "../common/MapPin";

export default function Flights() {
  return (
    <section className="space-y-3">
      <div className="space-y-1">
        <p className="text-xs font-semibold tracking-[0.16em] text-red-700 uppercase dark:text-red-400">
          Travel
        </p>
        <h2 className="flex items-center gap-2 text-xl font-semibold tracking-tight text-red-700 dark:text-red-400">
          <Plane aria-hidden="true" className="size-5 shrink-0" />
          Flights
        </h2>
      </div>
      <div className="mt-4 grid divide-y divide-red-200 sm:grid-cols-2 sm:divide-x sm:divide-y-0 dark:divide-red-900/70">
        <div className="py-3 first:pt-0 sm:py-0 sm:pr-5">
          <p className="text-xs font-semibold tracking-[0.16em] text-red-700 uppercase dark:text-red-400">
            Outbound 15/4
          </p>
          <div className="mt-3 flex flex-wrap items-center gap-2">
            <span className="text-sm text-zinc-600 dark:text-zinc-300">
              [PH]
            </span>
            <span aria-hidden="true" className="text-zinc-500">
              →
            </span>
            <MapPin location="Airport" label="Vienna Airport" />
          </div>
          <div className="mt-3 space-y-2">
            <p className="flex items-center gap-2 text-sm text-zinc-600 dark:text-zinc-300">
              <Clock9
                aria-hidden="true"
                className="size-4 text-red-800 dark:text-red-300"
              />
              <span>Departure: [PH]</span>
            </p>
            <p className="flex items-center gap-2 text-sm text-zinc-600 dark:text-zinc-300">
              <Clock
                aria-hidden="true"
                className="size-4 text-red-800 dark:text-red-300"
              />
              <span>Arrival: [PH]</span>
            </p>
          </div>
        </div>
        <div className="py-3 last:pb-0 sm:py-0 sm:pl-5">
          <p className="text-xs font-semibold tracking-[0.16em] text-red-700 uppercase dark:text-red-400">
            Return 20/4
          </p>
          <div className="mt-3 flex flex-wrap items-center gap-2">
            <MapPin location="Airport" label="Vienna Airport" />
            <span aria-hidden="true" className="text-zinc-500">
              →
            </span>
            <span className="text-sm text-zinc-600 dark:text-zinc-300">
              [PH]
            </span>
          </div>
          <div className="mt-3 space-y-2">
            <p className="flex items-center gap-2 text-sm text-zinc-600 dark:text-zinc-300">
              <Clock9
                aria-hidden="true"
                className="size-4 text-red-800 dark:text-red-300"
              />
              <span>Departure: [PH]</span>
            </p>
            <p className="flex items-center gap-2 text-sm text-zinc-600 dark:text-zinc-300">
              <Clock
                aria-hidden="true"
                className="size-4 text-red-800 dark:text-red-300"
              />
              <span>Arrival: [PH]</span>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
