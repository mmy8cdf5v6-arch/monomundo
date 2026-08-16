import { describe, expect, it } from "vitest";
import {
  completedCount,
  completionRatio,
  emptyProgress,
  isLessonComplete,
  markRead,
  recordQuiz,
  resumeLessonId,
} from "./progress";

describe("ilerleme durumu", () => {
  it("okundu işareti dersi tamamlanmış saymaz", () => {
    const state = markRead(emptyProgress(), "esneklik", 1);
    expect(state.lessons["esneklik"].read).toBe(true);
    expect(isLessonComplete(state, "esneklik")).toBe(false);
  });

  it("yeterli doğru cevapla ders tamamlanır", () => {
    const state = recordQuiz(emptyProgress(), "esneklik", 2, 3, 1);
    expect(isLessonComplete(state, "esneklik")).toBe(true);
  });

  it("eşiğin altındaki puan dersi tamamlamaz", () => {
    const state = recordQuiz(emptyProgress(), "esneklik", 1, 3, 1);
    expect(isLessonComplete(state, "esneklik")).toBe(false);
  });

  it("en iyi puan korunur", () => {
    const first = recordQuiz(emptyProgress(), "esneklik", 3, 3, 1);
    const second = recordQuiz(first, "esneklik", 1, 3, 2);
    expect(second.lessons["esneklik"].bestScore).toBe(3);
    expect(isLessonComplete(second, "esneklik")).toBe(true);
  });

  it("tamamlanma oranını hesaplar", () => {
    const state = recordQuiz(emptyProgress(), "a", 3, 3, 1);
    expect(completedCount(state, ["a", "b", "c"])).toBe(1);
    expect(completionRatio(state, ["a", "b", "c"])).toBeCloseTo(1 / 3);
    expect(completionRatio(state, [])).toBe(0);
  });

  it("devam edilecek ders ilk tamamlanmamış derstir", () => {
    const state = recordQuiz(emptyProgress(), "a", 3, 3, 1);
    expect(resumeLessonId(state, ["a", "b", "c"])).toBe("b");
  });

  it("hepsi tamamlandıysa son okunan derse döner", () => {
    let state = recordQuiz(emptyProgress(), "a", 3, 3, 1);
    state = recordQuiz(state, "b", 3, 3, 2);
    expect(resumeLessonId(state, ["a", "b"])).toBe("b");
  });

  it("boş durumda ilk dersi önerir", () => {
    expect(resumeLessonId(emptyProgress(), ["a", "b"])).toBe("a");
  });
});
