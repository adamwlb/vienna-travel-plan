import PageLayout from "../components/common/PageLayout";
import InfoCard from "../components/common/InfoCard";
import Flights from "../components/trip-info/Flights";
import Hotel from "../components/trip-info/Hotel";
import GettingAround from "../components/trip-info/GettingAround";

export default function TripInfoPage() {
  return (
    <PageLayout
      title="Trip Info"
      description="Flights, hotel and transport info."
    >
      <div className="mt-8 space-y-4">
        <InfoCard>
          <Flights />
        </InfoCard>
        <InfoCard>
          <Hotel />
        </InfoCard>
        <InfoCard>
          <GettingAround />
        </InfoCard>
      </div>
    </PageLayout>
  );
}
