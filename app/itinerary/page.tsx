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
    <PageLayout
      title="Itinerary"
      description="My suggested itinerary for the trip."
    >
      <div className="mt-8 space-y-5">
        <ItineraryDay day={0}>
          <Arrival />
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
          <FreeDay />
        </ItineraryDay>
        <ItineraryDay day={5}>
          <Departure />
        </ItineraryDay>
      </div>
    </PageLayout>
  );
}
