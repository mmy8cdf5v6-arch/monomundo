"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, Search } from "lucide-react";
import { glossary } from "@/data/iktisat/glossary";
import { matchesQuery } from "@/lib/iktisat/search";

export function GlossarySearch() {
  const [query, setQuery] = useState("");
  const results = glossary.filter((entry) =>
    matchesQuery(query, entry.term, entry.definition),
  );

  return (
    <div>
      <div
        className="flex items-center gap-2 rounded-2xl px-3.5 py-2.5"
        style={{ background: "var(--ik-surface-2)" }}
      >
        <Search
          size={17}
          aria-hidden="true"
          style={{ color: "var(--ik-muted)" }}
        />
        <input
          type="search"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="Kavram ara"
          aria-label="Sözlükte ara"
          className="w-full bg-transparent text-[16px] outline-none"
        />
      </div>

      <p
        className="mt-3 px-1 text-[13.5px]"
        style={{ color: "var(--ik-muted)" }}
      >
        {results.length} kavram
      </p>

      <ul className="mt-2 space-y-3">
        {results.map((entry) => (
          <li key={entry.id} className="ik-card p-4">
            <h2 className="text-[16.5px] font-semibold">{entry.term}</h2>
            <p
              className="mt-1 text-[15px] leading-6"
              style={{ color: "var(--ik-muted)" }}
            >
              {entry.definition}
            </p>
            {entry.lessonId ? (
              <Link
                href={`/iktisat/dersler/${entry.lessonId}`}
                className="mt-2 inline-flex items-center gap-1 text-[14px] font-semibold"
                style={{ color: "var(--ik-accent)" }}
              >
                İlgili ders <ArrowRight size={15} aria-hidden="true" />
              </Link>
            ) : null}
          </li>
        ))}
      </ul>

      {results.length === 0 ? (
        <p
          className="ik-card p-5 text-center text-[15px]"
          style={{ color: "var(--ik-muted)" }}
        >
          Bu aramaya uyan kavram yok. Farklı bir sözcük dene.
        </p>
      ) : null}
    </div>
  );
}
