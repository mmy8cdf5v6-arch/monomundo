"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { eraLabels, timeline } from "@/data/iktisat/timeline";
import { getThinker, thinkers } from "@/data/iktisat/thinkers";
import type { TimelineEvent } from "@/types/iktisat";
import { Pill } from "./ui";

type Tab = "cizelge" | "dusunurler";
type EraFilter = TimelineEvent["era"] | "hepsi";

const eraOrder: EraFilter[] = ["hepsi", "erken", "klasik", "modern", "cagdas"];

export function HistoryView() {
  const [tab, setTab] = useState<Tab>("cizelge");
  const [era, setEra] = useState<EraFilter>("hepsi");
  const [openThinker, setOpenThinker] = useState<string | null>(null);

  const events = timeline.filter(
    (event) => era === "hepsi" || event.era === era,
  );

  return (
    <div>
      <div
        className="flex rounded-2xl p-1"
        role="tablist"
        aria-label="Tarih görünümü"
        style={{ background: "var(--ik-surface-2)" }}
      >
        {(
          [
            ["cizelge", "Zaman çizelgesi"],
            ["dusunurler", "Düşünürler"],
          ] as const
        ).map(([value, label]) => (
          <button
            key={value}
            type="button"
            role="tab"
            aria-selected={tab === value}
            onClick={() => setTab(value)}
            className="ik-press flex-1 rounded-xl py-2 text-[14.5px] font-semibold"
            style={{
              background: tab === value ? "var(--ik-surface)" : "transparent",
              color: tab === value ? "var(--ik-text)" : "var(--ik-muted)",
            }}
          >
            {label}
          </button>
        ))}
      </div>

      {tab === "cizelge" ? (
        <>
          <div className="mt-4 flex flex-wrap gap-2">
            {eraOrder.map((value) => (
              <button
                key={value}
                type="button"
                onClick={() => setEra(value)}
                aria-pressed={era === value}
                className="ik-press rounded-full px-3 py-1.5 text-[13px] font-medium"
                style={{
                  background:
                    era === value ? "var(--ik-accent)" : "var(--ik-surface-2)",
                  color: era === value ? "#fff" : "var(--ik-muted)",
                }}
              >
                {value === "hepsi" ? "Tümü" : eraLabels[value]}
              </button>
            ))}
          </div>

          <ol
            className="mt-5 space-y-4 border-l pl-5"
            style={{ borderColor: "var(--ik-border)" }}
          >
            {events.map((event) => {
              const thinker = event.thinkerId
                ? getThinker(event.thinkerId)
                : undefined;
              return (
                <li key={event.id} className="relative">
                  <span
                    aria-hidden="true"
                    className="absolute top-2 -left-[26px] h-2.5 w-2.5 rounded-full"
                    style={{ background: "var(--ik-tarih)" }}
                  />
                  <p
                    className="text-[13px] font-semibold"
                    style={{ color: "var(--ik-tarih)" }}
                  >
                    {event.yearLabel}
                  </p>
                  <h3 className="mt-0.5 text-[17px] font-semibold">
                    {event.title}
                  </h3>
                  <p
                    className="mt-1 text-[15px] leading-6"
                    style={{ color: "var(--ik-muted)" }}
                  >
                    {event.body}
                  </p>
                  {thinker ? (
                    <div className="mt-2">
                      <Pill>{thinker.name}</Pill>
                    </div>
                  ) : null}
                </li>
              );
            })}
          </ol>
        </>
      ) : (
        <ul className="mt-4 space-y-3">
          {thinkers.map((thinker) => {
            const open = openThinker === thinker.id;
            return (
              <li key={thinker.id} className="ik-card overflow-hidden">
                <button
                  type="button"
                  onClick={() => setOpenThinker(open ? null : thinker.id)}
                  aria-expanded={open}
                  className="ik-press w-full px-4 py-3.5 text-left"
                >
                  <span className="flex items-baseline gap-2">
                    <span className="text-[16.5px] font-semibold">
                      {thinker.name}
                    </span>
                    <span
                      className="text-[13px]"
                      style={{ color: "var(--ik-muted)" }}
                    >
                      {thinker.lifespan}
                    </span>
                  </span>
                  <span
                    className="mt-1 block text-[14.5px] leading-6"
                    style={{ color: "var(--ik-muted)" }}
                  >
                    {thinker.oneLiner}
                  </span>
                </button>

                {open ? (
                  <div className="px-4 pb-4">
                    <Pill>{thinker.school}</Pill>
                    <ul className="mt-3 space-y-1.5">
                      {thinker.contributions.map((item) => (
                        <li
                          key={item}
                          className="flex gap-2.5 text-[15px] leading-6"
                        >
                          <span
                            aria-hidden="true"
                            className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full"
                            style={{ background: "var(--ik-tarih)" }}
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                    {thinker.quote ? (
                      <blockquote
                        className="mt-3 border-l-4 pl-3 text-[15px] leading-6 italic"
                        style={{ borderColor: "var(--ik-tarih)" }}
                      >
                        “{thinker.quote.text}”
                        <footer
                          className="mt-1 text-[13px] not-italic"
                          style={{ color: "var(--ik-muted)" }}
                        >
                          {thinker.quote.source}
                        </footer>
                      </blockquote>
                    ) : null}
                    {thinker.lessonId ? (
                      <Link
                        href={`/iktisat/dersler/${thinker.lessonId}`}
                        className="mt-3 inline-flex items-center gap-1 text-[14px] font-semibold"
                        style={{ color: "var(--ik-accent)" }}
                      >
                        İlgili ders <ArrowRight size={15} aria-hidden="true" />
                      </Link>
                    ) : null}
                  </div>
                ) : null}
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}
