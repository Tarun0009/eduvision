"use client";
import { cx } from "@/lib/class-names";
import PublicPage from "@/components/layout/PublicPage";
import PageHero from "@/components/sections/PageHero";
import { useSiteContent } from "@/components/providers/ContentProvider";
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
      <div
        className={cx(
          "ui-container [width:min(1184px,_calc(100%_-_64px))] mx-auto max-[800px]:[width:calc(100%_-_40px)]",
          "u-features-information-information-document [&.u-features-information-information-document]:grid",
          "[&.u-features-information-information-document]:[grid-template-columns:272px_minmax(0,_1fr)]",
          "[&.u-features-information-information-document]:gap-16",
          "[&.u-features-information-information-document]:[padding-block:48px_64px]",
          "[&.u-features-information-information-document_>_*]:min-w-0",
          "max-[1000px]:[&.u-features-information-information-document]:[grid-template-columns:240px_minmax(0,_1fr)]",
          "max-[1000px]:[&.u-features-information-information-document]:gap-9",
          "max-[800px]:[&.u-features-information-information-document]:[grid-template-columns:1fr]",
          "max-[800px]:[&.u-features-information-information-document]:gap-8",
          "max-[800px]:[&.u-features-information-information-document]:[padding-block:36px_44px]",
        )}
      >
        <nav
          className={cx(
            "u-features-information-information-contents [&.u-features-information-information-contents]:[align-self:start]",
            "[&.u-features-information-information-contents]:sticky",
            "[&.u-features-information-information-contents]:[top:112px] [&.u-features-information-information-contents]:p-6",
            "[&.u-features-information-information-contents]:[background:var(--paper)]",
            "[&.u-features-information-information-contents]:[border:1px_solid_#dbe5e1]",
            "[&.u-features-information-information-contents]:[border-radius:18px]",
            "[&.u-features-information-information-contents_p]:[font-size:.875rem]",
            "[&.u-features-information-information-contents_p]:font-semibold",
            "[&.u-features-information-information-contents_p]:[color:#08676b]",
            "[&.u-features-information-information-contents_p]:[margin-bottom:14px]",
            "[&.u-features-information-information-contents_a]:block [&.u-features-information-information-contents_a]:py-3",
            "[&.u-features-information-information-contents_a]:[border-bottom:1px_solid_#dbe5e8]",
            "[&.u-features-information-information-contents_a]:[font-size:.9375rem]",
            "[&.u-features-information-information-contents_a]:[line-height:1.6]",
            "[&.u-features-information-information-contents_a:hover]:[color:#08676b]",
            "[&.u-features-information-information-contents_a:hover]:underline",
            "[&.u-features-information-information-contents_a:hover]:[text-underline-offset:4px]",
            "[&.u-features-information-information-contents_a:last-child]:[border-bottom:0]",
            "[&.u-features-information-information-contents_a:last-child]:pb-0",
            "[&.u-features-information-information-contents_a:focus-visible]:[outline:2px_solid_#087c7d]",
            "[&.u-features-information-information-contents_a:focus-visible]:[outline-offset:4px]",
            "max-[800px]:[&.u-features-information-information-contents]:static",
            "max-[800px]:[&.u-features-information-information-contents]:grid",
            "max-[800px]:[&.u-features-information-information-contents]:[grid-template-columns:repeat(2,_minmax(0,_1fr))]",
            "max-[800px]:[&.u-features-information-information-contents]:[gap:0_24px]",
            "max-[800px]:[&.u-features-information-information-contents_p]:[grid-column:1_/_-1]",
            "max-[400px]:[&.u-features-information-information-contents]:[grid-template-columns:1fr]",
          )}
          aria-label="Privacy notice contents"
        >
          <p>In this notice</p>
          {contents.map((item) => (
            <a key={item.id} href={`#${item.id}`}>
              {item.title}
            </a>
          ))}
        </nav>
        <div
          className={cx(
            "u-features-information-information-body [&.u-features-information-information-body]:[max-width:760px]",
            "[&.u-features-information-information-body_section]:pb-8",
            "[&.u-features-information-information-body_section]:mb-8",
            "[&.u-features-information-information-body_section]:[border-bottom:1px_solid_#dbe5e8]",
            "[&.u-features-information-information-body_section]:[scroll-margin-top:120px]",
            "[&.u-features-information-information-body_section:last-child]:[border:0]",
            "[&.u-features-information-information-body_section:last-child]:mb-0",
            "[&.u-features-information-information-body_section:last-child]:pb-0",
            "[&.u-features-information-information-body_h2]:[font-size:clamp(1.5rem,_2.1vw,_2rem)]",
            "[&.u-features-information-information-body_h2]:[margin-bottom:18px]",
            "[&.u-features-information-information-body_p]:[font-size:1rem]",
            "[&.u-features-information-information-body_p]:[line-height:1.85]",
            "[&.u-features-information-information-body_p]:mb-0",
            "[&.u-features-information-information-body_p]:[max-width:72ch]",
            "[&.u-features-information-information-body_a]:[color:#08676b]",
            "[&.u-features-information-information-body_a]:underline",
            "[&.u-features-information-information-body_a]:[text-underline-offset:4px]",
          )}
        >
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
