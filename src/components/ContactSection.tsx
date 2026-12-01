"use client";

import { Suspense } from "react";
import Link from "next/link";
import { useSiteContent } from "./ContentProvider";
import LeadForm, { type LeadContext } from "./LeadForm";
import LeadFormFromQuery from "./LeadFormFromQuery";
import SiteIcon from "./SiteIcon";

export default function ContactSection({ context, preview = false, fromQuery = false, id = "book" }: { context?: LeadContext; preview?: boolean; fromQuery?: boolean; id?: string }) {
  const { contact } = useSiteContent();
  return <section className="contact-section" id={id}><div className="container contact-grid">
    <div className="contact-copy"><p className="eyebrow">Good things start with a conversation</p><h2>{contact.title}</h2><p>{contact.description}</p>
      <div className="contact-expectations"><span><SiteIcon name="check" />A free first conversation</span><span><SiteIcon name="check" />Advice around your priorities</span><span><SiteIcon name="check" />Clear next steps, at your pace</span></div>
    </div>
    <div className="book-form-wrap"><div className="form-heading"><h3>{contact.formTitle}</h3></div>
      {preview ? <p className="notice">The enquiry form appears here on the live website.</p> : fromQuery ? <Suspense fallback={<p role="status">Loading enquiry form…</p>}><LeadFormFromQuery /></Suspense> : <LeadForm context={context} />}
      <p className="privacy-note">{contact.privacyText} <Link href="/privacy">Privacy notice</Link></p>
    </div>
  </div></section>;
}
