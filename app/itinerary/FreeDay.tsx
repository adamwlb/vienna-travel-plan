import { LayoutFreeform } from "lucide-react";
import ContentSection from "../components/common/ContentSection";

export default function FreeDay() {
  return (
    <ContentSection
      title="Free day!"
      headingLevel={3}
      icon={<LayoutFreeform aria-hidden="true" className="size-5 shrink-0" />}
    >
      <p>Whatever you would like.</p>
    </ContentSection>
  );
}
