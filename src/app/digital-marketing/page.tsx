import type { Metadata } from "next";
import { Suspense } from "react";
import MarketingFromQuery from "@/features/legacy/services/MarketingFromQuery";
import ServicePage from "@/features/legacy/services/ServicePage";

export const metadata: Metadata = {
  title: "Digital Marketing Services | EduVision",
  description: "Explore SEO, social media, paid campaigns, branding, websites and analytics support for your business. Agree a focused scope with EduVision.",
  alternates: { canonical: "/digital-marketing" },
};
export default function Page() { return <Suspense fallback={<ServicePage kind="marketing" />}><MarketingFromQuery /></Suspense>; }
