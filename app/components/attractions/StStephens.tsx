import ContentSection from "../common/ContentSection";
import MapPin from "../util/MapPin";

export default function StStephens() {
  return (
    <ContentSection
      title="St. Stephen's Cathedral"
      headingLevel={3}
      button={<MapPin location="St Stephen's Cathedral" />}
    >
      <p>
        Roman Catholic Church built on the ruins of two earlier churches, famous
        for its multi-coloured tile roof and 137-foot high south tower.
      </p>
    </ContentSection>
  );
}
