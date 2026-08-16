"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowRight, Check, RefreshCw, X } from "lucide-react";
import { getStudyCard, studyCardIds } from "@/lib/iktisat/cards";
import { loadProgress } from "@/lib/iktisat/progress";
import { deckStats, sessionCardIds } from "@/lib/iktisat/srs";
import { useProgress } from "./progress-provider";
import { Pill, ProgressRing } from "./ui";

export function Flashcards() {
  const { ready, progress, onCardReviewed } = useProgress();
  const [index, setIndex] = useState(0);
  const [revealed, setRevealed] = useState(false);
  const [reviewed, setReviewed] = useState(0);
  const [queue, setQueue] = useState<string[]>([]);

  // Deste oturum başında bir kez belirlenir; kart cevaplandıkça sıra kaymaz.
  useEffect(() => {
    if (!ready) return;
    setQueue(sessionCardIds(studyCardIds, loadProgress().cards));
  }, [ready]);

  if (!ready) {
    return (
      <div
        className="ik-card h-56 animate-pulse"
        aria-hidden="true"
        style={{ background: "var(--ik-surface-2)" }}
      />
    );
  }

  const stats = deckStats(studyCardIds, progress.cards);
  const cardId = queue[index];
  const card = cardId ? getStudyCard(cardId) : undefined;

  function answer(wasCorrect: boolean) {
    if (!cardId) return;
    onCardReviewed(cardId, wasCorrect);
    setReviewed((count) => count + 1);
    setRevealed(false);
    setIndex((current) => current + 1);
  }

  if (!card) {
    return (
      <div className="ik-card p-6 text-center">
        <div className="flex justify-center">
          <ProgressRing
            ratio={stats.total === 0 ? 0 : stats.learned / stats.total}
            size={88}
          />
        </div>
        <h2 className="mt-4 text-[19px] font-semibold">
          {reviewed > 0 ? "Tekrar tamamlandı" : "Bugünlük tekrar yok"}
        </h2>
        <p
          className="mt-1.5 text-[15px] leading-6"
          style={{ color: "var(--ik-muted)" }}
        >
          {reviewed > 0
            ? `Bu oturumda ${reviewed} kart çalıştın. Doğru bilinen kartlar 1, 3, 7 ve 21 gün sonra yeniden sorulacak.`
            : "Kartlar aralıklı tekrar takvimine göre açılır. Yarın yeniden bak."}
        </p>
        <div className="mt-4 flex flex-wrap justify-center gap-2">
          <Pill>{stats.total} kart</Pill>
          <Pill>{stats.learned} öğrenildi</Pill>
          <Pill>{stats.due} bekliyor</Pill>
        </div>
        <Link
          href="/iktisat/dersler"
          className="mt-5 inline-flex items-center gap-1.5 text-[15px] font-semibold"
          style={{ color: "var(--ik-accent)" }}
        >
          Derslere dön <ArrowRight size={16} aria-hidden="true" />
        </Link>
      </div>
    );
  }

  return (
    <div>
      <div className="flex items-center justify-between">
        <Pill>{card.kind === "terim" ? "Kavram" : "Düşünür"}</Pill>
        <span className="text-[14px]" style={{ color: "var(--ik-muted)" }}>
          {index + 1} / {queue.length}
        </span>
      </div>

      <div className="ik-card mt-3 flex min-h-56 flex-col justify-center p-6 text-center">
        <p className="text-[24px] leading-8 font-semibold tracking-[-0.01em]">
          {card.front}
        </p>
        {revealed ? (
          <p
            className="mt-4 text-[16px] leading-7"
            style={{ color: "var(--ik-muted)" }}
          >
            {card.back}
          </p>
        ) : null}
      </div>

      {revealed ? (
        <div className="mt-4 grid grid-cols-2 gap-3">
          <button
            type="button"
            onClick={() => answer(false)}
            className="ik-press flex items-center justify-center gap-2 rounded-2xl py-3.5 text-[15px] font-semibold"
            style={{ background: "var(--ik-surface-2)", color: "var(--ik-no)" }}
          >
            <X size={17} aria-hidden="true" />
            Bilemedim
          </button>
          <button
            type="button"
            onClick={() => answer(true)}
            className="ik-press flex items-center justify-center gap-2 rounded-2xl py-3.5 text-[15px] font-semibold text-white"
            style={{ background: "var(--ik-accent)" }}
          >
            <Check size={17} aria-hidden="true" />
            Bildim
          </button>
        </div>
      ) : (
        <button
          type="button"
          onClick={() => setRevealed(true)}
          className="ik-press mt-4 flex w-full items-center justify-center gap-2 rounded-2xl py-3.5 text-[15px] font-semibold text-white"
          style={{ background: "var(--ik-accent)" }}
        >
          <RefreshCw size={17} aria-hidden="true" />
          Cevabı göster
        </button>
      )}

      {card.hint ? (
        <Link
          href={`/iktisat/dersler/${card.hint}`}
          className="mt-4 inline-flex items-center gap-1 text-[14px] font-semibold"
          style={{ color: "var(--ik-accent)" }}
        >
          İlgili ders <ArrowRight size={15} aria-hidden="true" />
        </Link>
      ) : null}
    </div>
  );
}
