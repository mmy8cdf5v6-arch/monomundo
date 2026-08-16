import type { LessonSection } from "@/types/iktisat";

export function LessonSections({ sections }: { sections: LessonSection[] }) {
  return (
    <div className="ik-prose space-y-6 text-[16.5px]">
      {sections.map((section, index) => (
        <section key={index}>{renderSection(section)}</section>
      ))}
    </div>
  );
}

function SectionTitle({ children }: { children: React.ReactNode }) {
  return (
    <h2 className="mb-2 text-[19px] font-semibold tracking-[-0.01em]">
      {children}
    </h2>
  );
}

function renderSection(section: LessonSection) {
  switch (section.kind) {
    case "text":
      return (
        <>
          {section.title ? <SectionTitle>{section.title}</SectionTitle> : null}
          <p>{section.body}</p>
        </>
      );

    case "list":
      return (
        <>
          <SectionTitle>{section.title}</SectionTitle>
          <ul className="space-y-2">
            {section.items.map((item, index) => (
              <li key={index} className="flex gap-2.5 leading-6">
                <span
                  aria-hidden="true"
                  className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full"
                  style={{ background: "var(--ik-accent)" }}
                />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </>
      );

    case "formula":
      return (
        <div
          className="rounded-2xl p-4"
          style={{ background: "var(--ik-surface-2)" }}
        >
          <p
            className="text-[12px] font-semibold uppercase"
            style={{ color: "var(--ik-muted)" }}
          >
            {section.title}
          </p>
          <p className="my-2 font-mono text-[20px] font-semibold">
            {section.expression}
          </p>
          <p
            className="text-[14px] leading-6"
            style={{ color: "var(--ik-muted)" }}
          >
            {section.note}
          </p>
        </div>
      );

    case "example":
      return (
        <div
          className="rounded-2xl border p-4"
          style={{
            borderColor: "var(--ik-border)",
            background: "var(--ik-surface)",
          }}
        >
          <p
            className="text-[12px] font-semibold uppercase"
            style={{ color: "var(--ik-accent)" }}
          >
            {section.title}
          </p>
          <p className="mt-1.5 leading-7">{section.body}</p>
        </div>
      );

    case "quote":
      return (
        <blockquote
          className="border-l-4 pl-4"
          style={{ borderColor: "var(--ik-accent)" }}
        >
          <p className="text-[17px] leading-7 italic">“{section.text}”</p>
          <footer
            className="mt-1.5 text-[13.5px]"
            style={{ color: "var(--ik-muted)" }}
          >
            {section.source}
          </footer>
        </blockquote>
      );
  }
}
