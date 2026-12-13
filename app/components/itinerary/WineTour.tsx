import ContentSection from "../common/ContentSection";
import GoogleMapsLink from "../common/GoogleMapsLink";
import { ArrowDown, PersonWalking, Wine } from "lucide-react";

export default function WineTour() {
  const stops = [
    { location: "Grinzing" },
    { location: "Nussberg" },
    { location: "Nussdorf" },
  ] as const;

  return (
    <ContentSection
      title="Wine Tour"
      headingLevel={3}
      icon={<Wine aria-hidden="true" className="size-5 shrink-0" />}
    >
      <p>Visit Heurigers (wine taverns) on a walk.</p>
      <div className="mt-3">
        <h4
          aria-label="Walking route"
          className="flex items-center gap-2 text-sm font-semibold text-red-700 dark:text-red-400"
        >
          <PersonWalking aria-hidden="true" className="size-5 shrink-0" />
        </h4>
        <div className="mt-1 pl-4">
          {stops.map(({ location }, index) => (
            <div key={location}>
              <div className="flex items-center gap-3">
                <span className="min-w-0 flex-1 font-medium text-zinc-900 dark:text-zinc-100">
                  {location}
                </span>
                <GoogleMapsLink location={location} small />
              </div>
              {index < stops.length - 1 && (
                <div className="flex pl-1">
                  <ArrowDown
                    aria-hidden="true"
                    className="size-3.5 text-red-600 dark:text-red-400"
                  />
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </ContentSection>
  );
}
