"use client";

import { useSearchParams } from "next/navigation";
import { useSiteContent } from "./ContentProvider";
import ServicePage from "./ServicePage";

export default function DomesticStudyFromQuery() {
  const searchParams = useSearchParams();
  const { india } = useSiteContent();
  const area = india.focusAreas.find((item) => item.title === searchParams.get("area"));
  const requestedCourse = searchParams.get("course") ?? "";
  const course = area?.courses.includes(requestedCourse) ? requestedCourse : "";
  return <ServicePage key={`${area?.title ?? ""}-${course}`} kind="india" initialArea={area?.title} initialCourse={course} />;
}
