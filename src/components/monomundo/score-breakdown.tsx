import type { DecisionCriterion } from "@/types/decision";

export function ScoreBreakdown({ criteria }: { criteria: DecisionCriterion[] }) {
  return (
    <div className="border-t border-stone-200 pt-6">
      <div className="grid gap-3 sm:grid-cols-2">
        {criteria.map((criterion) => (
          <div
            key={criterion.id}
            className="flex items-center justify-between border-b border-stone-200 py-3"
          >
            <span className="text-sm text-stone-600">{criterion.label}</span>
            <span className="text-sm font-semibold text-stone-950">
              {criterion.score}
            </span>
          </div>
        ))}
      </div>
      <p className="mt-5 max-w-2xl text-sm leading-6 text-stone-500">
        This score reflects the fit between this destination and the priorities stated in
        your request. It is a structured comparison using mock data, not a scientific
        prediction or guarantee.
      </p>
    </div>
  );
}
