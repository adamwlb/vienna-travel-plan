import Countdown from "./components/util/Countdown";

export default function Home() {
  return (
    <main className="mx-auto flex w-full max-w-3xl flex-1 items-center px-6 py-16">
      <section className="w-full text-center">
        <p className="text-sm font-semibold tracking-[0.2em] text-amber-700 uppercase dark:text-amber-400">
          Happy 30th Birthday!
        </p>
        <h1 className="mt-3 text-5xl font-semibold tracking-tight text-amber-700 sm:text-6xl dark:text-amber-400">
          Vienna
        </h1>

        <div className="mx-auto mt-8 max-w-xl rounded-3xl border border-amber-200 bg-gradient-to-br from-amber-50 via-white to-orange-100 px-6 py-8 shadow-sm sm:px-10 sm:py-10 dark:border-amber-900/60 dark:from-zinc-900 dark:via-zinc-900 dark:to-amber-950/50">
          <p className="text-2xl font-semibold tracking-tight text-amber-800 sm:text-3xl dark:text-amber-300">
            15th – 20th April 2027
          </p>
          <div className="mt-5 border-t border-amber-200/80 pt-5 dark:border-amber-900/60">
            <Countdown date={new Date(2027, 3, 15)} />
          </div>
        </div>
      </section>
    </main>
  );
}
