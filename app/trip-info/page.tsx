import ContentSection from "../components/common/ContentSection";
import PageLayout from "../components/common/PageLayout";
import InfoCard from "../components/common/InfoCard";
import MapPin from "../components/util/MapPin";
import { Clock, Clock12, Clock3, Clock9 } from "lucide-react";

export default function TripInfoPage() {
  return (
    <PageLayout title="Trip Info" description="Key info for the trip.">
      <div className="mt-8 space-y-4">
        <InfoCard>
          <ContentSection title="Flights" headingLevel={2}>
            <div className="mt-4 grid divide-y divide-amber-200 sm:grid-cols-2 sm:divide-x sm:divide-y-0 dark:divide-amber-900/70">
              <div className="py-3 first:pt-0 sm:py-0 sm:pr-5">
                <p className="text-xs font-semibold tracking-[0.16em] text-amber-700 uppercase dark:text-amber-400">
                  Outbound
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
                      className="size-4 text-amber-800 dark:text-amber-300"
                    />
                    <span>Departure: [PH]</span>
                  </p>
                  <p className="flex items-center gap-2 text-sm text-zinc-600 dark:text-zinc-300">
                    <Clock
                      aria-hidden="true"
                      className="size-4 text-amber-800 dark:text-amber-300"
                    />
                    <span>Arrival: [PH]</span>
                  </p>
                </div>
              </div>
              <div className="py-3 last:pb-0 sm:py-0 sm:pl-5">
                <p className="text-xs font-semibold tracking-[0.16em] text-amber-700 uppercase dark:text-amber-400">
                  Return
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
                      className="size-4 text-amber-800 dark:text-amber-300"
                    />
                    <span>Departure: [PH]</span>
                  </p>
                  <p className="flex items-center gap-2 text-sm text-zinc-600 dark:text-zinc-300">
                    <Clock
                      aria-hidden="true"
                      className="size-4 text-amber-800 dark:text-amber-300"
                    />
                    <span>Arrival: [PH]</span>
                  </p>
                </div>
              </div>
            </div>
          </ContentSection>
        </InfoCard>
        <InfoCard>
          <ContentSection title="Airport transfer" headingLevel={2}>
            <p className="text-zinc-600 dark:text-zinc-300">
              For airport transfer, take the ÖBB S-Bahn (Line S7) to/from the
              city centre.
            </p>
          </ContentSection>
        </InfoCard>
        <InfoCard>
          <ContentSection title="Hotel" headingLevel={2}>
            <div className="mt-1 flex flex-wrap items-center justify-between gap-3">
              <p className="text-zinc-600 dark:text-zinc-300">
                Hampton By Hilton Vienna City West
              </p>
              <MapPin location="Hotel" />
            </div>
            <div className="mt-4 grid divide-y divide-amber-200 sm:grid-cols-2 sm:divide-x sm:divide-y-0 dark:divide-amber-900/70">
              <div className="py-3 first:pt-0 sm:py-0 sm:pr-5">
                <p className="text-xs font-semibold tracking-[0.16em] text-amber-700 uppercase dark:text-amber-400">
                  Check-in
                </p>
                <p className="mt-2 text-lg font-semibold text-zinc-900 dark:text-zinc-100">
                  Thursday 15th
                </p>
                <p className="flex items-center gap-2 text-sm text-zinc-600 dark:text-zinc-300">
                  <Clock3
                    aria-hidden="true"
                    className="size-4 text-amber-800 dark:text-amber-300"
                  />
                  From 3pm
                </p>
              </div>
              <div className="py-3 last:pb-0 sm:py-0 sm:pl-5">
                <p className="text-xs font-semibold tracking-[0.16em] text-amber-700 uppercase dark:text-amber-400">
                  Check-out
                </p>
                <p className="mt-2 text-lg font-semibold text-zinc-900 dark:text-zinc-100">
                  Tuesday 20th
                </p>
                <p className="flex items-center gap-2 text-sm text-zinc-600 dark:text-zinc-300">
                  <Clock12
                    aria-hidden="true"
                    className="size-4 text-amber-800 dark:text-amber-300"
                  />
                  By 12pm
                </p>
              </div>
            </div>
          </ContentSection>
        </InfoCard>
        <InfoCard>
          <ContentSection title="Getting Around" headingLevel={2}>
            <p className="text-zinc-600 dark:text-zinc-300">
              Vienna is very well connected via metro.
            </p>
            <p className="text-zinc-600 dark:text-zinc-300">
              A 7 day flexible pass public transport pass (7 Tage Wien) is
              available through the WienMobil app.
            </p>
          </ContentSection>
        </InfoCard>
      </div>
    </PageLayout>
  );
}
