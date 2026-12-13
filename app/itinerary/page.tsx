import Naschmarkt from "../components/itinerary/Naschmarkt";
import NationalLibrary from "../components/itinerary/NationalLibrary";
import SchonbrunnPalace from "../components/itinerary/SchonbrunnPalace";
import StStephens from "../components/itinerary/StStephens";
import WineTour from "../components/itinerary/WineTour";
import ItineraryDay from "../components/itinerary/ItineraryDay";
import PageLayout from "../components/common/PageLayout";
import SchonbrunnZoo from "../components/itinerary/SchonbrunnZoo";
import Arrival from "../components/itinerary/Arrival";
import Departure from "../components/itinerary/Departure";
import FreeDay from "../components/itinerary/FreeDay";

export default function ItineraryPage() {
  return (
    <PageLayout title="Itinerary" description="My suggested itinerary.">
      <div className="mt-8 space-y-5">
        <ItineraryDay day={0} date="Thursday 15th">
          <Arrival />
        </ItineraryDay>
        <ItineraryDay day={1} date="Friday 16th">
          <SchonbrunnPalace />
          <SchonbrunnZoo />
        </ItineraryDay>
        <ItineraryDay day={2} date="Saturday 17th">
          <StStephens />
          <NationalLibrary />
          <Naschmarkt />
        </ItineraryDay>
        <ItineraryDay day={3} date="Sunday 18th">
          <WineTour />
        </ItineraryDay>
        <ItineraryDay day={4} date="Monday 19th">
          <FreeDay />
        </ItineraryDay>
        <ItineraryDay day={5} date="Tuesday 20th">
          <Departure />
        </ItineraryDay>
      </div>
    </PageLayout>
  );
}
