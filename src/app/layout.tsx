import type { Metadata } from "next";
import "./globals.css";
import ContentProvider from "@/components/ContentProvider";

export const metadata: Metadata = {
  title: "EduVision | Big dreams. Wider horizons.",
  description:
    "Personal guidance for studying abroad, building an international career, learning in India, and growing your brand.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" data-scroll-behavior="smooth">
      <body><ContentProvider>{children}</ContentProvider></body>
    </html>
  );
}
