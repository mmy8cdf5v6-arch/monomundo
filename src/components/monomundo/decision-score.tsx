type DecisionScoreProps = {
  score: number;
  confidence: "low" | "medium" | "high";
};

export function DecisionScore({ score, confidence }: DecisionScoreProps) {
  const confidenceLabel = `${confidence[0].toUpperCase()}${confidence.slice(1)} confidence`;

  return (
    <div className="min-w-36 border-l border-stone-200 pl-5 sm:pl-7">
      <p className="text-xs font-semibold uppercase tracking-[0.14em] text-stone-500">
        Decision Score
      </p>
      <p className="mt-2 text-5xl font-medium tracking-[-0.05em] text-stone-950">
        {score}
      </p>
      <p className="mt-2 text-sm text-teal-800">{confidenceLabel}</p>
    </div>
  );
}
