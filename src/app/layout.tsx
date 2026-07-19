import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Monomundo — Travel Decision Engine",
  description: "A prototype decision engine for clearer travel choices.",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
