import styles from "./public-sections.module.css";

export default function PreparationSection({ title, items, scopeTitle, scope }: { title: string; items: string[]; scopeTitle: string; scope: string }) {
  return <section className={styles.preparation} aria-labelledby="preparation-title">
    <div className={`container ${styles.preparationGrid}`}>
      <div><p className={styles.eyebrow}>Before we talk</p><h2 id="preparation-title">{title}</h2><ul>{items.map(item => <li key={item}>{item}</li>)}</ul></div>
      <aside><h3>{scopeTitle}</h3><p>{scope}</p><p className={styles.smallNote}>Your first conversation is free. Agree the scope and any charges before choosing further support.</p></aside>
    </div>
  </section>;
}
