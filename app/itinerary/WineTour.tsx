import ContentSection from "../components/common/ContentSection";
import MapPin from "../components/util/MapPin";
import { Wine } from "lucide-react";

export default function WineTour() {
  return (
    <ContentSection
      title="Wine Tour"
      headingLevel={3}
      icon={<Wine aria-hidden="true" className="size-5 shrink-0" />}
    >
      <p>Visit Heurigers (wine taverns) on a walk.</p>
      <div className="flex flex-wrap items-center gap-2">
        <MapPin location="Grinzing" label="Grinzing" />
        <span aria-hidden="true" className="text-zinc-500">
          →
        </span>
        <MapPin location="Nussberg Hall" label="Nussberg" />
        <span aria-hidden="true" className="text-zinc-500">
          →
        </span>
        <MapPin location="Nussdorf" label="Nussdorf" />
      </div>
    </ContentSection>
  );
}
