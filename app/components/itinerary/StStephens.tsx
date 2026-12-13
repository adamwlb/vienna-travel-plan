import ContentSection from "../common/ContentSection";
import GoogleMapsLink from "../common/GoogleMapsLink";
import { Church } from "lucide-react";

export default function StStephens() {
  return (
    <ContentSection
      title="St. Stephen's Cathedral"
      headingLevel={3}
      icon={<Church aria-hidden="true" className="size-5 shrink-0" />}
      button={<GoogleMapsLink location="St Stephen's Cathedral" />}
    >
      <p>
        Roman Catholic Church built on the ruins of two earlier churches, famous
        for its multi-coloured tile roof and 137-foot-high south tower.
      </p>
    </ContentSection>
  );
}
