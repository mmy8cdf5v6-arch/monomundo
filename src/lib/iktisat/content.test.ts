import { describe, expect, it } from "vitest";
import { glossary } from "@/data/iktisat/glossary";
import {
  getLesson,
  lessons,
  modules,
  nextLesson,
  orderedLessons,
  previousLesson,
} from "@/data/iktisat/lessons";
import { thinkers } from "@/data/iktisat/thinkers";
import { timeline } from "@/data/iktisat/timeline";
import { studyCardIds, studyCards } from "./cards";

const lessonIds = new Set(lessons.map((lesson) => lesson.id));

describe("içerik bütünlüğü", () => {
  it("ders kimlikleri benzersizdir", () => {
    expect(lessonIds.size).toBe(lessons.length);
  });

  it("her ders tanımlı bir modüle aittir", () => {
    const moduleIds = new Set(modules.map((module) => module.id));
    for (const lesson of lessons) {
      expect(moduleIds.has(lesson.moduleId)).toBe(true);
    }
  });

  it("her dersin bölümleri ve sınavı vardır", () => {
    for (const lesson of lessons) {
      expect(lesson.sections.length).toBeGreaterThan(0);
      expect(lesson.quiz.length).toBeGreaterThan(0);
      expect(lesson.minutes).toBeGreaterThan(0);
    }
  });

  it("sınav cevap indeksleri geçerlidir ve soru kimlikleri benzersizdir", () => {
    for (const lesson of lessons) {
      const ids = new Set(lesson.quiz.map((question) => question.id));
      expect(ids.size).toBe(lesson.quiz.length);
      for (const question of lesson.quiz) {
        expect(question.options.length).toBeGreaterThanOrEqual(2);
        expect(question.answerIndex).toBeGreaterThanOrEqual(0);
        expect(question.answerIndex).toBeLessThan(question.options.length);
        expect(question.explanation.length).toBeGreaterThan(0);
      }
    }
  });

  it("sıralı ders listesi tüm dersleri bir kez içerir", () => {
    expect(orderedLessons.length).toBe(lessons.length);
    expect(new Set(orderedLessons.map((lesson) => lesson.id)).size).toBe(
      lessons.length,
    );
  });

  it("ileri ve geri gezinme uçlarda durur", () => {
    const first = orderedLessons[0];
    const last = orderedLessons[orderedLessons.length - 1];
    expect(previousLesson(first.id)).toBeUndefined();
    expect(nextLesson(last.id)).toBeUndefined();
    expect(nextLesson(first.id)?.id).toBe(orderedLessons[1].id);
    expect(previousLesson(orderedLessons[1].id)?.id).toBe(first.id);
  });

  it("sözlük ve düşünür bağlantıları var olan derslere işaret eder", () => {
    for (const entry of glossary) {
      if (entry.lessonId) expect(lessonIds.has(entry.lessonId)).toBe(true);
    }
    for (const thinker of thinkers) {
      if (thinker.lessonId) expect(lessonIds.has(thinker.lessonId)).toBe(true);
    }
  });

  it("zaman çizelgesi kronolojiktir ve düşünür bağlantıları geçerlidir", () => {
    const thinkerIds = new Set(thinkers.map((thinker) => thinker.id));
    for (let i = 1; i < timeline.length; i += 1) {
      expect(timeline[i].year).toBeGreaterThanOrEqual(timeline[i - 1].year);
    }
    for (const event of timeline) {
      if (event.thinkerId) expect(thinkerIds.has(event.thinkerId)).toBe(true);
    }
  });

  it("sözlük ve zaman çizelgesi kimlikleri benzersizdir", () => {
    expect(new Set(glossary.map((entry) => entry.id)).size).toBe(
      glossary.length,
    );
    expect(new Set(timeline.map((event) => event.id)).size).toBe(
      timeline.length,
    );
    expect(new Set(thinkers.map((thinker) => thinker.id)).size).toBe(
      thinkers.length,
    );
  });

  it("tekrar kartları sözlük ve düşünürlerden üretilir", () => {
    expect(studyCards.length).toBe(glossary.length + thinkers.length);
    expect(new Set(studyCardIds).size).toBe(studyCards.length);
    for (const card of studyCards) {
      expect(card.front.length).toBeGreaterThan(0);
      expect(card.back.length).toBeGreaterThan(0);
    }
  });

  it("getLesson bilinen kimlikleri bulur", () => {
    expect(getLesson("kitlik-ve-firsat-maliyeti")?.moduleId).toBe("mikro");
    expect(getLesson("bilinmeyen-ders")).toBeUndefined();
  });
});
