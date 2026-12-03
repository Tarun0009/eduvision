import { cx } from "@/lib/class-names";
import { Suspense } from "react";
import Link from "next/link";
import LeadFormFromQuery from "./LeadFormFromQuery";
import type { LeadContext } from "../types";
import { homepage } from "@/content/homepage";
import styles from "./EnquirySection.styles";

type Props = {
  context?: LeadContext;
  title?: string;
  description?: string;
  preview?: boolean;
};

export default function EnquirySection({
  context,
  title = homepage.final.title,
  description = "Connect with our team and tell us about your goals.",
  preview = false,
}: Props) {
  return (
    <section className={cx(`contact-section ${styles.section}`)} id="book">
      <div className={cx("container contact-grid")}>
        <div className={cx("contact-copy")}>
          <h2>{title}</h2>
          <p>{description}</p>
        </div>
        <div className={cx("book-form-wrap")}>
          {title !== "Enquire Now" && (
            <div className={cx("form-heading")}>
              <h3>Enquire Now</h3>
            </div>
          )}
          {preview ? (
            <p>The enquiry form appears here on the live website.</p>
          ) : (
            <Suspense fallback={<p role="status">Loading enquiry form…</p>}>
              <LeadFormFromQuery defaultContext={context} />
            </Suspense>
          )}
          <p className={cx("privacy-note")}>
            We use your details to respond to your enquiry.{" "}
            <Link href="/privacy-policy">Privacy Policy</Link>
          </p>
        </div>
      </div>
    </section>
  );
}
