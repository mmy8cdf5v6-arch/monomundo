import type { RefinementResult } from "@/types/decision";

const defaultRanking = ["madeira", "mallorca", "crete"];

export function refineDecision(input: string): RefinementResult {
  const query = input.trim().toLocaleLowerCase("en-US");

  if (query.includes("cheaper") || query.includes("cheap") || query.includes("budget")) {
    return {
      ranking: ["crete", "madeira", "mallorca"],
      message: "Budget sensitivity now carries more weight, moving Crete to the lead.",
      matchedPriority: "cheaper",
    };
  }

  if (query.includes("beach") || query.includes("sandy")) {
    return {
      ranking: ["mallorca", "madeira", "crete"],
      message: "Beach quality now carries more weight, moving Mallorca to the lead.",
      matchedPriority: "beach",
    };
  }

  if (query.includes("quiet") || query.includes("calm")) {
    return {
      ranking: defaultRanking,
      message: "Quietness remains the strongest priority, so Madeira stays first.",
      matchedPriority: "quiet",
    };
  }

  return {
    ranking: defaultRanking,
    message:
      "Your priorities were updated. The current ranking remains the strongest fit.",
    matchedPriority: "unknown",
  };
}
