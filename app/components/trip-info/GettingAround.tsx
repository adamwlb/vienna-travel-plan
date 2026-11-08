import { MapPinned, TrainFront, TramFront } from "lucide-react";

export default function GettingAround() {
  return (
    <section className="space-y-3">
      <h2 className="text-xs font-semibold tracking-[0.16em] text-red-700 uppercase dark:text-red-400">
        Getting Around
      </h2>
      <div className="space-y-4">
        <section className="space-y-1">
          <h3 className="flex items-center gap-2 text-lg font-semibold tracking-tight text-red-700 dark:text-red-400">
            <TrainFront aria-hidden="true" className="size-5 shrink-0" />
            Airport transfer
          </h3>
          <p className="text-zinc-600 dark:text-zinc-300">
            Take the ÖBB S-Bahn (Line S7) to/from the city centre.
          </p>
        </section>
        <section className="space-y-1">
          <h3 className="flex items-center gap-2 text-lg font-semibold tracking-tight text-red-700 dark:text-red-400">
            <TramFront aria-hidden="true" className="size-5 shrink-0" />
            Public transport
          </h3>
          <p className="text-zinc-600 dark:text-zinc-300">
            Vienna is very well connected via the metro and trams. A flexible
            7-day public transport pass (7 Tage Wien) is available through the
            WienMobil app.
          </p>
        </section>
        <section className="space-y-1">
          <h3 className="flex items-center gap-2 text-lg font-semibold tracking-tight text-red-700 dark:text-red-400">
            <MapPinned aria-hidden="true" className="size-5 shrink-0" />
            Districts
          </h3>
          <p className="text-zinc-600 dark:text-zinc-300">
            Vienna is divided into 23 districts, with the city centre being
            district 1. The districts are numbered in a spiral pattern, with
            district 1 at the centre and the higher numbered districts further
            out.
          </p>
          <p className="text-zinc-600 dark:text-zinc-300">
            The middle two digits of an address postcode indicate the district.
            The hotel postcode is 1150, so it&apos;s in district 15.
          </p>
        </section>
      </div>
    </section>
  );
}
