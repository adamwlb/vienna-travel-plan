import ContentSection from "../components/common/ContentSection";
import PageLayout from "../components/common/PageLayout";
import InfoCard from "../components/common/InfoCard";

export default function TripInfoPage() {
  return (
    <PageLayout title="Trip Info" description="Key info for the trip.">
      <div className="mt-8 space-y-4">
        <InfoCard>
          <ContentSection title="Flights" headingLevel={2}>
            <p className="text-zinc-600 dark:text-zinc-300">[PH]</p>
          </ContentSection>
        </InfoCard>
        <InfoCard>
          <ContentSection title="Hotel" headingLevel={2}>
            <p className="text-zinc-600 dark:text-zinc-300">
              Hampton By Hilton Vienna City West
            </p>
            <div className="mt-4 grid divide-y divide-amber-200 sm:grid-cols-2 sm:divide-x sm:divide-y-0 dark:divide-amber-900/70">
              <div className="py-3 first:pt-0 sm:py-0 sm:pr-5">
                <p className="text-xs font-semibold tracking-[0.16em] text-amber-700 uppercase dark:text-amber-400">
                  Check-in
                </p>
                <p className="mt-2 text-lg font-semibold text-zinc-900 dark:text-zinc-100">
                  Thursday 15th
                </p>
                <p className="text-sm text-zinc-600 dark:text-zinc-300">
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
                <p className="text-sm text-zinc-600 dark:text-zinc-300">
                  By 12pm
                </p>
              </div>
            </div>
          </ContentSection>
        </InfoCard>
      </div>
    </PageLayout>
  );
}
