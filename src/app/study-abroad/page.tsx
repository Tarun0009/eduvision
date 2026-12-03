import { cx } from "@/lib/class-names";
import type { Metadata } from "next";
import { Suspense } from "react";
import PathwayPageFromQuery from "@/features/legacy/pathways/PathwayPageFromQuery";

export const metadata: Metadata = {
  alternates: { canonical: "/study-abroad" },
  title: "Study Abroad Guidance | EduVision",
  description:
    "Explore study destinations, courses, and universities with personalised study-abroad guidance from EduVision.",
};

export default function StudyAbroadPage() {
  return (
    <Suspense
      fallback={
        <div className={cx("pathway-loading")}>
          Preparing your study abroad guide…
        </div>
      }
    >
      <PathwayPageFromQuery kind="study" />
    </Suspense>
  );
}
