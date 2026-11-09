import ContentSection from "../common/ContentSection";
import GoogleMapsLink from "../common/GoogleMapsLink";
import { Castle } from "lucide-react";

export default function SchonbrunnPalace() {
  return (
    <ContentSection
      title="Schonbrunn Palace"
      headingLevel={3}
      icon={<Castle aria-hidden="true" className="size-5 shrink-0" />}
      button={<GoogleMapsLink location="Schonbrunn Palace" />}
    >
      <p>
        1,441-room Baroque palace with over 300 years of history, beautiful
        gardens and historic state rooms.
      </p>
    </ContentSection>
  );
}
