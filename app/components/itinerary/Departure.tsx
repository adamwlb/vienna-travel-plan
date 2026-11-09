import { PlaneTakeoff } from "lucide-react";
import ContentSection from "../common/ContentSection";
import GoogleMapsLink from "../common/GoogleMapsLink";

export default function Departure() {
  return (
    <ContentSection
      title="Departure"
      headingLevel={3}
      icon={<PlaneTakeoff aria-hidden="true" className="size-5 shrink-0" />}
      button={<GoogleMapsLink location="Vienna International Airport" />}
    >
      <p>Check out and head to the airport.</p>
    </ContentSection>
  );
}
