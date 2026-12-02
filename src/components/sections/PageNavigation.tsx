import styles from "./public-sections.module.css";

export default function PageNavigation({ items }: { items: { href: string; label: string }[] }) {
  return <div className={styles.pageNavigation}><nav className="container" aria-label="On this page">
    {items.map(item => <a key={item.href} href={item.href}>{item.label}</a>)}
  </nav></div>;
}
