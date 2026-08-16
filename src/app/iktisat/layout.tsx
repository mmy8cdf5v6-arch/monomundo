import type { Metadata, Viewport } from "next";
import { ProgressProvider } from "@/components/iktisat/progress-provider";
import { ServiceWorkerRegister } from "@/components/iktisat/service-worker-register";
import { TabBar } from "@/components/iktisat/tab-bar";
import "./iktisat.css";

export const metadata: Metadata = {
  title: "İktisat — bilim ve tarih",
  description:
    "İktisadın temel kavramlarını ve düşünce tarihini adım adım öğreten, iPhone ve iPad'de çevrimdışı çalışan uygulama.",
  manifest: "/manifest.webmanifest",
  applicationName: "İktisat",
  appleWebApp: {
    capable: true,
    title: "İktisat",
    statusBarStyle: "default",
  },
  icons: {
    icon: "/icons/icon-192.png",
    apple: "/icons/apple-touch-icon.png",
  },
  formatDetection: { telephone: false },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#fbfaf6" },
    { media: "(prefers-color-scheme: dark)", color: "#14150f" },
  ],
};

export default function IktisatLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <ProgressProvider>
      <div className="iktisat-app" lang="tr">
        <ServiceWorkerRegister />
        <div className="mx-auto w-full max-w-3xl px-5">{children}</div>
        <TabBar />
      </div>
    </ProgressProvider>
  );
}
