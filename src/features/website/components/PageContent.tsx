import type { ContentSection } from "@/content/page-catalog";
import styles from "../website.module.css";

type Props = { subtitle?: string; paragraphs: string[]; sections: ContentSection[]; note: string };

export default function PageContent({ subtitle, paragraphs, sections, note }: Props) {
  if (!subtitle && !paragraphs.length && !sections.length && !note) return null;
  return <div className={`container ${styles.content}`}>
    {(subtitle || paragraphs.length > 0) && <div className={styles.introBlock}>
      {subtitle && <h2>{subtitle}</h2>}
      {paragraphs.map(paragraph => <p className={styles.introParagraph} key={paragraph}>{paragraph}</p>)}
    </div>}
    {sections.map((section, index) => <section id={index === 0 ? "services" : `section-${index + 1}`} className={styles.contentSection} key={section.title}>
      {section.title && <h2>{section.title}</h2>}
      <div className={styles.sectionBody}>
        {section.paragraphs.map(paragraph => <p key={paragraph}>{paragraph}</p>)}
        {section.items.length > 0 && <ul className={styles.serviceList}>{section.items.map(item => <li key={item}>{item}</li>)}</ul>}
      </div>
    </section>)}
    {note && <aside className={styles.notice}><p>{note}</p></aside>}
  </div>;
}
