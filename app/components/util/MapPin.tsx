import type { CSSProperties } from "react";
import type { ViennaLocation } from "@/app/helpers/ViennaLocation";
import { getGoogleMapsUrl } from "@/app/helpers/maps";

type What3WordsLinkProps = {
  location: ViennaLocation;
  style?: CSSProperties;
};

export default function MapPin({ location, style }: What3WordsLinkProps) {
  return (
    <a
      aria-label={`Open ${location} in Google Maps`}
      className="group absolute z-10 flex -translate-x-1/2 -translate-y-1/2 flex-col items-center gap-1 text-center focus-visible:rounded-lg focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-emerald-900"
      href={getGoogleMapsUrl(location)}
      rel="noopener noreferrer"
      style={style}
      target="_blank"
    >
      <span className="flex size-9 items-center justify-center rounded-full border-2 border-white bg-emerald-800 text-white shadow-md transition group-hover:scale-110 group-hover:bg-emerald-700 sm:size-10">
        <svg
          aria-hidden="true"
          className="size-4 sm:size-[18px]"
          fill="currentColor"
          viewBox="0 0 20 20"
        >
          <path d="M10 1.75a6.25 6.25 0 0 0-6.25 6.25c0 4.42 5.42 9.63 5.65 9.85a.88.88 0 0 0 1.2 0c.23-.22 5.65-5.43 5.65-9.85A6.25 6.25 0 0 0 10 1.75Zm0 8.5a2.25 2.25 0 1 1 0-4.5 2.25 2.25 0 0 1 0 4.5Z" />
        </svg>
      </span>
      <span className="max-w-28 rounded-md bg-white/90 px-2 py-1 text-[10px] leading-tight font-semibold text-zinc-800 shadow-sm backdrop-blur-sm transition group-hover:bg-white sm:max-w-none sm:text-xs">
        {location}
      </span>
    </a>
  );
}
