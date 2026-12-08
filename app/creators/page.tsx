import Link from "next/link";

export const metadata = { title: "For creators | Verdant" };

const steps = [
  {
    number: "01",
    title: "A small first group",
    description:
      "We plan to begin with 5–10 invited creators and verify each creator before they can participate.",
  },
  {
    number: "02",
    title: "Every video reviewed",
    description:
      "Our planned process includes automated safety checks and manual approval before any video is published.",
  },
  {
    number: "03",
    title: "A considered launch",
    description:
      "There will be no anonymous uploads or live streaming in the initial launch.",
  },
];

export default function CreatorsPage() {
  return (
    <main className="w-full max-w-4xl px-5 pb-12 pt-28 text-white sm:px-8 sm:pb-20 sm:pt-36">
      <div className="rounded-3xl border border-white/15 bg-zinc-950/90 p-7 shadow-2xl sm:p-12">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-lime-300">
          Verdant for creators · 18+
        </p>
        <h1 className="mt-4 max-w-2xl text-4xl font-semibold tracking-tight sm:text-5xl">
          Let’s build something together.
        </h1>
        <p className="mt-5 max-w-2xl text-base leading-7 text-zinc-300 sm:text-lg">
          Verdant is in waitlist mode. We’re planning a small, invitation-only
          launch for adult creators, with time and care given to every submission.
        </p>

        <section aria-labelledby="launch-plan" className="mt-10 border-t border-white/15 pt-8">
          <h2 id="launch-plan" className="text-xl font-semibold">Our planned approach</h2>
          <div className="mt-6 grid gap-6 sm:grid-cols-3">
            {steps.map((step) => (
              <div key={step.number}>
                <p className="text-sm font-medium text-lime-300">{step.number}</p>
                <h3 className="mt-2 font-semibold">{step.title}</h3>
                <p className="mt-2 text-sm leading-6 text-zinc-300">{step.description}</p>
              </div>
            ))}
          </div>
        </section>

        <div className="mt-10 rounded-2xl bg-white/5 p-5 sm:p-6">
          <h2 className="text-lg font-semibold">Interested in creating with us?</h2>
          <p className="mt-2 max-w-2xl text-sm leading-6 text-zinc-300">
            Join the general waiting list for updates. Creator applications and
            video submissions are not open yet.
          </p>
          <div className="mt-5 flex flex-wrap items-center gap-5">
            <Link
              href="/register"
              className="inline-flex min-h-12 items-center justify-center rounded-full bg-lime-300 px-6 text-sm font-semibold text-zinc-950 transition-colors hover:bg-lime-200"
            >
              Join the waiting list
            </Link>
            <Link href="/" className="text-sm text-zinc-300 underline underline-offset-4 hover:text-white">
              Back to home
            </Link>
          </div>
        </div>
      </div>
    </main>
  );
}
