"use client";

import { Check } from "lucide-react";

const criteria = ["Climate", "Duration", "Travel style", "Budget sensitivity"];

export function UnderstandingState() {
  return (
    <main className="mx-auto flex min-h-screen w-full max-w-5xl items-center px-5 py-12 sm:px-8">
      <section className="w-full max-w-2xl" aria-live="polite" aria-busy="true">
        <p className="text-sm font-medium text-teal-700">Decision in progress</p>
        <h1 className="mt-3 text-4xl font-medium tracking-[-0.035em] text-stone-950 sm:text-5xl">
          Understanding your trip
        </h1>
        <p className="mt-5 max-w-xl leading-7 text-stone-600">
          Translating your request into the priorities that matter for this decision.
        </p>

        <ol className="mt-10 divide-y divide-stone-200 border-y border-stone-200">
          {criteria.map((criterion, index) => (
            <li
              key={criterion}
              className="criterion-reveal flex items-center justify-between py-4 motion-reduce:opacity-100"
              style={{ animationDelay: `${index * 280}ms` }}
            >
              <span className="text-base text-stone-800">{criterion}</span>
              <span className="flex h-7 w-7 items-center justify-center rounded-full bg-teal-50 text-teal-800">
                <Check size={15} aria-hidden="true" />
                <span className="sr-only">Interpreted</span>
              </span>
            </li>
          ))}
        </ol>
      </section>
    </main>
  );
}
