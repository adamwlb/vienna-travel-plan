import ContentSection from "../common/ContentSection";
import GoogleMapsLink from "../common/GoogleMapsLink";
import { LibraryBig } from "lucide-react";

export default function NationalLibrary() {
  return (
    <ContentSection
      title="National Library"
      headingLevel={3}
      icon={<LibraryBig aria-hidden="true" className="size-5 shrink-0" />}
      button={<GoogleMapsLink location="National Library" />}
    >
      <p>
        The largest library in Austria, with more than 12 million items and a a
        grand state hall to explore.
      </p>
    </ContentSection>
  );
}
