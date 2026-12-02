import SectionHeading from "@/components/ui/SectionHeading";
import styles from "../about.module.css";

export default function ValuesSection({ title, items }: { title: string; items: { title: string; description: string }[] }) {
  return <section className={styles.valuesSection} aria-labelledby="values-title"><div className="container">
    <SectionHeading id="values-title" eyebrow="Our approach" title={title} description="Useful advice gives you the information and confidence to make your own decision." />
    <div className={styles.values}>{items.map(item => <article key={item.title}><h3>{item.title}</h3><p>{item.description}</p></article>)}</div>
  </div></section>;
}
