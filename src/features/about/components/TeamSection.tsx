import SiteImage from "@/components/media/SiteImage";
import SectionHeading from "@/components/ui/SectionHeading";
import { safeImage, type SiteContent } from "@/lib/site-content";
import styles from "../about.module.css";

export default function TeamSection({ title, members }: { title: string; members: SiteContent["about"]["team"] }) {
  const published = members.filter(member => member.visible && member.name.trim() && member.role.trim() && member.bio.trim());
  if (!published.length) return null;
  return <section className={`container ${styles.section}`} aria-labelledby="team-title">
    <SectionHeading id="team-title" title={title} />
    <div className={styles.team}>{published.map(member => <article key={member.name}>
      {safeImage(member.imageUrl) && <SiteImage src={safeImage(member.imageUrl)} alt={member.imageAlt} width={400} height={400} sizes="(max-width: 600px) 90vw, 360px" />}
      <div><h3>{member.name}</h3><p className={styles.role}>{member.role}</p><p>{member.bio}</p>{member.credentials && <p className={styles.credentials}>{member.credentials}</p>}</div>
    </article>)}</div>
  </section>;
}
