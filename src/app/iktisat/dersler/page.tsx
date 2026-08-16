import { LessonList } from "@/components/iktisat/lesson-list";
import { PageHeader } from "@/components/iktisat/ui";
import { lessonCount } from "@/data/iktisat/lessons";

export const metadata = {
  title: "Dersler — İktisat",
};

export default function DerslerPage() {
  return (
    <main className="pb-8">
      <PageHeader
        eyebrow="Müfredat"
        title="Dersler"
        description={`${lessonCount} ders, üç modül. Sırayla ilerleyebilir ya da istediğin dersten başlayabilirsin.`}
      />
      <LessonList />
    </main>
  );
}
