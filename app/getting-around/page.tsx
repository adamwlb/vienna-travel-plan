import AttractionMap from "../components/map/AttractionMap";

export default function GettingAroundPage() {
  return (
    <main className="mx-auto w-full max-w-3xl px-6 py-12">
      <h1 className="text-3xl font-semibold">Getting Around</h1>
      <p className="mt-4 text-zinc-600">
        Add transportation details and tips for getting around Vienna here.
      </p>
      <AttractionMap />
    </main>
  );
}
