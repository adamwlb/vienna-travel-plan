import ContentSection from "../common/ContentSection";
import MapPin from "../util/MapPin";

export default function SchonbrunnZoo() {
  return (
    <ContentSection
      title="Schonbrunn Zoo"
      headingLevel={3}
      button={<MapPin location="Schonbrunn Zoo" />}
    >
      <p>
        42-acre zoo, allegedly the oldest in the world, and UNESCO World
        Heritage site. Famous for its giant pandas and polar bears.
      </p>
    </ContentSection>
  );
}
