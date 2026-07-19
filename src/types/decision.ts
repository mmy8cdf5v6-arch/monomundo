export type DecisionCriterion = {
  id: string;
  label: string;
  score: number;
};

export type DestinationRecommendation = {
  id: string;
  name: string;
  country: string;
  decisionScore: number;
  confidence: "low" | "medium" | "high";
  summary: string;
  reasons: string[];
  tradeoffs: string[];
  criteria: DecisionCriterion[];
};

export type DecisionState = "intent-capture" | "understanding" | "workspace";

export type RefinementResult = {
  ranking: string[];
  message: string;
  matchedPriority: "cheaper" | "beach" | "quiet" | "unknown";
};
