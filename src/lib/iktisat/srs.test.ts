import { describe, expect, it } from "vitest";
import {
  BOX_COUNT,
  deckStats,
  dueCardIds,
  isDue,
  newCardState,
  reviewCard,
  SESSION_LIMIT,
  sessionCardIds,
} from "./srs";

const DAY = 24 * 60 * 60 * 1000;

describe("aralıklı tekrar", () => {
  it("yeni kart hemen sorulur", () => {
    expect(isDue(newCardState(1000), 1000)).toBe(true);
    expect(isDue(undefined, 1000)).toBe(true);
  });

  it("doğru cevap kartı bir üst kutuya taşır ve vadeyi uzatır", () => {
    const first = reviewCard(newCardState(0), true, 0);
    expect(first.box).toBe(2);
    expect(first.dueAt).toBe(DAY);

    const second = reviewCard(first, true, DAY);
    expect(second.box).toBe(3);
    expect(second.dueAt).toBe(DAY + 3 * DAY);
  });

  it("yanlış cevap kartı birinci kutuya döndürür", () => {
    let state = newCardState(0);
    state = reviewCard(state, true, 0);
    state = reviewCard(state, true, 0);
    expect(state.box).toBe(3);

    const failed = reviewCard(state, false, 100);
    expect(failed.box).toBe(1);
    expect(failed.dueAt).toBe(100);
    expect(failed.correct).toBe(2);
    expect(failed.seen).toBe(3);
  });

  it("kutu numarası üst sınırı aşmaz", () => {
    let state = newCardState(0);
    for (let i = 0; i < 10; i += 1) state = reviewCard(state, true, 0);
    expect(state.box).toBe(BOX_COUNT);
  });

  it("vadesi gelen kartları en eski vadeli önce sıralar", () => {
    const states = {
      a: { box: 2, dueAt: 500, seen: 1, correct: 1 },
      b: { box: 2, dueAt: 100, seen: 1, correct: 1 },
      c: { box: 2, dueAt: 5_000, seen: 1, correct: 1 },
    };
    expect(dueCardIds(["a", "b", "c"], states, 1_000)).toEqual(["b", "a"]);
  });

  it("oturum destesi üst sınırla kesilir", () => {
    const ids = Array.from({ length: 40 }, (_, i) => `k${i}`);
    expect(sessionCardIds(ids, {}, 1_000).length).toBe(SESSION_LIMIT);
    expect(sessionCardIds(ids, {}, 1_000, 5)).toEqual(ids.slice(0, 5));
  });

  it("deste istatistiklerini hesaplar", () => {
    const states = {
      a: { box: 4, dueAt: 10_000, seen: 3, correct: 3 },
      b: { box: 1, dueAt: 0, seen: 1, correct: 0 },
    };
    expect(deckStats(["a", "b", "c"], states, 1_000)).toEqual({
      total: 3,
      due: 2,
      learned: 1,
    });
  });
});
