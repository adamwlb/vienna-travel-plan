import Naschmarkt from "../components/attractions/Naschmarkt";
import NationalLibrary from "../components/attractions/NationalLibrary";
import SchonbrunnPalace from "../components/attractions/SchonbrunnPalace";
import StStephens from "../components/attractions/StStephens";
import WineTour from "../components/attractions/WineTour";
import ItineraryDay from "./ItineraryDay";
import ContentSection from "../components/common/ContentSection";
import PageLayout from "../components/common/PageLayout";
import SchonbrunnZoo from "../components/attractions/SchonbrunnZoo";
import MapPin from "../components/util/MapPin";

export default function ItineraryPage() {
  return (
    <PageLayout
      title="Itinerary"
      description="My suggested itinerary for the trip."
    >
      <div className="mt-8 space-y-5">
        <ItineraryDay day={0}>
          <div className="flex flex-wrap items-center justify-between gap-3">
            <p>Arrive in Vienna and check into the hotel.</p>
            <MapPin location="Hotel" />
          </div>
        </ItineraryDay>
        <ItineraryDay day={1}>
          <SchonbrunnPalace />
          <SchonbrunnZoo />
        </ItineraryDay>
        <ItineraryDay day={2}>
          <StStephens />
          <NationalLibrary />
          <Naschmarkt />
        </ItineraryDay>
        <ItineraryDay day={3}>
          <WineTour />
        </ItineraryDay>
        <ItineraryDay day={4}>
          <ContentSection title="Free day!" headingLevel={3}>
            <p>Whatever you would like.</p>
          </ContentSection>
        </ItineraryDay>
        <ItineraryDay day={5}>
          <div className="flex flex-wrap items-center justify-between gap-3">
            <p>Check out and head to the airport.</p>
            <MapPin location="Airport" />
          </div>
        </ItineraryDay>
      </div>
    </PageLayout>
  );
}
