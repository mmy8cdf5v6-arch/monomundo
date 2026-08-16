import { GlossarySearch } from "@/components/iktisat/glossary-search";
import { SettingsPanel } from "@/components/iktisat/settings-panel";
import { PageHeader } from "@/components/iktisat/ui";

export const metadata = {
  title: "Sözlük — İktisat",
};

export default function SozlukPage() {
  return (
    <main className="pb-8">
      <PageHeader
        eyebrow="Başvuru"
        title="Sözlük"
        description="Derslerde geçen kavramların kısa tanımları. Türkçe karakter kullanmadan da arayabilirsin."
      />
      <GlossarySearch />
      <SettingsPanel />
    </main>
  );
}
