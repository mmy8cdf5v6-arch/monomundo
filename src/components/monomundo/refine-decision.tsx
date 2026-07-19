"use client";

import { FormEvent, useState } from "react";

type RefineDecisionProps = {
  onRefine: (value: string) => void;
  message: string;
};

export function RefineDecision({ onRefine, message }: RefineDecisionProps) {
  const [value, setValue] = useState("");

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!value.trim()) return;
    onRefine(value);
  }

  return (
    <section className="border-t border-stone-300 pt-8" aria-labelledby="refine-heading">
      <h2
        id="refine-heading"
        className="text-2xl font-medium tracking-[-0.025em] text-stone-950"
      >
        Refine this decision
      </h2>
      <p className="mt-2 text-sm leading-6 text-stone-600">
        Add one priority and see how the ranking changes.
      </p>
      <form onSubmit={submit} className="mt-5 flex flex-col gap-3 sm:flex-row">
        <label htmlFor="refinement" className="sr-only">
          Refinement request
        </label>
        <input
          id="refinement"
          value={value}
          onChange={(event) => setValue(event.target.value)}
          placeholder="Make it cheaper, quieter or more suitable for a child..."
          className="min-h-12 flex-1 border border-stone-300 bg-white px-4 text-base text-stone-950 outline-none placeholder:text-stone-400 focus:border-teal-700 focus:ring-2 focus:ring-teal-700/15"
        />
        <button
          type="submit"
          disabled={!value.trim()}
          className="min-h-12 bg-stone-950 px-5 text-sm font-medium text-white transition hover:bg-teal-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-700 focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:bg-stone-300"
        >
          Refine
        </button>
      </form>
      {message ? (
        <p
          className="mt-4 border-l-2 border-teal-700 pl-4 text-sm leading-6 text-stone-700"
          role="status"
        >
          {message}
        </p>
      ) : null}
    </section>
  );
}
