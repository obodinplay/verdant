import Link from "next/link";

export default function Home() {
  return (
    <>
      <Link
        className="absolute right-4 top-4 z-20 inline-flex min-h-11 items-center justify-center rounded-full border border-white/70 bg-black/50 px-5 text-sm font-medium text-white transition-colors hover:bg-black/70 sm:right-6 sm:top-6"
        href="/creators"
      >
        For creators
      </Link>
      <main className="relative z-10 flex min-h-screen w-full max-w-3xl flex-col items-center justify-center px-6 py-32 text-center text-white sm:items-start sm:px-16 sm:text-left">
        <p className="text-xs font-semibold uppercase tracking-[0.25em] text-lime-200">
          Welcome to Verdant
        </p>
        <h1 className="mt-5 text-4xl font-semibold tracking-tight sm:text-5xl">
          Pleasure, naturally.
        </h1>
        <p className="mt-5 max-w-md text-base leading-7 text-white/80">
          Age verification is required to enter.
        </p>
        <button
          className="mt-8 inline-flex min-h-12 items-center justify-center rounded-full bg-white/70 px-7 text-sm font-semibold text-zinc-900 disabled:cursor-not-allowed"
          disabled
          aria-describedby="verification-status"
        >
          Verify age
        </button>
        <p id="verification-status" className="mt-3 text-sm text-white/80">
          Age verification is temporarily unavailable.
        </p>
      </main>
    </>
  );
}
