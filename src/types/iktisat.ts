export type LessonSection =
  | { kind: "text"; title?: string; body: string }
  | { kind: "list"; title: string; items: string[] }
  | { kind: "formula"; title: string; expression: string; note: string }
  | { kind: "example"; title: string; body: string }
  | { kind: "quote"; text: string; source: string };

export type QuizQuestion = {
  id: string;
  prompt: string;
  options: string[];
  answerIndex: number;
  explanation: string;
};

export type Lesson = {
  id: string;
  moduleId: ModuleId;
  order: number;
  title: string;
  subtitle: string;
  minutes: number;
  keyTerms: string[];
  sections: LessonSection[];
  quiz: QuizQuestion[];
};

export type ModuleId = "mikro" | "makro" | "tarih";

export type Module = {
  id: ModuleId;
  order: number;
  title: string;
  description: string;
  accent: string;
};

export type TimelineEvent = {
  id: string;
  year: number;
  yearLabel: string;
  title: string;
  body: string;
  era: "erken" | "klasik" | "modern" | "cagdas";
  thinkerId?: string;
};

export type Thinker = {
  id: string;
  name: string;
  lifespan: string;
  school: string;
  oneLiner: string;
  contributions: string[];
  quote?: { text: string; source: string };
  lessonId?: string;
};

export type GlossaryEntry = {
  id: string;
  term: string;
  definition: string;
  lessonId?: string;
};

export type CardKind = "terim" | "dusunur";

export type StudyCard = {
  id: string;
  kind: CardKind;
  front: string;
  back: string;
  hint?: string;
};
