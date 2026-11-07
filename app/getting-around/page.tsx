import PageLayout from "../components/common/PageLayout";
import ContentSection from "../components/common/ContentSection";
import InfoCard from "../components/common/InfoCard";
import AttractionMap from "../components/map/AttractionMap";

export default function GettingAroundPage() {
  return (
    <PageLayout
      title="Getting Around"
      description="Transport details and tips for getting around."
    >
      <div className="mt-8 space-y-4">
        <InfoCard>
          <ContentSection title="The city" headingLevel={2}>
            <p className="text-zinc-600 dark:text-zinc-300">
              Vienna is very well connected via metro.
            </p>
            <p className="text-zinc-600 dark:text-zinc-300">
              A 7 day flexible pass public transport pass (7 Tage Wien) is
              available through the WienMobil app.
            </p>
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
      </div>
      <AttractionMap />
    </PageLayout>
  );
}
