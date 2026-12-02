"use client";

import { useSearchParams } from "next/navigation";
import { useSiteContent } from "@/components/providers/ContentProvider";
import ServicePage from "@/features/services/ServicePage";

export default function MarketingFromQuery() {
  const searchParams = useSearchParams();
  const { marketing } = useSiteContent();
  const service = marketing.support.find((item) => item.title === searchParams.get("service"));
  return <ServicePage kind="marketing" initialService={service?.title} />;
}
