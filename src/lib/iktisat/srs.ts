/**
 * Leitner kutularına dayalı basit aralıklı tekrar.
 * Doğru bilinen kart bir üst kutuya çıkar ve daha uzun süre sonra sorulur;
 * yanlış bilinen kart birinci kutuya döner.
 */

export const BOX_COUNT = 5;

/** Kutu numarasına göre gün cinsinden tekrar aralığı (1. kutu aynı gün). */
export const BOX_INTERVALS_DAYS = [0, 1, 3, 7, 21];

const DAY_MS = 24 * 60 * 60 * 1000;

export type CardState = {
  box: number;
  dueAt: number;
  seen: number;
  correct: number;
};

export function newCardState(now = Date.now()): CardState {
  return { box: 1, dueAt: now, seen: 0, correct: 0 };
}

export function intervalMs(box: number): number {
  const index = Math.min(Math.max(box, 1), BOX_COUNT) - 1;
  return BOX_INTERVALS_DAYS[index] * DAY_MS;
}

export function reviewCard(
  state: CardState,
  wasCorrect: boolean,
  now = Date.now(),
): CardState {
  const box = wasCorrect ? Math.min(state.box + 1, BOX_COUNT) : 1;
  return {
    box,
    dueAt: now + intervalMs(box),
    seen: state.seen + 1,
    correct: state.correct + (wasCorrect ? 1 : 0),
  };
}

export function isDue(state: CardState | undefined, now = Date.now()): boolean {
  if (!state) return true;
  return state.dueAt <= now;
}

/** Zamanı gelmiş kartları önce en eski vadeli olacak şekilde sıralar. */
export function dueCardIds(
  cardIds: readonly string[],
  states: Readonly<Record<string, CardState>>,
  now = Date.now(),
): string[] {
  return cardIds
    .filter((id) => isDue(states[id], now))
    .sort((a, b) => (states[a]?.dueAt ?? 0) - (states[b]?.dueAt ?? 0));
}

/** Bir oturumda sorulacak en fazla kart sayısı; deste ilk gün ezici olmasın. */
export const SESSION_LIMIT = 15;

/** Oturum destesi: vadesi gelenlerin ilk SESSION_LIMIT tanesi. */
export function sessionCardIds(
  cardIds: readonly string[],
  states: Readonly<Record<string, CardState>>,
  now = Date.now(),
  limit = SESSION_LIMIT,
): string[] {
  return dueCardIds(cardIds, states, now).slice(0, limit);
}

export type DeckStats = {
  total: number;
  due: number;
  learned: number;
};

/** Kutu 4 ve üstü kartlar "öğrenildi" sayılır. */
export function deckStats(
  cardIds: readonly string[],
  states: Readonly<Record<string, CardState>>,
  now = Date.now(),
): DeckStats {
  return {
    total: cardIds.length,
    due: dueCardIds(cardIds, states, now).length,
    learned: cardIds.filter((id) => (states[id]?.box ?? 1) >= 4).length,
  };
}
