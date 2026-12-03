"use client";
import { cx } from "@/lib/class-names";
import TeamSection from "./TeamSection";
import Testimonials from "@/components/sections/Testimonials";
import { useSiteContent } from "@/components/providers/ContentProvider";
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
      <div
        className={cx(
          "ui-container [width:min(1184px,_calc(100%_-_64px))] mx-auto max-[800px]:[width:calc(100%_-_40px)]",
          "u-features-website-website-emptyState [&.u-features-website-website-emptyState]:p-8",
          "[&.u-features-website-website-emptyState]:[margin-block:40px_56px]",
          "[&.u-features-website-website-emptyState]:[max-width:1184px]",
          "[&.u-features-website-website-emptyState]:[border:1px_solid_#dbe5e1]",
          "[&.u-features-website-website-emptyState]:[border-radius:18px]",
          "[&.u-features-website-website-emptyState]:[background:var(--paper)]",
          "[&.u-features-website-website-emptyState_p]:[max-width:72ch]",
          "[&.u-features-website-website-emptyState_p]:[line-height:1.85]",
          "[&.u-features-website-website-emptyState_p:last-child]:mb-0",
          "[&.u-features-website-website-emptyState_a]:inline-flex",
          "[&.u-features-website-website-emptyState_a]:[min-height:44px]",
          "[&.u-features-website-website-emptyState_a]:items-center",
          "[&.u-features-website-website-emptyState_a]:[color:#08676b]",
          "[&.u-features-website-website-emptyState_a]:underline",
          "[&.u-features-website-website-emptyState_a]:[text-underline-offset:4px]",
          "max-[600px]:[&.u-features-website-website-emptyState]:p-6",
          "max-[600px]:[&.u-features-website-website-emptyState]:[margin-block:28px_40px]",
          "max-[600px]:[&.u-features-website-website-emptyState]:[border-radius:14px]",
        )}
      >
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
