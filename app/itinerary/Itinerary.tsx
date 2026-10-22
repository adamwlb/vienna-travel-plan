import Naschmarkt from "../components/attractions/Naschmarkt";
import NationalLibrary from "../components/attractions/NationalLibrary";
import Schonbrunn from "../components/attractions/Schonbrunn";
import StStephens from "../components/attractions/StStephens";
import WineTour from "../components/attractions/WineTour";

export default function Itinerary() {
  return (
    <main className="mx-auto w-full max-w-3xl px-6 py-12">
      <h1 className="text-3xl font-semibold">Itinerary</h1>
      <p className="mt-4 text-zinc-600">My suggested itinerary for the trip.</p>
      <section>
        <h2>Day 0</h2>
      </section>
      <section>
        <h2>Day 1</h2>
        <Schonbrunn />
      </section>
      <section>
        <h2>Day 2</h2>
        <StStephens />
        <NationalLibrary />
        <Naschmarkt />
      </section>
      <section>
        <h2>Day 3</h2>
        <WineTour />
      </section>
      <section>
        <h2>Day 4</h2>
        <p>Free day!</p>
      </section>
    </main>
  );
}
