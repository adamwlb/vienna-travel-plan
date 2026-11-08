import Naschmarkt from "./Naschmarkt";
import NationalLibrary from "./NationalLibrary";
import SchonbrunnPalace from "./SchonbrunnPalace";
import StStephens from "./StStephens";
import WineTour from "./WineTour";
import ItineraryDay from "./ItineraryDay";
import PageLayout from "../components/common/PageLayout";
import SchonbrunnZoo from "./SchonbrunnZoo";
import Arrival from "./Arrival";
import Departure from "./Departure";
import FreeDay from "./FreeDay";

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
