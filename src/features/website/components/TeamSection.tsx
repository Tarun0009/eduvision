import { cx } from "@/lib/class-names";
import SiteImage from "@/components/media/SiteImage";
import SectionHeading from "@/components/ui/SectionHeading";
import { safeImage, type SiteContent } from "@/lib/site-content";
export default function TeamSection({
  title,
  members,
}: {
  title: string;
  members: SiteContent["about"]["team"];
}) {
  const published = members.filter(
    (member) =>
      member.visible &&
      member.name.trim() &&
      member.role.trim() &&
      member.bio.trim(),
  );
  if (!published.length) return null;
  return (
    <section
      className={cx(
        "ui-container [width:min(1184px,_calc(100%_-_64px))] mx-auto max-[800px]:[width:calc(100%_-_40px)]",
        "u-features-website-team-section [&.u-features-website-team-section]:py-20",
        "[&.u-features-website-team-section]:[scroll-margin-top:110px]",
        "max-[800px]:[&.u-features-website-team-section]:py-16",
      )}
      aria-labelledby="team-title"
    >
      <SectionHeading id="team-title" title={title} />
      <div
        className={cx(
          "u-features-website-team-grid [&.u-features-website-team-grid]:grid",
          "[&.u-features-website-team-grid]:[grid-template-columns:repeat(3,_minmax(0,_1fr))]",
          "[&.u-features-website-team-grid]:gap-8 [&.u-features-website-team-grid_article]:min-w-0",
          "[&.u-features-website-team-grid_img]:w-full [&.u-features-website-team-grid_img]:[height:300px]",
          "[&.u-features-website-team-grid_img]:object-cover [&.u-features-website-team-grid_img]:[border-radius:8px]",
          "[&.u-features-website-team-grid_article_>_div]:pt-6",
          "max-[800px]:[&.u-features-website-team-grid]:[grid-template-columns:repeat(2,_minmax(0,_1fr))]",
          "max-[600px]:[&.u-features-website-team-grid]:[grid-template-columns:1fr]",
        )}
      >
        {published.map((member) => (
          <article key={member.name}>
            {safeImage(member.imageUrl) && (
              <SiteImage
                src={safeImage(member.imageUrl)}
                alt={member.imageAlt}
                width={400}
                height={400}
                sizes="(max-width: 600px) 90vw, 360px"
              />
            )}
            <div>
              <h3>{member.name}</h3>
              <p
                className={cx(
                  "u-features-website-team-role [&.u-features-website-team-role]:[color:#08676b]",
                  "[&.u-features-website-team-role]:font-semibold",
                )}
              >
                {member.role}
              </p>
              <p>{member.bio}</p>
              {member.credentials && (
                <p
                  className={cx(
                    "u-features-website-team-credentials [&.u-features-website-team-credentials]:[border-top:1px_solid_#d6e3e6]",
                    "[&.u-features-website-team-credentials]:pt-4 [&.u-features-website-team-credentials]:[font-size:.875rem]",
                  )}
                >
                  {member.credentials}
                </p>
              )}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
