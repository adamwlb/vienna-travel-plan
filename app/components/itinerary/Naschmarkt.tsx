import ContentSection from "../common/ContentSection";
import GoogleMapsLink from "../common/GoogleMapsLink";
import { Utensils } from "lucide-react";

export default function Naschmarkt() {
  return (
    <ContentSection
      title="Naschmarkt"
      headingLevel={3}
      icon={<Utensils aria-hidden="true" className="size-5 shrink-0" />}
      button={<GoogleMapsLink location="Naschmarkt" />}
    >
      <p>Amazing street food!</p>
    </ContentSection>
  );
}
