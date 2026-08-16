import { HomeDashboard } from "@/components/iktisat/home-dashboard";
import { PageHeader } from "@/components/iktisat/ui";

export default function IktisatHomePage() {
  return (
    <main className="pb-8">
      <PageHeader
        eyebrow="İktisat"
        title="Bilimi ve tarihi bir arada"
        description="Kavramları örneklerle öğren, sınavla pekiştir, düşünce tarihini zaman çizelgesinde takip et."
      />
      <HomeDashboard />
    </main>
  );
}
