import { cx } from "@/lib/class-names";
import type { ContentSection } from "@/content/page-catalog";
import styles from "../website.styles";
import serviceStyles from "../service-content.styles";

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
        `container ${styles.content}${service ? ` ${serviceStyles.content}${hasIntro ? ` ${serviceStyles.withIntro}` : ""}` : ""}`,
      )}
    >
      {hasIntro && (
        <div
          className={cx(
            `${styles.introBlock}${service ? ` ${serviceStyles.intro}` : ""}`,
          )}
        >
          {subtitle && <h2>{subtitle}</h2>}
          {paragraphs.map((paragraph) => (
            <p className={cx(styles.introParagraph)} key={paragraph}>
              {paragraph}
            </p>
          ))}
        </div>
      )}
      {sections.map((section, index) => (
        <section
          id={index === 0 ? "services" : `section-${index + 1}`}
          className={cx(
            `${styles.contentSection}${!section.title ? ` ${styles.untitledSection}` : ""}${service ? ` ${serviceStyles.services}` : ""}`,
          )}
          key={section.title}
        >
          {section.title && <h2>{section.title}</h2>}
          <div className={cx(styles.sectionBody)}>
            {section.paragraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
            {section.items.length > 0 && (
              <ul
                className={cx(
                  `${styles.serviceList}${service ? ` ${serviceStyles.list}` : ""}`,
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
            `${styles.notice}${service ? ` ${serviceStyles.notice}` : ""}`,
          )}
        >
          <p>{note}</p>
        </aside>
      )}
    </div>
  );
}
