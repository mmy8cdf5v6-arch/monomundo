"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import {
  emptyProgress,
  loadProgress,
  markRead,
  recordQuiz,
  saveProgress,
  type ProgressState,
} from "@/lib/iktisat/progress";
import { newCardState, reviewCard, type CardState } from "@/lib/iktisat/srs";

type ProgressContextValue = {
  /** localStorage okunana kadar false kalır; sunucu ve istemci çıktısı böyle eşleşir. */
  ready: boolean;
  progress: ProgressState;
  cardState: (cardId: string) => CardState | undefined;
  onLessonRead: (lessonId: string) => void;
  onQuizFinished: (lessonId: string, score: number, total: number) => void;
  onCardReviewed: (cardId: string, wasCorrect: boolean) => void;
  resetProgress: () => void;
};

const ProgressContext = createContext<ProgressContextValue | null>(null);

export function ProgressProvider({ children }: { children: React.ReactNode }) {
  const [progress, setProgress] = useState<ProgressState>(emptyProgress);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    setProgress(loadProgress());
    setReady(true);
  }, []);

  const update = useCallback(
    (next: (current: ProgressState) => ProgressState) => {
      setProgress((current) => {
        const value = next(current);
        saveProgress(value);
        return value;
      });
    },
    [],
  );

  // Eylemler kimliğini korur; bileşenler bunları effect bağımlılığı olarak
  // güvenle listeleyebilir.
  const onLessonRead = useCallback(
    (lessonId: string) => update((current) => markRead(current, lessonId)),
    [update],
  );

  const onQuizFinished = useCallback(
    (lessonId: string, score: number, total: number) =>
      update((current) => recordQuiz(current, lessonId, score, total)),
    [update],
  );

  const onCardReviewed = useCallback(
    (cardId: string, wasCorrect: boolean) =>
      update((current) => ({
        ...current,
        cards: {
          ...current.cards,
          [cardId]: reviewCard(
            current.cards[cardId] ?? newCardState(),
            wasCorrect,
          ),
        },
      })),
    [update],
  );

  const resetProgress = useCallback(
    () => update(() => emptyProgress()),
    [update],
  );

  const value = useMemo<ProgressContextValue>(
    () => ({
      ready,
      progress,
      cardState: (cardId) => progress.cards[cardId],
      onLessonRead,
      onQuizFinished,
      onCardReviewed,
      resetProgress,
    }),
    [
      progress,
      ready,
      onLessonRead,
      onQuizFinished,
      onCardReviewed,
      resetProgress,
    ],
  );

  return (
    <ProgressContext.Provider value={value}>
      {children}
    </ProgressContext.Provider>
  );
}

export function useProgress(): ProgressContextValue {
  const context = useContext(ProgressContext);
  if (!context) {
    throw new Error("useProgress, ProgressProvider içinde kullanılmalıdır.");
  }
  return context;
}
