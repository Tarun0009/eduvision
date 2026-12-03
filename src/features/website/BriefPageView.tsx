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
import JobsSection from "@/features/jobs/components/JobsSection";
import Testimonials from "@/components/sections/Testimonials";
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
      <div
        className={cx(
          "u-features-website-website-page [&.u-features-website-website-page]:[overflow-wrap:anywhere]",
        )}
      >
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
          <div
            id="page-options"
            className={cx(
              "u-features-website-website-optionsBand [&.u-features-website-website-optionsBand]:[background:#fff]",
              "[&.u-features-website-website-optionsBand]:[border-top:1px_solid_#e0e8e5]",
              "[&.u-features-website-website-optionsBand]:[scroll-margin-top:110px]",
            )}
          >
            <PageLinks
              title={page.kind === "hub" ? page.label : "Explore Your Options"}
              pages={related}
            />
          </div>
        )}

        {page.kind === "blog" && (
          <section
            className={cx(
              "ui-container [width:min(1184px,_calc(100%_-_64px))] mx-auto max-[800px]:[width:calc(100%_-_40px)]",
              "u-features-website-website-section [&.u-features-website-website-section]:py-16",
              "[&.u-features-website-website-section]:[scroll-margin-top:110px]",
              "[&.u-features-website-website-section_>_h2]:[max-width:900px]",
              "[&.u-features-website-website-section_>_h2]:[font-size:clamp(1.75rem,_2.8vw,_2.5rem)]",
              "[&.u-features-website-website-section_>_h2]:[line-height:1.2] [&.u-features-website-website-section_>_h2]:mb-4",
              "max-[600px]:[&.u-features-website-website-section]:py-11",
            )}
          >
            <h2>Blog Categories</h2>
            <p>Suggested Blog Topics</p>
            <div
              className={cx(
                "u-features-website-website-topics [&.u-features-website-website-topics]:grid",
                "[&.u-features-website-website-topics]:[grid-template-columns:repeat(3,_minmax(0,_1fr))]",
                "[&.u-features-website-website-topics]:gap-5 [&.u-features-website-website-topics]:mt-8",
                "[&.u-features-website-website-topics_article]:min-w-0 [&.u-features-website-website-topics_article]:p-7",
                "[&.u-features-website-website-topics_article]:[border:1px_solid_#dbe5e1]",
                "[&.u-features-website-website-topics_article]:[border-radius:18px]",
                "[&.u-features-website-website-topics_article]:[background:var(--paper)]",
                "[&.u-features-website-website-topics_article_>_p]:[color:#08676b]",
                "[&.u-features-website-website-topics_article_>_p]:[font-size:.875rem]",
                "[&.u-features-website-website-topics_article_>_p]:font-semibold",
                "[&.u-features-website-website-topics_article_>_p]:mb-6",
                "[&.u-features-website-website-topics_h3]:[font-size:1.3125rem]",
                "[&.u-features-website-website-topics_h3]:[line-height:1.45]",
                "[&.u-features-website-website-topics_h3]:text-pretty [&.u-features-website-website-topics_h3]:mb-0",
                "max-[900px]:[&.u-features-website-website-topics]:[grid-template-columns:repeat(2,_minmax(0,_1fr))]",
                "max-[600px]:[&.u-features-website-website-topics]:[grid-template-columns:minmax(0,_1fr)]",
                "max-[600px]:[&.u-features-website-website-topics]:gap-4 max-[600px]:[&.u-features-website-website-topics]:mt-6",
                "max-[600px]:[&.u-features-website-website-topics_article]:p-6",
                "max-[600px]:[&.u-features-website-website-topics_article]:[border-radius:14px]",
              )}
            >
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
            className={cx(
              "ui-container [width:min(1184px,_calc(100%_-_64px))] mx-auto max-[800px]:[width:calc(100%_-_40px)]",
              "u-features-website-website-section [&.u-features-website-website-section]:py-16",
              "[&.u-features-website-website-section]:[scroll-margin-top:110px]",
              "[&.u-features-website-website-section_>_h2]:[max-width:900px]",
              "[&.u-features-website-website-section_>_h2]:[font-size:clamp(1.75rem,_2.8vw,_2.5rem)]",
              "[&.u-features-website-website-section_>_h2]:[line-height:1.2] [&.u-features-website-website-section_>_h2]:mb-4",
              "max-[600px]:[&.u-features-website-website-section]:py-11",
              "u-features-website-website-faqGroups [&.u-features-website-website-faqGroups]:grid",
              "[&.u-features-website-website-faqGroups]:gap-11 [&.u-features-website-website-faqGroups_>_section]:grid",
              "[&.u-features-website-website-faqGroups_>_section]:[grid-template-columns:minmax(0,_.72fr)_minmax(0,_1.7fr)]",
              "[&.u-features-website-website-faqGroups_>_section]:gap-12",
              "[&.u-features-website-website-faqGroups_>_section]:pt-8",
              "[&.u-features-website-website-faqGroups_>_section]:[border-top:1px_solid_#d7e3e1]",
              "[&.u-features-website-website-faqGroups_>_section:first-child]:[border:0]",
              "[&.u-features-website-website-faqGroups_>_section:first-child]:pt-0",
              "[&.u-features-website-website-faqGroups_h2]:[font-size:clamp(1.4rem,_2.2vw,_1.85rem)]",
              "[&.u-features-website-website-faqGroups_h2]:[padding-top:18px]",
              "[&.u-features-website-website-faqGroups_h2]:[line-height:1.3]",
              "[&.u-features-website-website-faqGroups_.ui-faq-list]:[border-top:0]",
              "[&.u-features-website-website-faqGroups_.ui-faq-list]:min-w-0",
              "[&.u-features-website-website-faqGroups_details]:[border:1px_solid_#dce6e2]",
              "[&.u-features-website-website-faqGroups_details]:[border-radius:14px]",
              "[&.u-features-website-website-faqGroups_details]:px-6 [&.u-features-website-website-faqGroups_details]:mb-3",
              "[&.u-features-website-website-faqGroups_details]:[background:#fff]",
              "[&.u-features-website-website-faqGroups_details:last-child]:mb-0",
              "[&.u-features-website-website-faqGroups_details[open]]:[border-color:#aac7c0]",
              "[&.u-features-website-website-faqGroups_details[open]]:[background:var(--paper)]",
              "[&.u-features-website-website-faqGroups_.ui-faq-list_summary]:py-5",
              "[&.u-features-website-website-faqGroups_.ui-faq-list_summary]:[line-height:1.65]",
              "[&.u-features-website-website-faqGroups_summary]:flex [&.u-features-website-website-faqGroups_summary]:gap-5",
              "[&.u-features-website-website-faqGroups_summary]:justify-between",
              "[&.u-features-website-website-faqGroups_summary]:list-none",
              "[&.u-features-website-website-faqGroups_summary]:cursor-pointer",
              "[&.u-features-website-website-faqGroups_summary::-webkit-details-marker]:hidden",
              "[&.u-features-website-website-faqGroups_summary:focus-visible]:[outline:2px_solid_#087c7d]",
              "[&.u-features-website-website-faqGroups_summary:focus-visible]:[outline-offset:5px]",
              "[&.u-features-website-website-faqGroups_summary:focus-visible]:[border-radius:4px]",
              "[&.u-features-website-website-faqGroups_.ui-faq-list_summary_>_span]:[background:var(--paper)]",
              "[&.u-features-website-website-faqGroups_.ui-faq-list_summary_>_span]:[color:#08676b]",
              "[&.u-features-website-website-faqGroups_.ui-faq-list_details_>_p]:[line-height:1.85]",
              "[&.u-features-website-website-faqGroups_.ui-faq-list_details_>_p]:[color:#46606f]",
              "[&.u-features-website-website-faqGroups_details[open]_summary_>_span]:[transform:rotate(45deg)]",
              "[@media(hover:_hover)_and_(pointer:_fine)]:[&.u-features-website-website-faqGroups_summary:hover]:[color:#08676b]",
              "max-[1000px]:[&.u-features-website-website-faqGroups_>_section]:gap-x-8",
              "max-[900px]:[&.u-features-website-website-faqGroups_>_section]:[grid-template-columns:1fr]",
              "max-[900px]:[&.u-features-website-website-faqGroups_>_section]:gap-4",
              "max-[900px]:[&.u-features-website-website-faqGroups_h2]:mb-0",
              "max-[900px]:[&.u-features-website-website-faqGroups_h2]:pt-0",
              "max-[600px]:[&.u-features-website-website-faqGroups]:gap-7",
              "max-[600px]:[&.u-features-website-website-faqGroups_>_section]:pt-7",
              "max-[600px]:[&.u-features-website-website-faqGroups_details]:[padding-inline:18px]",
              "max-[600px]:[&.u-features-website-website-faqGroups_.ui-faq-list_details_>_p]:pr-0",
              "motion-reduce:[&.u-features-website-website-faqGroups_summary_>_span]:[transition:none]",
            )}
          >
            {[...new Set(websiteFaqs.map((item) => item.category))].map(
              (category) => (
                <section key={category}>
                  <h2>{category}</h2>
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
          <section
            className={cx(
              "ui-container [width:min(1184px,_calc(100%_-_64px))] mx-auto max-[800px]:[width:calc(100%_-_40px)]",
              "u-features-website-website-section [&.u-features-website-website-section]:py-16",
              "[&.u-features-website-website-section]:[scroll-margin-top:110px]",
              "[&.u-features-website-website-section_>_h2]:[max-width:900px]",
              "[&.u-features-website-website-section_>_h2]:[font-size:clamp(1.75rem,_2.8vw,_2.5rem)]",
              "[&.u-features-website-website-section_>_h2]:[line-height:1.2] [&.u-features-website-website-section_>_h2]:mb-4",
              "max-[600px]:[&.u-features-website-website-section]:py-11",
            )}
          >
            <ul
              className={cx(
                "u-features-website-website-serviceList [&.u-features-website-website-serviceList]:grid",
                "[&.u-features-website-website-serviceList]:[grid-template-columns:repeat(2,_minmax(0,_1fr))]",
                "[&.u-features-website-website-serviceList]:[gap:0_28px] [&.u-features-website-website-serviceList]:m-0",
                "[&.u-features-website-website-serviceList]:[padding:8px_24px]",
                "[&.u-features-website-website-serviceList]:list-none",
                "[&.u-features-website-website-serviceList]:[border-radius:18px]",
                "[&.u-features-website-website-serviceList]:[background:var(--paper)]",
                "[&.u-features-website-website-serviceList_li]:relative [&.u-features-website-website-serviceList_li]:flex",
                "[&.u-features-website-website-serviceList_li]:items-center",
                "[&.u-features-website-website-serviceList_li]:[padding:18px_0_18px_18px]",
                "[&.u-features-website-website-serviceList_li]:[border-bottom:1px_solid_#dfe7e4]",
                "[&.u-features-website-website-serviceList_li]:[font-size:1rem]",
                "[&.u-features-website-website-serviceList_li]:[line-height:1.65]",
                "[&.u-features-website-website-serviceList_li::before]:[content:'']",
                "[&.u-features-website-website-serviceList_li::before]:[width:5px]",
                "[&.u-features-website-website-serviceList_li::before]:[height:5px]",
                "[&.u-features-website-website-serviceList_li::before]:[background:#08676b]",
                "[&.u-features-website-website-serviceList_li::before]:[border-radius:50%]",
                "[&.u-features-website-website-serviceList_li::before]:absolute",
                "[&.u-features-website-website-serviceList_li::before]:[left:0]",
                "[&.u-features-website-website-serviceList_li::before]:[top:29px]",
                "[&.u-features-website-website-serviceList_li:last-child]:[border-bottom:0]",
                "[&.u-features-website-website-serviceList_li:nth-last-child(2):nth-child(odd)]:[border-bottom:0]",
                "max-[1000px]:[&.u-features-website-website-serviceList]:px-5",
                "max-[1000px]:[&.u-features-website-website-serviceList]:[gap:0_20px]",
                "max-[600px]:[&.u-features-website-website-serviceList]:[grid-template-columns:minmax(0,_1fr)]",
                "max-[600px]:[&.u-features-website-website-serviceList]:[padding:4px_20px]",
                "max-[600px]:[&.u-features-website-website-serviceList]:[border-radius:14px]",
                "max-[600px]:[&.u-features-website-website-serviceList_li]:py-4",
                "max-[600px]:[&.u-features-website-website-serviceList_li::before]:[top:27px]",
                "max-[600px]:[&.u-features-website-website-serviceList_li:nth-last-child(2):nth-child(odd)]:[border-bottom:1px_solid_#dfe7e4]",
              )}
            >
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
          <div
            className={cx(
              "ui-container [width:min(1184px,_calc(100%_-_64px))] mx-auto max-[800px]:[width:calc(100%_-_40px)]",
              "u-features-website-website-emptyState [&.u-features-website-website-emptyState]:p-8",
              "[&.u-features-website-website-emptyState]:[margin-block:40px_56px]",
              "[&.u-features-website-website-emptyState]:[max-width:1184px]",
              "[&.u-features-website-website-emptyState]:[border:1px_solid_#dbe5e1]",
              "[&.u-features-website-website-emptyState]:[border-radius:18px]",
              "[&.u-features-website-website-emptyState]:[background:var(--paper)]",
              "[&.u-features-website-website-emptyState_p]:[max-width:72ch]",
              "[&.u-features-website-website-emptyState_p]:[line-height:1.85]",
              "[&.u-features-website-website-emptyState_p:last-child]:mb-0",
              "[&.u-features-website-website-emptyState_a]:inline-flex",
              "[&.u-features-website-website-emptyState_a]:[min-height:44px]",
              "[&.u-features-website-website-emptyState_a]:items-center",
              "[&.u-features-website-website-emptyState_a]:[color:#08676b]",
              "[&.u-features-website-website-emptyState_a]:underline",
              "[&.u-features-website-website-emptyState_a]:[text-underline-offset:4px]",
              "max-[600px]:[&.u-features-website-website-emptyState]:p-6",
              "max-[600px]:[&.u-features-website-website-emptyState]:[margin-block:28px_40px]",
              "max-[600px]:[&.u-features-website-website-emptyState]:[border-radius:14px]",
            )}
          >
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
          <div
            className={cx(
              "ui-container [width:min(1184px,_calc(100%_-_64px))] mx-auto max-[800px]:[width:calc(100%_-_40px)]",
              "u-features-website-website-emptyState [&.u-features-website-website-emptyState]:p-8",
              "[&.u-features-website-website-emptyState]:[margin-block:40px_56px]",
              "[&.u-features-website-website-emptyState]:[max-width:1184px]",
              "[&.u-features-website-website-emptyState]:[border:1px_solid_#dbe5e1]",
              "[&.u-features-website-website-emptyState]:[border-radius:18px]",
              "[&.u-features-website-website-emptyState]:[background:var(--paper)]",
              "[&.u-features-website-website-emptyState_p]:[max-width:72ch]",
              "[&.u-features-website-website-emptyState_p]:[line-height:1.85]",
              "[&.u-features-website-website-emptyState_p:last-child]:mb-0",
              "[&.u-features-website-website-emptyState_a]:inline-flex",
              "[&.u-features-website-website-emptyState_a]:[min-height:44px]",
              "[&.u-features-website-website-emptyState_a]:items-center",
              "[&.u-features-website-website-emptyState_a]:[color:#08676b]",
              "[&.u-features-website-website-emptyState_a]:underline",
              "[&.u-features-website-website-emptyState_a]:[text-underline-offset:4px]",
              "max-[600px]:[&.u-features-website-website-emptyState]:p-6",
              "max-[600px]:[&.u-features-website-website-emptyState]:[margin-block:28px_40px]",
              "max-[600px]:[&.u-features-website-website-emptyState]:[border-radius:14px]",
            )}
          >
            <p>
              {page.path === "/refund-policy"
                ? "Please contact our team to confirm the payment, refund and cancellation terms applicable to your service before making a payment."
                : "Please contact our team for the terms and conditions applicable to your service."}
            </p>
            <Link href="/contact-us">Contact Us</Link>
          </div>
        )}
        {page.kind === "thank-you" && <ThankYou />}

        {page.kind === "about" && (
          <Testimonials
            id="about-testimonials"
            allowSampleFallback
            action={{ label: "View Success Stories", href: "/success-stories" }}
          />
        )}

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
