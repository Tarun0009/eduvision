import { cx } from "@/lib/class-names";
import SiteImage from "@/components/media/SiteImage";
import { ButtonLink } from "@/components/ui/Button";
import { safeHref, safeImage, type ContentSection } from "@/lib/site-content";
export default function ContentSections({
  sections,
}: {
  sections: ContentSection[];
}) {
  return (
    <>
      {sections
        .filter((section) => section.visible)
        .map((section, index) => (
          <section
            className={cx(
              "ui-section py-20 max-[800px]:py-14 ui-container [width:min(1184px,_calc(100%_-_64px))] mx-auto",
              "max-[800px]:[width:calc(100%_-_40px)] ui-content-section flex items-center gap-15 [&_>_div]:[flex:1]",
              "[&_p]:[max-width:720px] max-[600px]:flex-col max-[600px]:gap-6 max-[600px]:items-stretch",
            )}
            key={index}
          >
            <div>
              <h2>{section.title}</h2>
              <p className={cx("ui-prose whitespace-pre-line")}>
                {section.description}
              </p>
              {section.buttonLabel && (
                <ButtonLink href={safeHref(section.href)}>
                  {section.buttonLabel}
                </ButtonLink>
              )}
            </div>
            {safeImage(section.imageUrl) && (
              <SiteImage
                src={safeImage(section.imageUrl)}
                alt={section.imageAlt}
                width={720}
                height={480}
                sizes="(max-width: 800px) 90vw, 550px"
                className={cx(
                  "ui-section-image [width:45%] [height:auto] [border-radius:12px] max-[600px]:w-full",
                )}
              />
            )}
          </section>
        ))}
    </>
  );
}
