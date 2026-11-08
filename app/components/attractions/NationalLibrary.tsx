import ContentSection from "../common/ContentSection";
import MapPin from "../util/MapPin";

export default function NationalLibrary() {
  return (
    <ContentSection
      title="National Library"
      headingLevel={3}
      button={<MapPin location="National Library" />}
    >
      <p>
        The largest library in Austria, with more than 12 million items and a a
        grand state hall to explore.
      </p>
    </ContentSection>
  );
}
