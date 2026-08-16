import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, Clock } from "lucide-react";
import { LessonQuiz } from "@/components/iktisat/lesson-quiz";
import { LessonSections } from "@/components/iktisat/lesson-sections";
import { moduleColorVar, Pill } from "@/components/iktisat/ui";
import {
  getLesson,
  getModule,
  lessons,
  nextLesson,
  previousLesson,
} from "@/data/iktisat/lessons";

type PageProps = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return lessons.map((lesson) => ({ slug: lesson.id }));
}

export async function generateMetadata({ params }: PageProps) {
  const { slug } = await params;
  const lesson = getLesson(slug);
  if (!lesson) return { title: "Ders bulunamadı — İktisat" };
  return { title: `${lesson.title} — İktisat`, description: lesson.subtitle };
}

export default async function LessonPage({ params }: PageProps) {
  const { slug } = await params;
  const lesson = getLesson(slug);
  if (!lesson) notFound();

  const module = getModule(lesson.moduleId);
  const previous = previousLesson(lesson.id);
  const next = nextLesson(lesson.id);

  return (
    <main className="pb-8">
      <div className="ik-safe-top pb-4">
        <Link
          href="/iktisat/dersler"
          className="inline-flex items-center gap-1 text-[14px] font-medium"
          style={{ color: "var(--ik-muted)" }}
        >
          <ArrowLeft size={16} aria-hidden="true" />
          Dersler
        </Link>
      </div>

      <header className="pb-6">
        <p
          className="text-[13px] font-semibold tracking-wide uppercase"
          style={{ color: moduleColorVar[lesson.moduleId] }}
        >
          {module?.title}
        </p>
        <h1 className="mt-1 text-[28px] leading-[1.18] font-semibold tracking-[-0.02em]">
          {lesson.title}
        </h1>
        <p
          className="mt-2 text-[15.5px] leading-6"
          style={{ color: "var(--ik-muted)" }}
        >
          {lesson.subtitle}
        </p>
        <div className="mt-3 flex flex-wrap gap-2">
          <Pill>
            <Clock size={13} className="mr-1" aria-hidden="true" />
            {lesson.minutes} dk
          </Pill>
          {lesson.keyTerms.map((term) => (
            <Pill key={term}>{term}</Pill>
          ))}
        </div>
      </header>

      <LessonSections sections={lesson.sections} />

      <LessonQuiz lessonId={lesson.id} questions={lesson.quiz} />

      <nav
        className="mt-8 flex items-stretch gap-3"
        aria-label="Ders gezinmesi"
      >
        {previous ? (
          <Link
            href={`/iktisat/dersler/${previous.id}`}
            className="ik-card ik-press flex-1 p-4"
          >
            <span
              className="flex items-center gap-1 text-[12px] font-semibold uppercase"
              style={{ color: "var(--ik-muted)" }}
            >
              <ArrowLeft size={13} aria-hidden="true" />
              Önceki
            </span>
            <span className="mt-1 block text-[15px] font-medium">
              {previous.title}
            </span>
          </Link>
        ) : null}
        {next ? (
          <Link
            href={`/iktisat/dersler/${next.id}`}
            className="ik-card ik-press flex-1 p-4 text-right"
          >
            <span
              className="flex items-center justify-end gap-1 text-[12px] font-semibold uppercase"
              style={{ color: "var(--ik-accent)" }}
            >
              Sonraki
              <ArrowRight size={13} aria-hidden="true" />
            </span>
            <span className="mt-1 block text-[15px] font-medium">
              {next.title}
            </span>
          </Link>
        ) : null}
      </nav>
    </main>
  );
}
