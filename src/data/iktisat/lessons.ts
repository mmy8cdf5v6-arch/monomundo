import type { Lesson, Module, ModuleId } from "@/types/iktisat";
import { mikroLessons } from "./lessons-mikro";
import { makroLessons } from "./lessons-makro";
import { tarihLessons } from "./lessons-tarih";

export const modules: Module[] = [
  {
    id: "mikro",
    order: 1,
    title: "Temel İktisat",
    description:
      "Kıtlıktan piyasa başarısızlıklarına: iktisadi düşünmenin araç çantası.",
    accent: "teal",
  },
  {
    id: "makro",
    order: 2,
    title: "Makroiktisat",
    description:
      "Büyüme, enflasyon, işsizlik, para ve maliye politikası; ekonominin bütünü.",
    accent: "amber",
  },
  {
    id: "tarih",
    order: 3,
    title: "İktisat Tarihi",
    description:
      "Aristoteles'ten yapay zekâ tartışmasına: fikirlerin ve krizlerin tarihi.",
    accent: "indigo",
  },
];

export const lessons: Lesson[] = [
  ...mikroLessons,
  ...makroLessons,
  ...tarihLessons,
];

export const lessonCount = lessons.length;

export function lessonsOfModule(moduleId: ModuleId): Lesson[] {
  return lessons
    .filter((lesson) => lesson.moduleId === moduleId)
    .sort((a, b) => a.order - b.order);
}

export function getLesson(id: string): Lesson | undefined {
  return lessons.find((lesson) => lesson.id === id);
}

export function getModule(id: ModuleId): Module | undefined {
  return modules.find((module) => module.id === id);
}

/** Ders sırası: modül sırası, sonra ders sırası. */
export const orderedLessons: Lesson[] = modules
  .slice()
  .sort((a, b) => a.order - b.order)
  .flatMap((module) => lessonsOfModule(module.id));

export function nextLesson(id: string): Lesson | undefined {
  const index = orderedLessons.findIndex((lesson) => lesson.id === id);
  if (index < 0) return undefined;
  return orderedLessons[index + 1];
}

export function previousLesson(id: string): Lesson | undefined {
  const index = orderedLessons.findIndex((lesson) => lesson.id === id);
  if (index <= 0) return undefined;
  return orderedLessons[index - 1];
}
