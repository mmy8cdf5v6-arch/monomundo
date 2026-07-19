"use client";

import { ArrowRight } from "lucide-react";
import { FormEvent } from "react";

const examples = [
  "A warm European destination in October",
  "A quiet five-day trip with good food",
  "A family-friendly beach destination",
];

type IntentCaptureProps = {
  value: string;
  onChange: (value: string) => void;
  onSubmit: () => void;
};

export function IntentCapture({ value, onChange, onSubmit }: IntentCaptureProps) {
  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (value.trim()) onSubmit();
  }

  return (
    <main className="mx-auto flex min-h-screen w-full max-w-6xl flex-col px-5 py-6 sm:px-8 sm:py-8 lg:px-12">
      <header className="flex items-center justify-between border-b border-stone-200 pb-5">
        <span className="text-xs font-semibold tracking-[0.26em] text-stone-950">
          MONOMUNDO
        </span>
        <span className="text-xs text-stone-500">Decision intelligence for travel</span>
      </header>

      <section className="flex flex-1 items-center py-14 sm:py-20">
        <div className="w-full max-w-3xl">
          <p className="mb-4 text-sm font-medium text-teal-700">
            Start with the decision, not the destination.
          </p>
          <h1 className="max-w-2xl text-4xl font-medium tracking-[-0.04em] text-stone-950 sm:text-6xl">
            What are you trying to decide?
          </h1>
          <p className="mt-6 max-w-2xl text-base leading-7 text-stone-600 sm:text-lg">
            Tell us what kind of trip you are considering. Monomundo will help you compare
            the strongest options.
          </p>

          <form onSubmit={handleSubmit} className="mt-10">
            <label htmlFor="travel-intent" className="sr-only">
              Describe your travel decision
            </label>
            <textarea
              id="travel-intent"
              value={value}
              onChange={(event) => onChange(event.target.value)}
              placeholder="I want somewhere warm and quiet in October for five days."
              rows={5}
              className="w-full resize-none border border-stone-300 bg-white px-5 py-5 text-lg leading-8 text-stone-950 outline-none transition placeholder:text-stone-400 focus:border-teal-700 focus:ring-2 focus:ring-teal-700/15"
            />
            <div className="mt-4 flex justify-end">
              <button
                type="submit"
                disabled={!value.trim()}
                className="inline-flex min-h-12 items-center gap-2 bg-stone-950 px-5 py-3 text-sm font-medium text-white transition hover:bg-teal-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-700 focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:bg-stone-300"
              >
                Start Decision <ArrowRight aria-hidden="true" size={17} />
              </button>
            </div>
          </form>

          <div className="mt-10 border-t border-stone-200 pt-6">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-stone-500">
              Try an example
            </p>
            <div className="mt-3 flex flex-wrap gap-2">
              {examples.map((example) => (
                <button
                  key={example}
                  type="button"
                  onClick={() => onChange(example)}
                  className="min-h-11 border border-stone-200 bg-white px-4 py-2 text-left text-sm text-stone-700 transition hover:border-stone-400 hover:text-stone-950 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-700 focus-visible:ring-offset-2"
                >
                  {example}
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
