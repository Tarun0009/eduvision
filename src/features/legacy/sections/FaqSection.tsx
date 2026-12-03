import { cx } from "@/lib/class-names";
import Link from "next/link";

export default function FaqSection({
  title,
  items,
  id,
}: {
  title: string;
  items: { question: string; answer: string }[];
  id?: string;
}) {
  if (!items.length) return null;
  return (
    <section className={cx("section container faq-section")} id={id}>
      <div className={cx("faq-intro")}>
        <p className={cx("eyebrow")}>A little more clarity</p>
        <h2>{title}</h2>
        <p>
          Every journey is different. If your question isn’t here, let’s talk it
          through.
        </p>
        <Link className={cx("text-link")} href="#book">
          Ask us a question
        </Link>
      </div>
      <div className={cx("faq-list")}>
        {items.map((faq, index) => (
          <details key={index} name={`faq-${title}`}>
            <summary>
              {faq.question}
              <span aria-hidden="true">+</span>
            </summary>
            <p className={cx("prose")}>{faq.answer}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
