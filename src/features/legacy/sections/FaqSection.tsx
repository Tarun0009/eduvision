import { cx } from "@/lib/class-names";
import Link from "next/link";
export default function FaqSection({
  title,
  items,
  id,
}: {
  title: string;
  items: {
    question: string;
    answer: string;
  }[];
  id?: string;
}) {
  if (!items.length) return null;
  return (
    <section
      className={cx(
        "ui-section py-20 max-[800px]:py-14 ui-container [width:min(1184px,_calc(100%_-_64px))] mx-auto",
        "max-[800px]:[width:calc(100%_-_40px)] ui-faq-section grid [grid-template-columns:.8fr_1.2fr] gap-20",
        "[border-top:1px_solid_var(--line)] [&_summary]:list-none [&_summary]:flex [&_summary]:gap-5",
        "[&_summary]:justify-between [&_summary::-webkit-details-marker]:hidden",
        "[&_details[open]_summary_>_span]:[transform:rotate(45deg)] max-[800px]:gap-9",
        "max-[600px]:[grid-template-columns:1fr] py-22 items-start max-[600px]:py-14",
      )}
      id={id}
    >
      <div
        className={cx(
          "ui-faq-intro [&_.ui-eyebrow]:mb-4 [&_>_p:not(.ui-eyebrow)]:[max-width:320px]",
          "[&_.ui-text-link]:[color:var(--accent)] max-[600px]:[&_>_p:not(.ui-eyebrow)]:max-w-none",
        )}
      >
        <p
          className={cx(
            "ui-eyebrow [font-size:.8125rem] font-semibold [color:var(--accent)] [letter-spacing:.065em]",
            "[margin-bottom:22px]",
          )}
        >
          A little more clarity
        </p>
        <h2>{title}</h2>
        <p>
          Every journey is different. If your question isn’t here, let’s talk it
          through.
        </p>
        <Link
          className={cx(
            "ui-text-link inline-flex items-center gap-4 [min-height:44px] font-semibold underline",
            "[text-underline-offset:5px]",
          )}
          href="#book"
        >
          Ask us a question
        </Link>
      </div>
      <div
        className={cx(
          "ui-faq-list [border-top:1px_solid_var(--line)] [&_summary]:py-6 [&_summary]:font-semibold",
          "[&_summary]:items-center [&_summary]:[font-size:1rem] [&_summary_>_span]:grid",
          "[&_summary_>_span]:[place-items:center] [&_summary_>_span]:[width:26px] [&_summary_>_span]:[height:26px]",
          "[&_summary_>_span]:[flex-shrink:0] [&_summary_>_span]:[border-radius:50%]",
          "[&_summary_>_span]:[background:#edf4ff] [&_summary_>_span]:[color:var(--accent)]",
          "[&_summary_>_span]:[font-size:1.2rem] [&_summary_>_span]:font-normal",
          "[&_summary_>_span]:[transition:transform_.2s] [&_details_>_p]:pr-9 [&_details_>_p]:mb-6",
        )}
      >
        {items.map((faq, index) => (
          <details key={index} name={`faq-${title}`}>
            <summary>
              {faq.question}
              <span aria-hidden="true">+</span>
            </summary>
            <p className={cx("ui-prose whitespace-pre-line")}>{faq.answer}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
