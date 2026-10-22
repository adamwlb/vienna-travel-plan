import Link from "next/link";

export default function Navigation() {
  return (
    <nav aria-label="Main navigation" className="border-b border-zinc-200">
      <div className="mx-auto flex w-full max-w-3xl items-center gap-6 px-6 py-4">
        <Link className="font-medium tforeground  hover:underline" href="/">
          Home
        </Link>
        <Link
          className="font-medium text-foreground hover:underline"
          href="/itinerary"
        >
          Itinerary
        </Link>
        <Link
          className="font-medium text-foreground hover:underline"
          href="/getting-around"
        >
          Getting Around
        </Link>
        <Link
          className="font-medium text-foreground hover:underline"
          href="/trip-info"
        >
          Trip Info
        </Link>
      </div>
    </nav>
  );
}
