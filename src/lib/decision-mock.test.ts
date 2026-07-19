import { describe, expect, it } from "vitest";
import { refineDecision } from "./decision-mock";

describe("refineDecision", () => {
  it("favors Crete for cheaper trips", () => {
    expect(refineDecision("Make it cheaper").ranking[0]).toBe("crete");
  });

  it("favors Mallorca for beach trips", () => {
    expect(refineDecision("Prioritize the beach").ranking[0]).toBe("mallorca");
  });

  it("preserves Madeira for quiet trips", () => {
    expect(refineDecision("Make it quieter").ranking[0]).toBe("madeira");
  });

  it("does not crash on unknown refinements", () => {
    expect(refineDecision("Add more art museums").ranking).toEqual([
      "madeira",
      "mallorca",
      "crete",
    ]);
  });
});
