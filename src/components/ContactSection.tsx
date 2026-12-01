"use client";

import { useSiteContent } from "./ContentProvider";
import LeadForm, { type LeadContext } from "./LeadForm";

export default function ContactSection({ context, preview = false }: { context?: LeadContext; preview?: boolean }) {
  const { brand, contact } = useSiteContent();
  return <section className="contact-section" id="book"><div className="container contact-grid"><div className="contact-copy"><h2>{contact.title}</h2><p>{contact.description}</p><a className="text-link" href={`mailto:${brand.email}`}>{brand.email}</a>{brand.phone && <p><a href={`tel:${brand.phone.replace(/[^+\d]/g, "")}`}>{brand.phone}</a></p>}</div><div className="book-form-wrap"><h3>{contact.formTitle}</h3>{preview ? <p className="notice">The enquiry form appears here on the live website.</p> : <LeadForm context={context} />}<p className="privacy-note">{contact.privacyText}</p></div></div></section>;
}
