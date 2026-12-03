"use client";

import { cx } from "@/lib/class-names";
import TeamSection from "@/features/about/components/TeamSection";
import Testimonials from "@/components/sections/Testimonials";
import { useSiteContent } from "@/components/providers/ContentProvider";
import styles from "../website.styles";

export default function PublishedProfiles({
  kind,
}: {
  kind: "team" | "stories";
}) {
  const { about, testimonials } = useSiteContent();
  const hasRecords =
    kind === "team"
      ? about.team.some(
          (item) =>
            item.visible &&
            item.name.trim() &&
            item.role.trim() &&
            item.bio.trim(),
        )
      : testimonials.items.some(
          (item) =>
            item.visible &&
            item.consentConfirmed &&
            item.name.trim() &&
            item.quote.trim() &&
            item.detail.trim(),
        );
  if (!hasRecords)
    return (
      <div className={cx(`container ${styles.emptyState}`)}>
        <p>
          {kind === "team"
            ? "Team profiles are not currently published."
            : "There are no published success stories yet."}
        </p>
      </div>
    );
  return kind === "team" ? (
    <TeamSection title="Our Team" members={about.team} />
  ) : (
    <Testimonials />
  );
}
