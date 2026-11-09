import ContentSection from "../common/ContentSection";
import GoogleMapsLink from "../common/GoogleMapsLink";
import { Panda } from "lucide-react";

export default function SchonbrunnZoo() {
  return (
    <ContentSection
      title="Schonbrunn Zoo"
      headingLevel={3}
      icon={<Panda aria-hidden="true" className="size-5 shrink-0" />}
      button={<GoogleMapsLink location="Schonbrunn Zoo" />}
    >
      <p>
        42-acre zoo, allegedly the oldest in the world, and UNESCO World
        Heritage site. Famous for its giant pandas and polar bears.
      </p>
    </ContentSection>
  );
}
