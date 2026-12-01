import type { Metadata } from "next";
import { Suspense } from "react";
import MarketingFromQuery from "@/components/MarketingFromQuery";
import ServicePage from "@/components/ServicePage";

export const metadata: Metadata = { title: "Digital Marketing Services | EduVision", description: "Discuss marketing strategy, content, and campaign support for your business, with a clear scope and practical next steps." };
export default function Page() { return <Suspense fallback={<ServicePage kind="marketing" />}><MarketingFromQuery /></Suspense>; }
