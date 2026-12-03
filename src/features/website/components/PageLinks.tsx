import { cx } from "@/lib/class-names";
import Link from "next/link";
import type { WebsitePage } from "@/content/page-catalog";
import styles from "../website.styles";

export default function PageLinks({
  title,
  pages,
}: {
  title: string;
  pages: WebsitePage[];
}) {
  if (!pages.length) return null;
  return (
    <section className={cx(`container ${styles.section}`)} aria-label={title}>
      <h2>{title}</h2>
      <div
        className={cx(
          `${styles.pageLinks} ${pages.length <= 2 || pages.length === 4 ? styles.twoColumns : ""} ${pages.length === 5 ? styles.fiveCards : ""}`,
        )}
      >
        {pages.map((page) => (
          <Link key={page.path} href={page.path}>
            <h3>{page.label}</h3>
            <p>{page.intro[0]}</p>
            <span>Explore {page.label}</span>
          </Link>
        ))}
      </div>
    </section>
  );
}
