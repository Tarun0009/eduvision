import type { Metadata } from "next";
import { Suspense } from "react";
import PathwayPageFromQuery from "@/components/PathwayPageFromQuery";

export const metadata: Metadata = {
  title: "Work Abroad Career Guidance | EduVision",
  description:
    "Explore international career destinations and get practical support with your work-abroad job search, CV, and interviews.",
};

export default function WorkAbroadPage() {
  return (
    <Suspense fallback={<div className="pathway-loading">Preparing your work abroad guide…</div>}>
      <PathwayPageFromQuery kind="work" />
    </Suspense>
  );
}
