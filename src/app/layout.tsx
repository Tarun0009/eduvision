import type { Metadata } from "next";
import { Suspense } from "react";
import "./globals.css";
import shared from "@/styles/shared";
import ContentProvider from "@/components/providers/ContentProvider";
import SitePreloader from "@/components/layout/SitePreloader";
import { SITE_URL } from "@/lib/site-config";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: "Eduvision Enterprises | Study Abroad & Digital Marketing",
  description:
    "Explore international and domestic admissions, MBBS guidance, work abroad opportunities and professional digital marketing solutions with Eduvision Enterprises Pvt. Ltd., New Delhi.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html className={shared.html} lang="en" data-scroll-behavior="smooth">
      <body className={shared.body}>
        <ContentProvider>
          <Suspense fallback={null}>
            <SitePreloader />
          </Suspense>
          {children}
        </ContentProvider>
      </body>
    </html>
  );
}
