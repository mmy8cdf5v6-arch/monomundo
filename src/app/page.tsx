"use client";

import { useEffect, useState } from "react";
import { DecisionWorkspace } from "@/components/monomundo/decision-workspace";
import { IntentCapture } from "@/components/monomundo/intent-capture";
import { UnderstandingState } from "@/components/monomundo/understanding-state";
import type { DecisionState } from "@/types/decision";

export default function Home() {
  const [state, setState] = useState<DecisionState>("intent-capture");
  const [query, setQuery] = useState("");

  useEffect(() => {
    if (state !== "understanding") return;
    const timer = window.setTimeout(() => setState("workspace"), 1900);
    return () => window.clearTimeout(timer);
  }, [state]);

  function restart() {
    setQuery("");
    setState("intent-capture");
  }

  if (state === "understanding") return <UnderstandingState />;
  if (state === "workspace")
    return <DecisionWorkspace query={query} onRestart={restart} />;

  return (
    <IntentCapture
      value={query}
      onChange={setQuery}
      onSubmit={() => setState("understanding")}
    />
  );
}
