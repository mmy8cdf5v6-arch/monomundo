"use client";

import { useEffect, useState } from "react";
import { Check, RotateCcw, X } from "lucide-react";
import type { QuizQuestion } from "@/types/iktisat";
import { useProgress } from "./progress-provider";

type Answers = Record<string, number>;

export function LessonQuiz({
  lessonId,
  questions,
}: {
  lessonId: string;
  questions: QuizQuestion[];
}) {
  const { onLessonRead, onQuizFinished } = useProgress();
  const [answers, setAnswers] = useState<Answers>({});

  // Ders açıldığında okundu olarak işaretlenir ve önceki dersin yanıtları temizlenir.
  useEffect(() => {
    onLessonRead(lessonId);
    setAnswers({});
  }, [lessonId, onLessonRead]);

  const answeredCount = Object.keys(answers).length;
  const score = questions.filter((q) => answers[q.id] === q.answerIndex).length;
  const finished = answeredCount === questions.length;

  useEffect(() => {
    if (finished) onQuizFinished(lessonId, score, questions.length);
  }, [finished, score, lessonId, questions.length, onQuizFinished]);

  function choose(question: QuizQuestion, index: number) {
    if (answers[question.id] !== undefined) return;
    setAnswers((current) => ({ ...current, [question.id]: index }));
  }

  return (
    <section className="mt-10">
      <div className="flex items-baseline justify-between">
        <h2 className="text-[20px] font-semibold tracking-[-0.01em]">
          Kendini sına
        </h2>
        <span className="text-[14px]" style={{ color: "var(--ik-muted)" }}>
          {answeredCount}/{questions.length}
        </span>
      </div>

      <ol className="mt-4 space-y-4">
        {questions.map((question, questionIndex) => {
          const chosen = answers[question.id];
          const answered = chosen !== undefined;
          return (
            <li key={question.id} className="ik-card p-4">
              <p className="text-[16px] leading-6 font-medium">
                {questionIndex + 1}. {question.prompt}
              </p>
              <ul className="mt-3 space-y-2">
                {question.options.map((option, index) => {
                  const isCorrect = index === question.answerIndex;
                  const isChosen = chosen === index;
                  const reveal = answered && (isCorrect || isChosen);
                  const color = isCorrect ? "var(--ik-ok)" : "var(--ik-no)";
                  return (
                    <li key={index}>
                      <button
                        type="button"
                        onClick={() => choose(question, index)}
                        disabled={answered}
                        aria-pressed={isChosen}
                        className="ik-press flex w-full items-start gap-2.5 rounded-2xl px-3.5 py-3 text-left text-[15px] leading-6 disabled:cursor-default"
                        style={{
                          background: reveal
                            ? "var(--ik-surface-2)"
                            : "transparent",
                          border: `1px solid ${reveal ? color : "var(--ik-border)"}`,
                          color: reveal ? color : "var(--ik-text)",
                        }}
                      >
                        {reveal ? (
                          isCorrect ? (
                            <Check
                              size={17}
                              className="mt-0.5 shrink-0"
                              aria-hidden="true"
                            />
                          ) : (
                            <X
                              size={17}
                              className="mt-0.5 shrink-0"
                              aria-hidden="true"
                            />
                          )
                        ) : (
                          <span
                            aria-hidden="true"
                            className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full"
                            style={{ background: "var(--ik-border)" }}
                          />
                        )}
                        <span>{option}</span>
                      </button>
                    </li>
                  );
                })}
              </ul>
              {answered ? (
                <p
                  className="mt-3 rounded-2xl px-3.5 py-3 text-[14.5px] leading-6"
                  style={{ background: "var(--ik-accent-soft)" }}
                >
                  {question.explanation}
                </p>
              ) : null}
            </li>
          );
        })}
      </ol>

      {finished ? (
        <div className="ik-card mt-4 flex items-center justify-between gap-4 p-4">
          <p className="text-[15.5px] leading-6">
            <span className="font-semibold">
              {score}/{questions.length} doğru.
            </span>{" "}
            <span style={{ color: "var(--ik-muted)" }}>
              {score / questions.length >= 2 / 3
                ? "Ders tamamlandı sayıldı."
                : "Tamamlanması için en az üçte iki doğru gerekiyor."}
            </span>
          </p>
          <button
            type="button"
            onClick={() => setAnswers({})}
            className="ik-press flex shrink-0 items-center gap-1.5 rounded-full px-3.5 py-2 text-[14px] font-semibold"
            style={{ background: "var(--ik-surface-2)" }}
          >
            <RotateCcw size={15} aria-hidden="true" />
            Tekrar
          </button>
        </div>
      ) : null}
    </section>
  );
}
