"use client";

import { useState } from "react";
import { Eye } from "lucide-react";

const buttonStyleClasses =
  "inline-flex items-center gap-2 rounded-full border border-red-200 px-4 py-2 text-sm font-medium text-red-800 transition-colors hover:bg-red-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-700 dark:border-red-800 dark:text-red-300 dark:hover:bg-zinc-800 dark:focus-visible:outline-red-400";

export default function SurpriseDestination() {
  const [isRevealed, setIsRevealed] = useState(false);

  return (
    <div className="mt-3 flex flex-col items-center gap-5">
      <h1 className="text-5xl font-semibold tracking-tight text-red-700 sm:text-6xl dark:text-red-400">
        <span
          id="surprise-destination"
          aria-hidden={!isRevealed}
          className={isRevealed ? undefined : "select-none blur-xl"}
        >
          Vienna
        </span>
        {!isRevealed && (
          <span className="sr-only">Surprise destination hidden</span>
        )}
      </h1>
      <button
        type="button"
        aria-controls="surprise-destination"
        aria-expanded={isRevealed}
        aria-hidden={isRevealed}
        disabled={isRevealed}
        tabIndex={isRevealed ? -1 : undefined}
        className={
          isRevealed ? `${buttonStyleClasses} invisible` : buttonStyleClasses
        }
        onClick={() => setIsRevealed(true)}
      >
        <Eye aria-hidden="true" className="size-4" />
        Reveal destination
      </button>
    </div>
  );
}
