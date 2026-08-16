import { glossary } from "@/data/iktisat/glossary";
import { thinkers } from "@/data/iktisat/thinkers";
import type { StudyCard } from "@/types/iktisat";

/** Sözlük ve düşünür verisinden üretilen tekrar destesi. */
export const studyCards: StudyCard[] = [
  ...glossary.map<StudyCard>((entry) => ({
    id: `terim-${entry.id}`,
    kind: "terim",
    front: entry.term,
    back: entry.definition,
    hint: entry.lessonId,
  })),
  ...thinkers.map<StudyCard>((thinker) => ({
    id: `dusunur-${thinker.id}`,
    kind: "dusunur",
    front: thinker.name,
    back: `${thinker.oneLiner} (${thinker.lifespan}, ${thinker.school})`,
    hint: thinker.lessonId,
  })),
];

export const studyCardIds: string[] = studyCards.map((card) => card.id);

export function getStudyCard(id: string): StudyCard | undefined {
  return studyCards.find((card) => card.id === id);
}
