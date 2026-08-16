"use client";

import Link from "next/link";
import { ArrowRight, BookOpen, Layers, Quote } from "lucide-react";
import { glossary } from "@/data/iktisat/glossary";
import {
  getLesson,
  lessonsOfModule,
  modules,
  orderedLessons,
} from "@/data/iktisat/lessons";
import { studyCardIds } from "@/lib/iktisat/cards";
import {
  completedCount,
  completionRatio,
  resumeLessonId,
} from "@/lib/iktisat/progress";
import { deckStats, SESSION_LIMIT } from "@/lib/iktisat/srs";
import { useProgress } from "./progress-provider";
import { moduleColorVar, Pill, ProgressRing } from "./ui";

const allLessonIds = orderedLessons.map((lesson) => lesson.id);

function dayIndex(): number {
  const now = new Date();
  const start = new Date(now.getFullYear(), 0, 0);
  return Math.floor((now.getTime() - start.getTime()) / 86_400_000);
}

export function HomeDashboard() {
  const { ready, progress } = useProgress();

  if (!ready) {
    return (
      <div
        className="ik-card h-40 animate-pulse"
        aria-hidden="true"
        style={{ background: "var(--ik-surface-2)" }}
      />
    );
  }

  const done = completedCount(progress, allLessonIds);
  const ratio = completionRatio(progress, allLessonIds);
  const resumeId = resumeLessonId(progress, allLessonIds);
  const resume = resumeId ? getLesson(resumeId) : undefined;
  const cards = deckStats(studyCardIds, progress.cards);
  const sessionSize = Math.min(cards.due, SESSION_LIMIT);
  const term = glossary[dayIndex() % glossary.length];

  return (
    <div className="space-y-4">
      <section className="ik-card p-5">
        <div className="flex items-center gap-4">
          <ProgressRing ratio={ratio} />
          <div>
            <p className="text-[17px] font-semibold">
              {done} / {allLessonIds.length} ders tamamlandı
            </p>
            <p
              className="mt-1 text-[14px]"
              style={{ color: "var(--ik-muted)" }}
            >
              Bir ders, sınavının en az üçte ikisini doğru yanıtlayınca
              tamamlanır.
            </p>
          </div>
        </div>

        {resume ? (
          <Link
            href={`/iktisat/dersler/${resume.id}`}
            className="ik-press mt-4 flex items-center justify-between rounded-2xl px-4 py-3"
            style={{
              background: "var(--ik-accent-soft)",
              color: "var(--ik-text)",
            }}
          >
            <span>
              <span
                className="block text-[12px] font-semibold uppercase"
                style={{ color: "var(--ik-accent)" }}
              >
                {done === 0 ? "Buradan başla" : "Kaldığın yerden devam et"}
              </span>
              <span className="mt-0.5 block text-[16px] font-medium">
                {resume.title}
              </span>
            </span>
            <ArrowRight size={20} aria-hidden="true" />
          </Link>
        ) : null}
      </section>

      <section className="ik-card flex items-center justify-between gap-4 p-5">
        <div>
          <p className="flex items-center gap-2 text-[17px] font-semibold">
            <Layers
              size={18}
              aria-hidden="true"
              style={{ color: "var(--ik-accent)" }}
            />
            Bugünün tekrarı
          </p>
          <p className="mt-1 text-[14px]" style={{ color: "var(--ik-muted)" }}>
            {cards.due > 0
              ? `Bugünkü oturumda ${sessionSize} kart var. ${cards.learned}/${cards.total} kart öğrenildi.`
              : "Bugünlük tekrar yok. Yarın yeni kartlar açılacak."}
          </p>
        </div>
        <Link
          href="/iktisat/kartlar"
          className="ik-press shrink-0 rounded-full px-4 py-2 text-[14px] font-semibold text-white"
          style={{ background: "var(--ik-accent)" }}
        >
          {cards.due > 0 ? "Başla" : "Deste"}
        </Link>
      </section>

      <section>
        <h2
          className="px-1 pt-2 pb-3 text-[13px] font-semibold tracking-wide uppercase"
          style={{ color: "var(--ik-muted)" }}
        >
          Modüller
        </h2>
        <ul className="space-y-3">
          {modules.map((module) => {
            const ids = lessonsOfModule(module.id).map((lesson) => lesson.id);
            const moduleRatio = completionRatio(progress, ids);
            return (
              <li key={module.id}>
                <Link
                  href={`/iktisat/dersler#${module.id}`}
                  className="ik-card ik-press flex items-center gap-4 p-4"
                >
                  <ProgressRing
                    ratio={moduleRatio}
                    size={54}
                    color={moduleColorVar[module.id]}
                  />
                  <div className="min-w-0">
                    <p className="text-[16px] font-semibold">{module.title}</p>
                    <p
                      className="mt-0.5 text-[13.5px] leading-5"
                      style={{ color: "var(--ik-muted)" }}
                    >
                      {module.description}
                    </p>
                    <div className="mt-2">
                      <Pill>
                        <BookOpen
                          size={13}
                          className="mr-1"
                          aria-hidden="true"
                        />
                        {ids.length} ders
                      </Pill>
                    </div>
                  </div>
                </Link>
              </li>
            );
          })}
        </ul>
      </section>

      <section className="ik-card p-5">
        <p
          className="flex items-center gap-2 text-[12px] font-semibold uppercase"
          style={{ color: "var(--ik-accent)" }}
        >
          <Quote size={14} aria-hidden="true" />
          Günün kavramı
        </p>
        <p className="mt-2 text-[17px] font-semibold">{term.term}</p>
        <p
          className="mt-1 text-[15px] leading-6"
          style={{ color: "var(--ik-muted)" }}
        >
          {term.definition}
        </p>
        {term.lessonId ? (
          <Link
            href={`/iktisat/dersler/${term.lessonId}`}
            className="mt-3 inline-flex items-center gap-1 text-[14px] font-semibold"
            style={{ color: "var(--ik-accent)" }}
          >
            İlgili ders <ArrowRight size={15} aria-hidden="true" />
          </Link>
        ) : null}
      </section>
    </div>
  );
}
