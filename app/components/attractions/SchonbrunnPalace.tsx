import ContentSection from "../common/ContentSection";
import MapPin from "../util/MapPin";

export default function SchonbrunnPalace() {
  return (
    <ContentSection
      title="Schonbrunn Palace"
      headingLevel={3}
      button={<MapPin location="Schonbrunn Palace" />}
    >
      <p>
        1,441-room Baroque palace with over 300 years of history, beautiful
        gardens and historic state rooms.
      </p>
    </ContentSection>
  );
}
