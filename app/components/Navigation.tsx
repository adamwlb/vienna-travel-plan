import Link from "next/link";

export default function Navigation() {
  return (
    <nav
      aria-label="Main navigation"
      className="border-b border-zinc-200 dark:border-zinc-800"
    >
      <div className="mx-auto flex w-full max-w-3xl items-center gap-6 px-6 py-4">
        {[
          ["Home", "/"],
          ["Itinerary", "/itinerary"],
          ["Getting Around", "/getting-around"],
          ["Trip Info", "/trip-info"],
        ].map(([label, href]) => (
          <Link
            key={href}
            className="font-medium text-amber-700 transition-colors hover:text-amber-800 hover:underline dark:text-amber-400 dark:hover:text-amber-300"
            href={href}
          >
            {label}
          </Link>
        ))}
      </div>
    </nav>
  );
}
