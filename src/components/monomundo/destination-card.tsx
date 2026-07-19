import { ArrowUpRight } from "lucide-react";
import type { DestinationRecommendation } from "@/types/decision";

type DestinationCardProps = {
  destination: DestinationRecommendation;
  onSelect: () => void;
};

export function DestinationCard({ destination, onSelect }: DestinationCardProps) {
  return (
    <button
      type="button"
      onClick={onSelect}
      className="group w-full border-t border-stone-200 py-5 text-left transition hover:border-stone-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-700 focus-visible:ring-offset-4"
      aria-label={`Make ${destination.name} the primary recommendation`}
    >
      <div className="flex items-start justify-between gap-5">
        <div>
          <div className="flex items-baseline gap-2">
            <h3 className="text-xl font-medium tracking-[-0.02em] text-stone-950">
              {destination.name}
            </h3>
            <span className="text-sm text-stone-500">{destination.country}</span>
          </div>
          <p className="mt-2 max-w-xl text-sm leading-6 text-stone-600">
            {destination.summary}
          </p>
        </div>
        <div className="flex shrink-0 items-center gap-4">
          <span className="text-2xl font-medium text-stone-950">
            {destination.decisionScore}
          </span>
          <ArrowUpRight
            className="text-stone-400 transition group-hover:text-teal-700"
            size={18}
            aria-hidden="true"
          />
        </div>
      </div>
    </button>
  );
}
