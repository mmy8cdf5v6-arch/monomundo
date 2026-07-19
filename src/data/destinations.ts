import type { DestinationRecommendation } from "@/types/decision";

export const destinations: DestinationRecommendation[] = [
  {
    id: "madeira",
    name: "Madeira",
    country: "Portugal",
    decisionScore: 92,
    confidence: "high",
    summary:
      "The strongest overall match for warm weather, calm surroundings and a compact five-day trip.",
    reasons: [
      "Mild October climate",
      "Calm pace without feeling isolated",
      "Strong food and nature combination",
      "Suitable for a five-day itinerary",
    ],
    tradeoffs: [
      "Less suited to a classic sandy-beach holiday",
      "Car rental may improve the experience",
    ],
    criteria: [
      { id: "climate", label: "Climate match", score: 96 },
      { id: "length", label: "Trip length fit", score: 91 },
      { id: "style", label: "Travel style fit", score: 94 },
      { id: "budget", label: "Budget fit", score: 83 },
    ],
  },
  {
    id: "mallorca",
    name: "Mallorca",
    country: "Spain",
    decisionScore: 86,
    confidence: "medium",
    summary: "Better for beaches and variety, but busier and less consistently quiet.",
    reasons: [
      "Excellent beach access",
      "Broad choice of towns and restaurants",
      "Easy to shape around different travel styles",
    ],
    tradeoffs: [
      "Popular areas can feel busy",
      "Quietness varies significantly by location",
    ],
    criteria: [
      { id: "climate", label: "Climate match", score: 89 },
      { id: "length", label: "Trip length fit", score: 88 },
      { id: "style", label: "Travel style fit", score: 80 },
      { id: "budget", label: "Budget fit", score: 82 },
    ],
  },
  {
    id: "crete",
    name: "Crete",
    country: "Greece",
    decisionScore: 82,
    confidence: "medium",
    summary:
      "Strong food and cultural fit, but travel distances make a five-day trip less efficient.",
    reasons: [
      "Strong local food culture",
      "Good value across many areas",
      "Rich mix of coast, history and village life",
    ],
    tradeoffs: [
      "Longer internal travel distances",
      "A five-day itinerary requires tighter choices",
    ],
    criteria: [
      { id: "climate", label: "Climate match", score: 87 },
      { id: "length", label: "Trip length fit", score: 74 },
      { id: "style", label: "Travel style fit", score: 86 },
      { id: "budget", label: "Budget fit", score: 90 },
    ],
  },
];
