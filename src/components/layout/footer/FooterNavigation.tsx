import { cx } from "@/lib/class-names";
import Link from "next/link";
import { safeHref } from "@/lib/site-content";
import styles from "../SiteFooter.styles";

type FooterNavigationProps = {
  title: string;
  links: { label: string; href: string }[];
};

export default function FooterNavigation({
  title,
  links,
}: FooterNavigationProps) {
  return (
    <nav className={cx(styles.navigation)} aria-label={title}>
      <h2 className={cx(styles.columnTitle)}>{title}</h2>
      <ul>
        {links.map((link) => (
          <li key={link.href}>
            <Link href={safeHref(link.href)}>{link.label}</Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
