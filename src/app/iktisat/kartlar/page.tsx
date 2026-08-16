import { Flashcards } from "@/components/iktisat/flashcards";
import { PageHeader } from "@/components/iktisat/ui";

export const metadata = {
  title: "Tekrar kartları — İktisat",
};

export default function KartlarPage() {
  return (
    <main className="pb-8">
      <PageHeader
        eyebrow="Aralıklı tekrar"
        title="Kartlar"
        description="Kavramlar ve düşünürler; doğru bilinen kart 1, 3, 7 ve 21 gün sonra yeniden karşına çıkar."
      />
      <Flashcards />
    </main>
  );
}
