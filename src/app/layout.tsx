import type { Metadata } from "next";
import "./globals.css";
import "./agency.css";
import ContentProvider from "@/components/providers/ContentProvider";
import SitePreloader from "@/components/layout/SitePreloader";
import { SITE_URL } from "@/lib/site-config";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: "EduVision | Big dreams. Wider horizons.",
  description:
    "Personal guidance for studying abroad, building an international career, learning in India, and growing your brand.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" data-scroll-behavior="smooth">
      <body><ContentProvider><SitePreloader />{children}</ContentProvider></body>
    </html>
  );
}
