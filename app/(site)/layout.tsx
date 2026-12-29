import type { Metadata } from "next";
import { Analytics } from "@vercel/analytics/next";
import { SiteHeader } from "./SiteHeader";
import { SiteFooter } from "./SiteFooter";
import { PreviewBanner } from "./PreviewBanner";
import { pageMeta, SITE_URL } from "@/lib/seo";
import "../globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  ...pageMeta(
    "Olha Sokolova — Junior UI/UX Designer",
    "Junior UI/UX designer creating apps and platforms with social impact. Helping people achieve their goals without unnecessary steps.",
  ),
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" data-scroll-behavior="smooth" className="motion-safe:scroll-smooth">
      <body>
        <div className="overflow-x-clip">
          <PreviewBanner />
          <SiteHeader />
          <main className="mx-auto flex w-full max-w-content flex-col gap-section px-8 pb-section pt-8 md:px-6">
            {children}
          </main>
          <SiteFooter />
        </div>
        <Analytics />
      </body>
    </html>
  );
}
