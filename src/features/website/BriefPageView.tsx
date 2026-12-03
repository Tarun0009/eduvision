import { cx } from "@/lib/class-names";
import Link from "next/link";
import PublicPage from "@/components/layout/PublicPage";
import PageHero from "@/components/sections/PageHero";
import EnquirySection from "@/features/enquiries/components/EnquirySection";
import ThankYou from "@/features/enquiries/components/ThankYou";
import { pageEnquiryContext } from "@/features/enquiries/enquiry-config";
import {
  childPages,
  getWebsitePage,
  pageImage,
  verticalLabels,
  websiteFaqs,
  blogTopics,
  type WebsitePage,
} from "@/content/page-catalog";
import PageLinks from "./components/PageLinks";
import PageContent from "./components/PageContent";
import ContactDetails from "./components/ContactDetails";
import PublishedProfiles from "./components/PublishedProfiles";
import styles from "./website.styles";
import JobsSection from "@/features/jobs/components/JobsSection";

export default function BriefPageView({ page }: { page: WebsitePage }) {
  const photograph = pageImage(page);
  const related = childPages(page);
  const hasForm = ![
    "policy",
    "thank-you",
    "blog",
    "team",
    "events",
    "careers",
    "stories",
  ].includes(page.kind);
  const formOnly = page.kind === "form" || page.kind === "contact";
  const intro = page.intro[0] ?? "";
  const bodyIntro = formOnly ? [] : page.intro.slice(1);
  const parent = getWebsitePage(page.path.slice(0, page.path.lastIndexOf("/")));
  const isPolicyPending = ["/terms-and-conditions", "/refund-policy"].includes(
    page.path,
  );

  return (
    <PublicPage>
      <div className={cx(styles.page)}>
        <PageHero
          label={page.label}
          eyebrow={verticalLabels[page.vertical]}
          title={page.title}
          description={intro}
          breadcrumbs={
            parent ? [{ label: parent.label, href: parent.path }] : undefined
          }
          imageUrl={photograph?.src}
          imageAlt={photograph?.alt}
          dark={page.vertical === "marketing"}
          primary={
            hasForm && !formOnly
              ? { label: page.cta || "Get Free Consultation", href: "#book" }
              : undefined
          }
          secondary={
            related.length
              ? { label: "Explore Options", href: "#page-options" }
              : undefined
          }
        />

        <PageContent
          subtitle={page.subtitle}
          paragraphs={bodyIntro}
          sections={page.sections}
          note={page.note}
          service={page.kind === "service"}
        />
        {[
          "/work-and-earn-abroad",
          "/work-and-earn-abroad/work-abroad",
        ].includes(page.path) && <JobsSection />}

        {related.length > 0 && (
          <div id="page-options" className={cx(styles.optionsBand)}>
            <PageLinks
              title={page.kind === "hub" ? page.label : "Explore Your Options"}
              pages={related}
            />
          </div>
        )}

        {page.kind === "blog" && (
          <section className={cx(`container ${styles.section}`)}>
            <h2>Blog Categories</h2>
            <p>Suggested Blog Topics</p>
            <div className={cx(styles.topics)}>
              {blogTopics.map((topic) => (
                <article key={topic.category}>
                  <p>{topic.category}</p>
                  <h3>{topic.title}</h3>
                </article>
              ))}
            </div>
          </section>
        )}

        {page.kind === "faqs" && (
          <div
            className={cx(`container ${styles.section} ${styles.faqGroups}`)}
          >
            {[...new Set(websiteFaqs.map((item) => item.category))].map(
              (category) => (
                <section key={category}>
                  <h2>{category}</h2>
                  <div className={cx("faq-list")}>
                    {websiteFaqs
                      .filter((item) => item.category === category)
                      .map((item) => (
                        <details
                          key={item.question}
                          name={`brief-faq-${category}`}
                        >
                          <summary>
                            {item.question}
                            <span aria-hidden="true">+</span>
                          </summary>
                          <p>{item.answer}</p>
                        </details>
                      ))}
                  </div>
                </section>
              ),
            )}
          </div>
        )}

        {(page.kind === "team" || page.kind === "stories") && (
          <PublishedProfiles kind={page.kind} />
        )}
        {page.kind === "stories" && (
          <section className={cx(`container ${styles.section}`)}>
            <ul className={cx(styles.serviceList)}>
              {[
                "Student Admission Experiences",
                "International Education Journeys",
                "Career Guidance Experiences",
                "Client Testimonials",
                "Digital Marketing Projects",
              ].map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </section>
        )}
        {(page.kind === "careers" || page.kind === "events") && (
          <div className={cx(`container ${styles.emptyState}`)}>
            <p>
              {page.kind === "careers"
                ? "There are no published job openings at the moment."
                : "There are no upcoming events listed at the moment."}
            </p>
            <Link
              href={page.kind === "events" ? "/partner-with-us" : "/contact-us"}
            >
              {page.kind === "events"
                ? "Partner With Us for a School Session"
                : "Contact Us"}
            </Link>
          </div>
        )}
        {isPolicyPending && (
          <div className={cx(`container ${styles.emptyState}`)}>
            <p>
              {page.path === "/refund-policy"
                ? "Please contact our team to confirm the payment, refund and cancellation terms applicable to your service before making a payment."
                : "Please contact our team for the terms and conditions applicable to your service."}
            </p>
            <Link href="/contact-us">Contact Us</Link>
          </div>
        )}
        {page.kind === "thank-you" && <ThankYou />}

        {hasForm && (
          <EnquirySection
            context={pageEnquiryContext(page)}
            title={
              formOnly ? "Enquire Now" : page.cta || "Get Free Consultation"
            }
            description={
              formOnly
                ? page.intro[1] ||
                  "Connect with our team and tell us about your goals."
                : undefined
            }
          />
        )}
        {page.kind === "contact" && <ContactDetails />}
      </div>
    </PublicPage>
  );
}
