"use client";

import Link from "next/link";
import { Check, ChevronRight, Circle, Clock } from "lucide-react";
import { lessonsOfModule, modules } from "@/data/iktisat/lessons";
import { isLessonComplete } from "@/lib/iktisat/progress";
import { useProgress } from "./progress-provider";
import { moduleColorVar } from "./ui";

export function LessonList() {
  const { ready, progress } = useProgress();

  return (
    <div className="space-y-8">
      {modules.map((module) => {
        const moduleLessons = lessonsOfModule(module.id);
        return (
          <section key={module.id} id={module.id} className="scroll-mt-6">
            <h2 className="text-[20px] font-semibold tracking-[-0.01em]">
              {module.title}
            </h2>
            <p
              className="mt-1 text-[14px] leading-5"
              style={{ color: "var(--ik-muted)" }}
            >
              {module.description}
            </p>

            <ul
              className="ik-card mt-3 divide-y"
              style={{ borderColor: "var(--ik-border)" }}
            >
              {moduleLessons.map((lesson) => {
                const complete = ready && isLessonComplete(progress, lesson.id);
                return (
                  <li
                    key={lesson.id}
                    style={{ borderColor: "var(--ik-border)" }}
                  >
                    <Link
                      href={`/iktisat/dersler/${lesson.id}`}
                      className="ik-press flex items-center gap-3 px-4 py-3.5"
                    >
                      {complete ? (
                        <Check
                          size={19}
                          aria-hidden="true"
                          style={{ color: moduleColorVar[module.id] }}
                        />
                      ) : (
                        <Circle
                          size={19}
                          aria-hidden="true"
                          style={{ color: "var(--ik-border)" }}
                        />
                      )}
                      <span className="min-w-0 flex-1">
                        <span className="block text-[16px] font-medium">
                          {lesson.title}
                        </span>
                        <span
                          className="mt-0.5 flex items-center gap-1 text-[13px]"
                          style={{ color: "var(--ik-muted)" }}
                        >
                          <Clock size={12} aria-hidden="true" />
                          {lesson.minutes} dk
                          <span aria-hidden="true">·</span>
                          {lesson.quiz.length} soru
                          {complete ? (
                            <>
                              <span aria-hidden="true">·</span>
                              <span
                                style={{ color: moduleColorVar[module.id] }}
                              >
                                tamamlandı
                              </span>
                            </>
                          ) : null}
                        </span>
                      </span>
                      <ChevronRight
                        size={18}
                        aria-hidden="true"
                        style={{ color: "var(--ik-muted)" }}
                      />
                    </Link>
                  </li>
                );
              })}
            </ul>
          </section>
        );
      })}
    </div>
  );
}
