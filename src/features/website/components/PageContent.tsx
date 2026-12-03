import { cx } from "@/lib/class-names";
import type { ContentSection } from "@/content/page-catalog";
type Props = {
  subtitle?: string;
  paragraphs: string[];
  sections: ContentSection[];
  note: string;
  service?: boolean;
};
export default function PageContent({
  subtitle,
  paragraphs,
  sections,
  note,
  service = false,
}: Props) {
  if (!subtitle && !paragraphs.length && !sections.length && !note) return null;
  const hasIntro = Boolean(subtitle || paragraphs.length);
  return (
    <div
      className={cx(
        "ui-container [width:min(1184px,_calc(100%_-_64px))] mx-auto max-[800px]:[width:calc(100%_-_40px)]",
        "u-features-website-website-content [&.u-features-website-website-content]:[padding-block:48px_56px]",
        "max-[600px]:[&.u-features-website-website-content]:[padding-block:36px_40px]",
        service
          ? cx(
              "u-features-website-service-content-content [&.u-features-website-service-content-content]:py-16",
              "[&.u-features-website-service-content-content_.u-features-website-service-content-services]:p-0",
              "[&.u-features-website-service-content-content_.u-features-website-service-content-services]:[border:0]",
              "[&.u-features-website-service-content-content_.u-features-website-service-content-services]:gap-12",
              "[&.u-features-website-service-content-content_.u-features-website-service-content-services_>_h2]:[max-width:24ch]",
              "[&.u-features-website-service-content-content_.u-features-website-service-content-services_>_h2]:[font-size:clamp(1.625rem,_2.6vw,_2.125rem)]",
              "[&.u-features-website-service-content-content_.u-features-website-service-content-services_>_h2]:[line-height:1.25]",
              "[&.u-features-website-service-content-content_.u-features-website-service-content-services_>_h2]:m-0",
              "[&.u-features-website-service-content-content_.u-features-website-service-content-list]:p-0",
              "[&.u-features-website-service-content-content_.u-features-website-service-content-list]:[gap:0_28px]",
              "[&.u-features-website-service-content-content_.u-features-website-service-content-list]:[border-top:1px_solid_#ceddd6]",
              "[&.u-features-website-service-content-content_.u-features-website-service-content-list]:[border-radius:0]",
              "[&.u-features-website-service-content-content_.u-features-website-service-content-list]:[background:transparent]",
              "[&.u-features-website-service-content-content_.u-features-website-service-content-list_li]:[min-height:78px]",
              "[&.u-features-website-service-content-content_.u-features-website-service-content-list_li]:[padding:20px_0_20px_18px]",
              "[&.u-features-website-service-content-content_.u-features-website-service-content-list_li]:[font-size:1.0625rem]",
              "[&.u-features-website-service-content-content_.u-features-website-service-content-list_li]:font-medium",
              "[&.u-features-website-service-content-content_.u-features-website-service-content-list_li]:[line-height:1.65]",
              "[&.u-features-website-service-content-content_.u-features-website-service-content-list_li::before]:[width:5px]",
              "[&.u-features-website-service-content-content_.u-features-website-service-content-list_li::before]:[height:5px]",
              "[&.u-features-website-service-content-content_.u-features-website-service-content-list_li::before]:[top:32px]",
              "[&.u-features-website-service-content-content_.u-features-website-service-content-list_li::before]:[background:#457b6e]",
              "[&.u-features-website-service-content-content_.u-features-website-service-content-list_li:last-child]:[border-bottom:1px_solid_#dfe7e4]",
              "[&.u-features-website-service-content-content_.u-features-website-service-content-list_li:nth-last-child(2):nth-child(odd)]:[border-bottom:1px_solid_#dfe7e4]",
              "[&.u-features-website-service-content-content:not(.u-features-website-service-content-withIntro)_.u-features-website-service-content-notice]:mt-8",
              "max-[1100px]:[&.u-features-website-service-content-content_.u-features-website-service-content-list]:gap-x-5",
              "max-[900px]:[&.u-features-website-service-content-content_.u-features-website-service-content-services]:gap-6",
              "max-[900px]:[&.u-features-website-service-content-content_.u-features-website-service-content-services_>_h2]:[max-width:35ch]",
              "max-[600px]:[&.u-features-website-service-content-content]:py-10",
              "max-[600px]:[&.u-features-website-service-content-content_.u-features-website-service-content-list_li]:[min-height:0]",
              "max-[600px]:[&.u-features-website-service-content-content_.u-features-website-service-content-list_li]:[padding-block:18px]",
              "max-[600px]:[&.u-features-website-service-content-content_.u-features-website-service-content-list_li]:[font-size:1rem]",
              "max-[600px]:[&.u-features-website-service-content-content_.u-features-website-service-content-list_li::before]:[top:29px]",
              hasIntro
                ? cx(
                    "u-features-website-service-content-withIntro [&.u-features-website-service-content-withIntro]:grid",
                    "[&.u-features-website-service-content-withIntro]:[grid-template-columns:minmax(0,_.82fr)_minmax(0,_1.45fr)]",
                    "[&.u-features-website-service-content-withIntro]:items-start",
                    "[&.u-features-website-service-content-withIntro]:[gap:36px_64px]",
                    "[&.u-features-website-service-content-withIntro_.u-features-website-service-content-services]:block",
                    "[&.u-features-website-service-content-withIntro_.u-features-website-service-content-services]:[grid-column:2]",
                    "[&.u-features-website-service-content-withIntro_.u-features-website-service-content-services_>_h2]:[margin-bottom:26px]",
                    "[@media(min-width:_1101px)_and_(min-height:_750px)]:[&.u-features-website-service-content-withIntro_.u-features-website-service-content-intro]:sticky",
                    "[@media(min-width:_1101px)_and_(min-height:_750px)]:[&.u-features-website-service-content-withIntro_.u-features-website-service-content-intro]:[top:126px]",
                    "max-[1100px]:[&.u-features-website-service-content-withIntro]:[grid-template-columns:minmax(0,_.8fr)_minmax(0,_1.4fr)]",
                    "max-[1100px]:[&.u-features-website-service-content-withIntro]:gap-8",
                    "max-[900px]:[&.u-features-website-service-content-withIntro]:[grid-template-columns:minmax(0,_1fr)]",
                    "max-[900px]:[&.u-features-website-service-content-withIntro]:gap-9",
                    "max-[900px]:[&.u-features-website-service-content-withIntro_.u-features-website-service-content-services]:[grid-column:1]",
                    "max-[600px]:[&.u-features-website-service-content-withIntro]:gap-8",
                  )
                : "",
            )
          : "",
      )}
    >
      {hasIntro && (
        <div
          className={cx(
            "u-features-website-website-introBlock [&.u-features-website-website-introBlock]:[max-width:920px]",
            "[&.u-features-website-website-introBlock]:mb-10 [&.u-features-website-website-introBlock:last-child]:mb-0",
            "[&.u-features-website-website-introBlock_>_h2]:[max-width:760px]",
            "[&.u-features-website-website-introBlock_>_h2]:[font-size:clamp(1.6rem,_2.6vw,_2.2rem)]",
            "[&.u-features-website-website-introBlock_>_h2]:mb-6",
            "max-[600px]:[&.u-features-website-website-introBlock]:[margin-bottom:30px]",
            service
              ? cx(
                  "u-features-website-service-content-intro [&.u-features-website-service-content-intro]:[align-self:start]",
                  "[&.u-features-website-service-content-intro]:m-0 [&.u-features-website-service-content-intro]:pl-6",
                  "[&.u-features-website-service-content-intro]:[border-left:2px_solid_#91b8ad]",
                  "[&.u-features-website-service-content-intro_>_p]:[font-size:1.125rem]",
                  "[&.u-features-website-service-content-intro_>_p]:[line-height:1.8]",
                  "max-[900px]:[&.u-features-website-service-content-intro]:[max-width:74ch]",
                  "max-[600px]:[&.u-features-website-service-content-intro]:[padding-left:18px]",
                  "max-[600px]:[&.u-features-website-service-content-intro_>_p]:[font-size:1.0625rem]",
                )
              : "",
          )}
        >
          {subtitle && <h2>{subtitle}</h2>}
          {paragraphs.map((paragraph) => (
            <p
              className={cx(
                "u-features-website-website-introParagraph [&.u-features-website-website-introParagraph]:[font-size:1.0625rem]",
                "[&.u-features-website-website-introParagraph]:[line-height:1.85]",
                "[&.u-features-website-website-introParagraph]:[margin-bottom:18px]",
                "[&.u-features-website-website-introParagraph]:[color:#46606f]",
                "[&.u-features-website-website-introParagraph:last-child]:mb-0",
                "max-[600px]:[&.u-features-website-website-introParagraph]:[font-size:1rem]",
              )}
              key={paragraph}
            >
              {paragraph}
            </p>
          ))}
        </div>
      )}
      {sections.map((section, index) => (
        <section
          id={index === 0 ? "services" : `section-${index + 1}`}
          className={cx(
            "u-features-website-website-contentSection [&.u-features-website-website-contentSection]:grid",
            "[&.u-features-website-website-contentSection]:[grid-template-columns:minmax(0,_.72fr)_minmax(0,_1.7fr)]",
            "[&.u-features-website-website-contentSection]:gap-12 [&.u-features-website-website-contentSection]:py-9",
            "[&.u-features-website-website-contentSection]:[border-top:1px_solid_#d7e3e1]",
            "[&.u-features-website-website-contentSection]:[scroll-margin-top:110px]",
            "[&.u-features-website-website-contentSection:last-child]:pb-0",
            "[&.u-features-website-website-contentSection_>_h2]:[max-width:18ch]",
            "[&.u-features-website-website-contentSection_>_h2]:[font-size:clamp(1.4rem,_2.2vw,_1.85rem)]",
            "[&.u-features-website-website-contentSection_>_h2]:[margin:2px_0_0]",
            "[&.u-features-website-website-contentSection_>_h2]:[line-height:1.3]",
            "[&.u-features-website-website-contentSection_>_h2]:text-pretty",
            "max-[1000px]:[&.u-features-website-website-contentSection]:gap-x-8",
            "max-[900px]:[&.u-features-website-website-contentSection]:[grid-template-columns:1fr]",
            "max-[900px]:[&.u-features-website-website-contentSection]:[gap:22px]",
            "max-[900px]:[&.u-features-website-website-contentSection_>_h2]:[max-width:36ch]",
            "max-[600px]:[&.u-features-website-website-contentSection]:py-7",
            "max-[600px]:[&.u-features-website-website-contentSection]:gap-5",
            !section.title
              ? cx(
                  "u-features-website-website-untitledSection",
                  "[&.u-features-website-website-untitledSection]:[grid-template-columns:minmax(0,_1fr)]",
                )
              : "",
            service ? "u-features-website-service-content-services" : "",
          )}
          key={section.title}
        >
          {section.title && <h2>{section.title}</h2>}
          <div
            className={cx(
              "u-features-website-website-sectionBody [&.u-features-website-website-sectionBody]:min-w-0",
              "[&.u-features-website-website-sectionBody_>_p]:[max-width:72ch]",
              "[&.u-features-website-website-sectionBody_>_p]:[line-height:1.85]",
              "[&.u-features-website-website-sectionBody_>_p:last-child]:mb-0",
            )}
          >
            {section.paragraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
            {section.items.length > 0 && (
              <ul
                className={cx(
                  "u-features-website-website-serviceList [&.u-features-website-website-serviceList]:grid",
                  "[&.u-features-website-website-serviceList]:[grid-template-columns:repeat(2,_minmax(0,_1fr))]",
                  "[&.u-features-website-website-serviceList]:[gap:0_28px] [&.u-features-website-website-serviceList]:m-0",
                  "[&.u-features-website-website-serviceList]:[padding:8px_24px]",
                  "[&.u-features-website-website-serviceList]:list-none",
                  "[&.u-features-website-website-serviceList]:[border-radius:18px]",
                  "[&.u-features-website-website-serviceList]:[background:var(--paper)]",
                  "[&.u-features-website-website-serviceList_li]:relative [&.u-features-website-website-serviceList_li]:flex",
                  "[&.u-features-website-website-serviceList_li]:items-center",
                  "[&.u-features-website-website-serviceList_li]:[padding:18px_0_18px_18px]",
                  "[&.u-features-website-website-serviceList_li]:[border-bottom:1px_solid_#dfe7e4]",
                  "[&.u-features-website-website-serviceList_li]:[font-size:1rem]",
                  "[&.u-features-website-website-serviceList_li]:[line-height:1.65]",
                  "[&.u-features-website-website-serviceList_li::before]:[content:'']",
                  "[&.u-features-website-website-serviceList_li::before]:[width:5px]",
                  "[&.u-features-website-website-serviceList_li::before]:[height:5px]",
                  "[&.u-features-website-website-serviceList_li::before]:[background:#08676b]",
                  "[&.u-features-website-website-serviceList_li::before]:[border-radius:50%]",
                  "[&.u-features-website-website-serviceList_li::before]:absolute",
                  "[&.u-features-website-website-serviceList_li::before]:[left:0]",
                  "[&.u-features-website-website-serviceList_li::before]:[top:29px]",
                  "[&.u-features-website-website-serviceList_li:last-child]:[border-bottom:0]",
                  "[&.u-features-website-website-serviceList_li:nth-last-child(2):nth-child(odd)]:[border-bottom:0]",
                  "max-[1000px]:[&.u-features-website-website-serviceList]:px-5",
                  "max-[1000px]:[&.u-features-website-website-serviceList]:[gap:0_20px]",
                  "max-[600px]:[&.u-features-website-website-serviceList]:[grid-template-columns:minmax(0,_1fr)]",
                  "max-[600px]:[&.u-features-website-website-serviceList]:[padding:4px_20px]",
                  "max-[600px]:[&.u-features-website-website-serviceList]:[border-radius:14px]",
                  "max-[600px]:[&.u-features-website-website-serviceList_li]:py-4",
                  "max-[600px]:[&.u-features-website-website-serviceList_li::before]:[top:27px]",
                  "max-[600px]:[&.u-features-website-website-serviceList_li:nth-last-child(2):nth-child(odd)]:[border-bottom:1px_solid_#dfe7e4]",
                  service ? "u-features-website-service-content-list" : "",
                )}
              >
                {section.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            )}
          </div>
        </section>
      ))}
      {note && (
        <aside
          className={cx(
            "u-features-website-website-notice [&.u-features-website-website-notice]:[border:1px_solid_#d7e5e1]",
            "[&.u-features-website-website-notice]:[border-radius:16px]",
            "[&.u-features-website-website-notice]:[background:var(--paper)]",
            "[&.u-features-website-website-notice]:[padding:22px_26px] [&.u-features-website-website-notice]:mt-8",
            "[&.u-features-website-website-notice_p]:m-0 [&.u-features-website-website-notice_p]:[color:#365563]",
            "[&.u-features-website-website-notice_p]:[line-height:1.8] max-[600px]:[&.u-features-website-website-notice]:p-5",
            "max-[600px]:[&.u-features-website-website-notice]:mt-7",
            service
              ? cx(
                  "u-features-website-service-content-notice [&.u-features-website-service-content-notice]:[grid-column:1_/_-1]",
                  "[&.u-features-website-service-content-notice]:mt-0",
                  "[&.u-features-website-service-content-notice]:[padding:24px_28px]",
                  "[&.u-features-website-service-content-notice]:[border-color:#dce6df]",
                  "[&.u-features-website-service-content-notice]:[background:var(--paper)]",
                  "max-[600px]:[&.u-features-website-service-content-notice]:[padding:22px]",
                )
              : "",
          )}
        >
          <p>{note}</p>
        </aside>
      )}
    </div>
  );
}
