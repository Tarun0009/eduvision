"use client";

import { cx } from "@/lib/class-names";
import { Suspense } from "react";
import Link from "next/link";
import { useSiteContent } from "@/components/providers/ContentProvider";
import LeadForm, {
  type LeadContext,
} from "@/features/enquiries/components/LeadForm";
import LeadFormFromQuery from "@/features/enquiries/components/LeadFormFromQuery";
import SiteIcon from "@/components/icons/SiteIcon";

type ContactSectionProps = {
  context?: LeadContext;
  preview?: boolean;
  fromQuery?: boolean;
  id?: string;
  intro?: { title: string; description: string };
};

export default function ContactSection({
  context,
  preview = false,
  fromQuery = false,
  id = "book",
  intro,
}: ContactSectionProps) {
  const { contact } = useSiteContent();
  return (
    <section className={cx("contact-section")} id={id}>
      <div className={cx("container contact-grid")}>
        <div className={cx("contact-copy")}>
          <p className={cx("eyebrow")}>Good things start with a conversation</p>
          <h2>{intro?.title ?? contact.title}</h2>
          <p>{intro?.description ?? contact.description}</p>
          <div className={cx("contact-expectations")}>
            <span>
              <SiteIcon name="check" />A free first conversation
            </span>
            <span>
              <SiteIcon name="check" />
              Advice around your priorities
            </span>
            <span>
              <SiteIcon name="check" />
              Clear next steps, at your pace
            </span>
          </div>
        </div>
        <div className={cx("book-form-wrap")}>
          <div className={cx("form-heading")}>
            <h3>{contact.formTitle}</h3>
          </div>
          {preview ? (
            <p className={cx("notice")}>
              The enquiry form appears here on the live website.
            </p>
          ) : fromQuery ? (
            <Suspense fallback={<p role="status">Loading enquiry form…</p>}>
              <LeadFormFromQuery />
            </Suspense>
          ) : (
            <LeadForm context={context} />
          )}
          <p className={cx("privacy-note")}>
            {contact.privacyText} <Link href="/privacy">Privacy notice</Link>
          </p>
        </div>
      </div>
    </section>
  );
}
