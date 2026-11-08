import { MapPin as MapPinIcon } from "lucide-react";
import type { ViennaLocation } from "@/app/helpers/ViennaLocation";
import { getGoogleMapsUrl } from "@/app/helpers/maps";

const sharedPinClasses = [
  "inline-flex shrink-0 rounded-full border border-amber-200 text-amber-800",
  "transition-colors hover:bg-amber-50 focus-visible:outline-2",
  "focus-visible:outline-offset-2 focus-visible:outline-amber-700",
  "dark:border-amber-800 dark:text-amber-300 dark:hover:bg-zinc-800",
].join(" ");

const labeledPinClasses = [
  sharedPinClasses,
  "items-center gap-2 px-3 py-1.5 text-sm font-medium",
].join(" ");

const iconOnlyPinClasses = [
  sharedPinClasses,
  "size-9 items-center justify-center",
].join(" ");

const getPinClasses = (label: string | undefined): string => {
  if (label) {
    return labeledPinClasses;
  }
  return iconOnlyPinClasses;
};

export default function MapPin({
  location,
  label,
}: {
  location: ViennaLocation;
  label?: string;
}) {
  return (
    <a
      aria-label={`Open ${location} in Google Maps`}
      className={getPinClasses(label)}
      href={getGoogleMapsUrl(location)}
      rel="noopener noreferrer"
      target="_blank"
    >
      <MapPinIcon aria-hidden="true" className="size-4 shrink-0" />
      {label && <span>{label}</span>}
    </a>
  );
}
