"use client";

import { useSearchParams } from "next/navigation";
import { useSiteContent } from "@/components/providers/ContentProvider";
import ServicePage from "@/features/services/ServicePage";

export default function DomesticStudyFromQuery() {
  const searchParams = useSearchParams();
  const { india } = useSiteContent();
  const area = india.focusAreas.find((item) => item.title === searchParams.get("area"));
  const requestedCourse = searchParams.get("course") ?? "";
  const course = area?.courses.includes(requestedCourse) ? requestedCourse : "";
  return <ServicePage kind="india" initialArea={area?.title} initialCourse={course} />;
}
