import { PlaneTakeoff } from "lucide-react";
import ContentSection from "../components/common/ContentSection";
import MapPin from "../components/util/MapPin";

export default function Departure() {
  return (
    <ContentSection
      title="Departure"
      headingLevel={3}
      icon={<PlaneTakeoff aria-hidden="true" className="size-5 shrink-0" />}
      button={<MapPin location="Airport" />}
    >
      <p>Check out and head to the airport.</p>
    </ContentSection>
  );
}
