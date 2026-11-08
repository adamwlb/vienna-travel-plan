import ContentSection from "../common/ContentSection";
import MapPin from "../util/MapPin";

export default function Naschmarkt() {
  return (
    <ContentSection
      title="Naschmarkt"
      headingLevel={3}
      button={<MapPin location="Naschmarkt" />}
    >
      <p>Amazing street food!</p>
    </ContentSection>
  );
}
