"use client";

import { ChevronDown, RotateCcw } from "lucide-react";
import { useMemo, useState } from "react";
import { destinations } from "@/data/destinations";
import { refineDecision } from "@/lib/decision-mock";
import type { DestinationRecommendation } from "@/types/decision";
import { DecisionScore } from "./decision-score";
import { DestinationCard } from "./destination-card";
import { RefineDecision } from "./refine-decision";
import { ScoreBreakdown } from "./score-breakdown";

type DecisionWorkspaceProps = {
  query: string;
  onRestart: () => void;
};

export function DecisionWorkspace({ query, onRestart }: DecisionWorkspaceProps) {
  const [ranking, setRanking] = useState(
    destinations.map((destination) => destination.id),
  );
  const [primaryId, setPrimaryId] = useState("madeira");
  const [showBreakdown, setShowBreakdown] = useState(false);
  const [refinementMessage, setRefinementMessage] = useState("");

  const orderedDestinations = useMemo(
    () =>
      ranking
        .map((id) => destinations.find((destination) => destination.id === id))
        .filter((destination): destination is DestinationRecommendation =>
          Boolean(destination),
        ),
    [ranking],
  );

  const primary =
    orderedDestinations.find((destination) => destination.id === primaryId) ??
    orderedDestinations[0];
  const alternatives = orderedDestinations.filter(
    (destination) => destination.id !== primary.id,
  );

  function promoteDestination(id: string) {
    setPrimaryId(id);
    setShowBreakdown(false);
    setRefinementMessage("");
  }

  function handleRefine(value: string) {
    const result = refineDecision(value);
    setRanking(result.ranking);
    setPrimaryId(result.ranking[0]);
    setShowBreakdown(false);
    setRefinementMessage(result.message);
  }

  return (
    <main className="mx-auto min-h-screen w-full max-w-6xl px-5 py-6 sm:px-8 sm:py-8 lg:px-12">
      <header className="flex items-center justify-between border-b border-stone-200 pb-5">
        <span className="text-xs font-semibold tracking-[0.26em] text-stone-950">
          MONOMUNDO
        </span>
        <button
          type="button"
          onClick={onRestart}
          className="inline-flex min-h-10 items-center gap-2 px-2 text-sm text-stone-600 transition hover:text-stone-950 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-700 focus-visible:ring-offset-2"
        >
          <RotateCcw size={15} aria-hidden="true" /> Start over
        </button>
      </header>

      <section className="py-10 sm:py-14">
        <p className="text-sm font-medium text-teal-700">Your decision</p>
        <h1 className="mt-3 max-w-4xl text-3xl font-medium tracking-[-0.035em] text-stone-950 sm:text-5xl">
          {query}
        </h1>
      </section>

      <section
        className="border-y border-stone-300 py-8 sm:py-10"
        aria-labelledby="primary-heading"
      >
        <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_180px] lg:gap-12">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-stone-500">
              Strongest overall match
            </p>
            <div className="mt-3 flex flex-wrap items-baseline gap-x-3 gap-y-1">
              <h2
                id="primary-heading"
                className="text-4xl font-medium tracking-[-0.04em] text-stone-950 sm:text-5xl"
              >
                {primary.name}
              </h2>
              <span className="text-lg text-stone-500">{primary.country}</span>
            </div>
            <p className="mt-5 max-w-2xl text-lg leading-8 text-stone-700">
              {primary.summary}
            </p>
          </div>
          <DecisionScore score={primary.decisionScore} confidence={primary.confidence} />
        </div>

        <div className="mt-10 grid gap-8 lg:grid-cols-2 lg:gap-12">
          <div>
            <h3 className="text-sm font-semibold text-stone-950">Why it fits</h3>
            <ul className="mt-4 space-y-3">
              {primary.reasons.map((reason) => (
                <li key={reason} className="flex gap-3 text-sm leading-6 text-stone-700">
                  <span
                    className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-teal-700"
                    aria-hidden="true"
                  />
                  {reason}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="text-sm font-semibold text-stone-950">
              Trade-offs to consider
            </h3>
            <ul className="mt-4 space-y-3">
              {primary.tradeoffs.map((tradeoff) => (
                <li
                  key={tradeoff}
                  className="flex gap-3 text-sm leading-6 text-stone-700"
                >
                  <span
                    className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-stone-400"
                    aria-hidden="true"
                  />
                  {tradeoff}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-8">
          <button
            type="button"
            onClick={() => setShowBreakdown((current) => !current)}
            aria-expanded={showBreakdown}
            className="inline-flex min-h-11 items-center gap-2 border border-stone-300 px-4 py-2 text-sm font-medium text-stone-800 transition hover:border-stone-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-700 focus-visible:ring-offset-2"
          >
            Why this?
            <ChevronDown
              size={16}
              aria-hidden="true"
              className={`transition-transform motion-reduce:transition-none ${showBreakdown ? "rotate-180" : ""}`}
            />
          </button>
          {showBreakdown ? (
            <div className="mt-6">
              <ScoreBreakdown criteria={primary.criteria} />
            </div>
          ) : null}
        </div>
      </section>

      <section className="py-10 sm:py-12" aria-labelledby="alternatives-heading">
        <div className="flex items-end justify-between gap-6">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-stone-500">
              Alternatives
            </p>
            <h2
              id="alternatives-heading"
              className="mt-2 text-2xl font-medium tracking-[-0.025em] text-stone-950"
            >
              Other strong options
            </h2>
          </div>
          <span className="hidden text-xs text-stone-500 sm:block">
            Select to inspect as primary
          </span>
        </div>
        <div className="mt-5">
          {alternatives.map((destination) => (
            <DestinationCard
              key={destination.id}
              destination={destination}
              onSelect={() => promoteDestination(destination.id)}
            />
          ))}
        </div>
      </section>

      <div className="pb-12 sm:pb-16">
        <RefineDecision onRefine={handleRefine} message={refinementMessage} />
      </div>
    </main>
  );
}
