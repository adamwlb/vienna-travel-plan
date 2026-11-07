import type { ViennaLocation } from "@/app/helpers/ViennaLocation";
import CopilotMap from "./CopilotMap";
import MapPin from "../util/MapPin";

const mapPinLocations: {
  name: ViennaLocation;
  left: string;
  top: string;
}[] = [
  { name: "Schonbrunn Palace", left: "19%", top: "61%" },
  { name: "Schonbrunn Zoo", left: "26%", top: "39%" },
  { name: "National Library", left: "58%", top: "55%" },
  { name: "St Stephen's Cathedral", left: "78%", top: "44%" },
  { name: "Naschmarkt", left: "46%", top: "79%" },
  { name: "Hotel", left: "78%", top: "77%" },
];

export default function AttractionMap() {
  return (
    <section aria-labelledby="attraction-map-title" className="mt-10">
      <div className="mb-4">
        <h2
          id="attraction-map-title"
          className="text-2xl font-semibold tracking-tight text-amber-700 dark:text-amber-400"
        >
          [PH] Map
        </h2>
        <p className="max-w-md text-sm leading-8 text-zinc-600 dark:text-zinc-400">
          Select a pin to get directions.
        </p>
      </div>

      <div
        aria-label="Illustrated map of Vienna attractions"
        className="relative isolate aspect-[4/3] overflow-hidden rounded-2xl border border-emerald-950/10 bg-[#edf1df] shadow-sm sm:aspect-[16/10]"
        role="group"
      >
        <CopilotMap />

        {mapPinLocations.map(({ name, left, top }) => (
          <MapPin key={name} location={name} style={{ left, top }} />
        ))}
      </div>
    </section>
  );
}
