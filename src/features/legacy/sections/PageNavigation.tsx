import { cx } from "@/lib/class-names";
import styles from "./public-sections.styles";

export default function PageNavigation({
  items,
}: {
  items: { href: string; label: string }[];
}) {
  return (
    <div className={cx(styles.pageNavigation)}>
      <nav className={cx("container")} aria-label="On this page">
        {items.map((item) => (
          <a key={item.href} href={item.href}>
            {item.label}
          </a>
        ))}
      </nav>
    </div>
  );
}
