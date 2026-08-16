import { HistoryView } from "@/components/iktisat/history-view";
import { PageHeader } from "@/components/iktisat/ui";

export const metadata = {
  title: "İktisat tarihi — İktisat",
};

export default function TarihPage() {
  return (
    <main className="pb-8">
      <PageHeader
        eyebrow="İktisat tarihi"
        title="Fikirler ve kırılmalar"
        description="Aristoteles'ten bugüne düşünce tarihi ve onu değiştiren krizler; dönemlere göre filtreleyerek gez."
      />
      <HistoryView />
    </main>
  );
}
