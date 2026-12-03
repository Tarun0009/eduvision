import { cx } from "@/lib/class-names";
import type { Metadata } from "next";
import { Suspense } from "react";
import PathwayPageFromQuery from "@/features/legacy/pathways/PathwayPageFromQuery";

export const metadata: Metadata = {
  alternates: { canonical: "/work-abroad" },
  title: "Work Abroad Career Guidance | EduVision",
  description:
    "Explore international career destinations and get practical support with your work-abroad job search, CV, and interviews.",
};

export default function WorkAbroadPage() {
  return (
    <Suspense
      fallback={
        <div className={cx("pathway-loading")}>
          Preparing your work abroad guide…
        </div>
      }
    >
      <PathwayPageFromQuery kind="work" />
    </Suspense>
  );
}
