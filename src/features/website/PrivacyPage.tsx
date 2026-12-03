"use client";

import { cx } from "@/lib/class-names";
import PublicPage from "@/components/layout/PublicPage";
import PageHero from "@/components/sections/PageHero";
import { useSiteContent } from "@/components/providers/ContentProvider";
import styles from "./information.styles";

const contents = [
  { id: "information", title: "What you share with us" },
  { id: "use", title: "How your enquiry is used" },
  { id: "storage", title: "Storage and service providers" },
  { id: "choices", title: "Your choices" },
  { id: "external-links", title: "External links" },
  { id: "job-applications", title: "Job applications and résumés" },
  { id: "privacy-questions", title: "Questions about this notice" },
];

export default function PrivacyPage() {
  const { brand } = useSiteContent();
  const emailLink = <a href={`mailto:${brand.email}`}>{brand.email}</a>;
  const paragraphs = [
    <>
      The enquiry form asks for your name, email address, phone number, and the
      service you are interested in. You may also share a message, preferred
      country, course, role, or business priority. The page you submit from is
      recorded to help us understand your enquiry. Please do not include
      identity documents, payment details, or sensitive information in the form.
    </>,
    <>
      We use these details to respond to your request, understand your needs,
      and organise follow-up. Authorised administrators can add internal notes,
      assign an advisor, and record the enquiry status. Submitting an enquiry
      does not sign you up for a marketing newsletter.
    </>,
    <>
      When online enquiries are enabled, submissions are stored using Google
      Firebase. Where enquiry email alerts are configured, the business inbox
      receives an alert through the email delivery provider. Only authorised
      administrators can access the website’s enquiry management area. Technical
      providers may process information to deliver these services.
    </>,
    <>
      You can contact us to ask about your enquiry, correct information, request
      deletion, or ask us to stop following up. Email {emailLink} and tell us
      what you would like us to do. Please avoid sending sensitive documents
      with your request.
    </>,
    <>
      If you choose an email, WhatsApp, map, or social media link, you will use
      that provider’s service. Its own privacy terms apply. Website images are
      illustrative unless identified otherwise.
    </>,
    <>
      Job applications use a separate form for your contact details, current
      location, education, work experience, skills, availability and PDF résumé.
      These records are used to review your suitability for the selected vacancy
      and follow up with you. Résumés are stored privately, with access
      restricted to the submitting browser’s authenticated session and
      authorised administrators. Application status updates are visible in that
      browser; internal recruitment notes are not. If browser data is cleared or
      you change devices, contact {emailLink} with your application reference to
      ask for an update, correction or deletion. Please exclude identity
      documents, payment information and unnecessary sensitive details from your
      résumé.
    </>,
    <>
      Contact {emailLink} for questions about the information you share with{" "}
      {brand.name}.
    </>,
  ];

  return (
    <PublicPage>
      <PageHero
        label="Privacy Policy"
        eyebrow="Your information"
        title="Privacy Policy"
        description={`How information shared through the ${brand.name} website is used when you contact us.`}
      />
      <div className={cx(`container ${styles.document}`)}>
        <nav
          className={cx(styles.contents)}
          aria-label="Privacy notice contents"
        >
          <p>In this notice</p>
          {contents.map((item) => (
            <a key={item.id} href={`#${item.id}`}>
              {item.title}
            </a>
          ))}
        </nav>
        <div className={cx(styles.body)}>
          {contents.map((item, index) => (
            <section
              key={item.id}
              id={item.id}
              aria-labelledby={`${item.id}-title`}
            >
              <h2 id={`${item.id}-title`}>{item.title}</h2>
              <p>{paragraphs[index]}</p>
            </section>
          ))}
        </div>
      </div>
    </PublicPage>
  );
}
