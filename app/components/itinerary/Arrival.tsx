import { PlaneLanding } from "lucide-react";
import ContentSection from "../common/ContentSection";
import GoogleMapsLink from "../common/GoogleMapsLink";

export default function Arrival() {
  return (
    <ContentSection
      title="Arrival"
      headingLevel={3}
      icon={<PlaneLanding aria-hidden="true" className="size-5 shrink-0" />}
      button={<GoogleMapsLink location="Hotel" />}
    >
      <p>Arrive in Vienna and check into the hotel.</p>
    </ContentSection>
  );
}
