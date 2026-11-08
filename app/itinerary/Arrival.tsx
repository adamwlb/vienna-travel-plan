import { PlaneLanding } from "lucide-react";
import ContentSection from "../components/common/ContentSection";
import MapPin from "../components/util/MapPin";

export default function Arrival() {
  return (
    <ContentSection
      title="Arrival"
      headingLevel={3}
      icon={<PlaneLanding aria-hidden="true" className="size-5 shrink-0" />}
      button={<MapPin location="Hotel" />}
    >
      <p>Arrive in Vienna and check into the hotel.</p>
    </ContentSection>
  );
}
