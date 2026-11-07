import {
  type ViennaLocation,
} from "../../helpers/what3words";
import CopilotMap from "./CopilotMap";
import What3WordsLink from "../util/What3WordsLink";

const locations: {
  name: ViennaLocation;
  left: string;
  top: string;
}[] = [
  { name: "Schonbrunn Palace", left: "19%", top: "61%" },
  { name: "Schonbrunn Zoo", left: "26%", top: "39%" },
  { name: "National Library", left: "58%", top: "55%" },
  { name: "St Stephens", left: "78%", top: "44%" },
  { name: "Naschmarkt", left: "46%", top: "79%" },
  { name: "Hotel", left: "78%", top: "77%" },
];

export default function AttractionMap() {
  return (
    <section aria-labelledby="attraction-map-title" className="mt-10">
      <div className="mb-4">
        <h2
          id="attraction-map-title"
          className="text-2xl font-semibold tracking-tight"
        >
          Map
        </h2>
        <p className="mt-1 text-sm text-zinc-600">
          Select a pin to open its what3words location.
        </p>
      </div>

      <div
        aria-label="Illustrated map of Vienna attractions"
        className="relative isolate aspect-[4/3] overflow-hidden rounded-2xl border border-emerald-950/10 bg-[#edf1df] shadow-sm sm:aspect-[16/10]"
        role="group"
      >
        <CopilotMap />

        {locations.map(({ name, left, top }) => (
          <What3WordsLink
            key={name}
            location={name}
            style={{ left, top }}
          />
        ))}
      </div>
    </section>
  );
}
