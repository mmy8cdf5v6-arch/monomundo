import type { CardState } from "./srs";

export const PROGRESS_STORAGE_KEY = "iktisat-ilerleme-v1";

/** Bir dersin tamamlanmış sayılması için gereken doğru cevap oranı. */
export const PASS_RATIO = 2 / 3;

export type LessonProgress = {
  read: boolean;
  bestScore: number;
  questionCount: number;
  updatedAt: number;
};

export type ProgressState = {
  version: 1;
  lessons: Record<string, LessonProgress>;
  cards: Record<string, CardState>;
  lastLessonId?: string;
};

export function emptyProgress(): ProgressState {
  return { version: 1, lessons: {}, cards: {} };
}

function lessonEntry(state: ProgressState, lessonId: string): LessonProgress {
  return (
    state.lessons[lessonId] ?? {
      read: false,
      bestScore: 0,
      questionCount: 0,
      updatedAt: 0,
    }
  );
}

export function markRead(
  state: ProgressState,
  lessonId: string,
  now = Date.now(),
): ProgressState {
  const entry = lessonEntry(state, lessonId);
  return {
    ...state,
    lastLessonId: lessonId,
    lessons: {
      ...state.lessons,
      [lessonId]: { ...entry, read: true, updatedAt: now },
    },
  };
}

export function recordQuiz(
  state: ProgressState,
  lessonId: string,
  score: number,
  questionCount: number,
  now = Date.now(),
): ProgressState {
  const entry = lessonEntry(state, lessonId);
  return {
    ...state,
    lastLessonId: lessonId,
    lessons: {
      ...state.lessons,
      [lessonId]: {
        ...entry,
        read: true,
        bestScore: Math.max(entry.bestScore, score),
        questionCount,
        updatedAt: now,
      },
    },
  };
}

export function isLessonComplete(
  state: ProgressState,
  lessonId: string,
): boolean {
  const entry = state.lessons[lessonId];
  if (!entry || !entry.read || entry.questionCount === 0) return false;
  return entry.bestScore / entry.questionCount >= PASS_RATIO;
}

export function completedCount(
  state: ProgressState,
  lessonIds: readonly string[],
): number {
  return lessonIds.filter((id) => isLessonComplete(state, id)).length;
}

/** 0 ile 1 arasında tamamlanma oranı. */
export function completionRatio(
  state: ProgressState,
  lessonIds: readonly string[],
): number {
  if (lessonIds.length === 0) return 0;
  return completedCount(state, lessonIds) / lessonIds.length;
}

/**
 * Kaldığı yerden devam edilecek ders: tamamlanmamış ilk ders,
 * hepsi tamamlandıysa son okunan ders.
 */
export function resumeLessonId(
  state: ProgressState,
  orderedIds: readonly string[],
): string | undefined {
  const pending = orderedIds.find((id) => !isLessonComplete(state, id));
  if (pending) return pending;
  return state.lastLessonId ?? orderedIds[orderedIds.length - 1];
}

export function loadProgress(): ProgressState {
  if (typeof window === "undefined") return emptyProgress();
  try {
    const raw = window.localStorage.getItem(PROGRESS_STORAGE_KEY);
    if (!raw) return emptyProgress();
    const parsed = JSON.parse(raw) as Partial<ProgressState>;
    if (parsed.version !== 1) return emptyProgress();
    return {
      version: 1,
      lessons: parsed.lessons ?? {},
      cards: parsed.cards ?? {},
      lastLessonId: parsed.lastLessonId,
    };
  } catch {
    return emptyProgress();
  }
}

export function saveProgress(state: ProgressState): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(PROGRESS_STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Depolama dolu ya da kapalıysa sessizce geç; uygulama çalışmaya devam eder.
  }
}
