import type { Metadata } from "next";
import { Suspense } from "react";
import DomesticStudyFromQuery from "@/features/legacy/services/DomesticStudyFromQuery";
import ServicePage from "@/features/legacy/services/ServicePage";

export const metadata: Metadata = {
  alternates: { canonical: "/domestic-study" },
  title: "Domestic Study | Courses & College Admissions in India | EduVision",
  description: "Explore engineering, management, computer applications, commerce, arts, and science courses in India with personal college and admissions guidance.",
};

export default function Page() {
  return <Suspense fallback={<ServicePage kind="india" />}><DomesticStudyFromQuery /></Suspense>;
}
