import ContentSection from "../components/common/ContentSection";
import MapPin from "../components/util/MapPin";
import { ShoppingBasket } from "lucide-react";

export default function Naschmarkt() {
  return (
    <ContentSection
      title="Naschmarkt"
      headingLevel={3}
      icon={<ShoppingBasket aria-hidden="true" className="size-5 shrink-0" />}
      button={<MapPin location="Naschmarkt" />}
    >
      <p>Amazing street food!</p>
    </ContentSection>
  );
}
