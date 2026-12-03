import { cx } from "@/lib/class-names";
import Link from "next/link";
import { ButtonLink } from "@/components/ui/Button";
import SiteImage from "@/components/media/SiteImage";
import { homepage } from "@/content/homepage";
export function AboutSection() {
  return (
    <section
      className={cx(
        "ui-container [width:min(1184px,_calc(100%_-_64px))] mx-auto max-[800px]:[width:calc(100%_-_40px)]",
        "u-features-home-brief-home-section [&.u-features-home-brief-home-section]:py-24",
        "[&.u-features-home-brief-home-section]:[scroll-margin-top:112px]",
        "max-[800px]:[&.u-features-home-brief-home-section]:py-18",
        "max-[600px]:[&.u-features-home-brief-home-section]:py-14",
        "u-features-home-brief-home-about [&.u-features-home-brief-home-about]:grid",
        "[&.u-features-home-brief-home-about]:[grid-template-columns:minmax(0,_.95fr)_minmax(0,_1.2fr)]",
        "[&.u-features-home-brief-home-about]:items-start [&.u-features-home-brief-home-about]:gap-24",
        "[&.u-features-home-brief-home-about_h2]:[max-width:460px] [&.u-features-home-brief-home-about_h2]:mb-0",
        "[&.u-features-home-brief-home-about_p:not(.u-features-home-brief-home-eyebrow)]:[line-height:1.85]",
        "[&.u-features-home-brief-home-about_p:not(.u-features-home-brief-home-eyebrow)]:mb-5",
        "max-[1100px]:[&.u-features-home-brief-home-about]:gap-12",
        "max-[800px]:[&.u-features-home-brief-home-about]:[grid-template-columns:minmax(0,_1fr)]",
        "max-[800px]:[&.u-features-home-brief-home-about]:gap-8",
        "max-[800px]:[&.u-features-home-brief-home-about_h2]:[max-width:600px]",
        "max-[600px]:[&.u-features-home-brief-home-about]:gap-7",
      )}
      aria-labelledby="home-about-title"
    >
      <div>
        <p
          className={cx(
            "u-features-home-brief-home-eyebrow [&.u-features-home-brief-home-eyebrow]:[color:#08676b]",
            "[&.u-features-home-brief-home-eyebrow]:[font-size:.875rem] [&.u-features-home-brief-home-eyebrow]:font-semibold",
            "[&.u-features-home-brief-home-eyebrow]:[margin-bottom:18px]",
            "max-[600px]:[&.u-features-home-brief-home-eyebrow]:[font-size:.8125rem]",
            "max-[600px]:[&.u-features-home-brief-home-eyebrow]:mb-4",
          )}
        >
          About Eduvision Enterprises
        </p>
        <h2 id="home-about-title">{homepage.about.title}</h2>
      </div>
      <div>
        {homepage.about.paragraphs.map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
        <Link
          className={cx(
            "u-features-home-brief-home-textLink [&.u-features-home-brief-home-textLink]:inline-flex",
            "[&.u-features-home-brief-home-textLink]:items-center [&.u-features-home-brief-home-textLink]:[min-height:44px]",
            "[&.u-features-home-brief-home-textLink]:[color:#08676b]",
            "[&.u-features-home-brief-home-textLink]:[font-size:.9375rem]",
            "[&.u-features-home-brief-home-textLink]:font-semibold [&.u-features-home-brief-home-textLink]:underline",
            "[&.u-features-home-brief-home-textLink]:[text-decoration-color:#94bfbc]",
            "[&.u-features-home-brief-home-textLink]:[text-underline-offset:6px]",
            "[&.u-features-home-brief-home-textLink]:[transition:color_180ms,_text-decoration-color_180ms]",
            "[&.u-features-home-brief-home-textLink:hover]:[color:#075a60]",
            "[&.u-features-home-brief-home-textLink:hover]:[text-decoration-color:currentColor]",
            "motion-reduce:[&.u-features-home-brief-home-textLink]:[transition:none]",
          )}
          href="/about-us"
        >
          {homepage.about.cta}
        </Link>
      </div>
    </section>
  );
}
export function WhyChooseSection() {
  return (
    <section
      className={cx(
        "ui-container [width:min(1184px,_calc(100%_-_64px))] mx-auto max-[800px]:[width:calc(100%_-_40px)]",
        "u-features-home-brief-home-section [&.u-features-home-brief-home-section]:py-24",
        "[&.u-features-home-brief-home-section]:[scroll-margin-top:112px]",
        "max-[800px]:[&.u-features-home-brief-home-section]:py-18",
        "max-[600px]:[&.u-features-home-brief-home-section]:py-14",
        "u-features-home-brief-home-why [&.u-features-home-brief-home-why]:grid",
        "[&.u-features-home-brief-home-why]:[grid-template-columns:minmax(0,_.8fr)_minmax(0,_1.2fr)]",
        "[&.u-features-home-brief-home-why]:gap-24 [&.u-features-home-brief-home-why]:items-start",
        "max-[1100px]:[&.u-features-home-brief-home-why]:gap-12",
        "max-[800px]:[&.u-features-home-brief-home-why]:[grid-template-columns:minmax(0,_1fr)]",
        "max-[800px]:[&.u-features-home-brief-home-why]:gap-8 max-[600px]:[&.u-features-home-brief-home-why]:gap-7",
      )}
      aria-labelledby="home-why-title"
    >
      <div
        className={cx(
          "u-features-home-brief-home-whyHeading [&.u-features-home-brief-home-whyHeading]:sticky",
          "[&.u-features-home-brief-home-whyHeading]:[top:128px]",
          "[&.u-features-home-brief-home-whyHeading_h2]:[max-width:380px]",
          "[&.u-features-home-brief-home-whyHeading_h2]:mb-0",
          "max-[800px]:[&.u-features-home-brief-home-whyHeading_h2]:[max-width:600px]",
          "max-[800px]:[&.u-features-home-brief-home-whyHeading]:static",
        )}
      >
        <p
          className={cx(
            "u-features-home-brief-home-eyebrow [&.u-features-home-brief-home-eyebrow]:[color:#08676b]",
            "[&.u-features-home-brief-home-eyebrow]:[font-size:.875rem] [&.u-features-home-brief-home-eyebrow]:font-semibold",
            "[&.u-features-home-brief-home-eyebrow]:[margin-bottom:18px]",
            "max-[600px]:[&.u-features-home-brief-home-eyebrow]:[font-size:.8125rem]",
            "max-[600px]:[&.u-features-home-brief-home-eyebrow]:mb-4",
          )}
        >
          Why Choose Eduvision Enterprises?
        </p>
        <h2 id="home-why-title">{homepage.why.title}</h2>
      </div>
      <div
        className={cx(
          "u-features-home-brief-home-values [&.u-features-home-brief-home-values]:grid",
          "[&.u-features-home-brief-home-values]:gap-0 [&.u-features-home-brief-home-values_article]:[padding-block:26px]",
          "[&.u-features-home-brief-home-values_article]:[border-bottom:1px_solid_#dce5e3]",
          "[&.u-features-home-brief-home-values_article:first-child]:pt-0",
          "[&.u-features-home-brief-home-values_article:last-child]:pb-0",
          "[&.u-features-home-brief-home-values_article:last-child]:[border-bottom:0]",
          "[&.u-features-home-brief-home-values_h3]:[font-size:1.25rem]",
          "[&.u-features-home-brief-home-values_h3]:[margin-bottom:10px] [&.u-features-home-brief-home-values_p]:m-0",
          "[&.u-features-home-brief-home-values_p]:[line-height:1.8]",
          "max-[800px]:[&.u-features-home-brief-home-values]:[grid-template-columns:repeat(2,_minmax(0,_1fr))]",
          "max-[800px]:[&.u-features-home-brief-home-values]:[gap:28px_32px]",
          "max-[800px]:[&.u-features-home-brief-home-values_article]:[padding:24px_0_0]",
          "max-[800px]:[&.u-features-home-brief-home-values_article]:[border:0]",
          "max-[800px]:[&.u-features-home-brief-home-values_article]:[border-top:1px_solid_#dce5e3]",
          "max-[800px]:[&.u-features-home-brief-home-values_article:first-child]:[padding:24px_0_0]",
          "max-[800px]:[&.u-features-home-brief-home-values_article:first-child]:[border:0]",
          "max-[800px]:[&.u-features-home-brief-home-values_article:first-child]:[border-top:1px_solid_#dce5e3]",
          "max-[800px]:[&.u-features-home-brief-home-values_article:last-child]:[grid-column:1_/_-1]",
          "max-[600px]:[&.u-features-home-brief-home-values]:[grid-template-columns:minmax(0,_1fr)]",
        )}
      >
        {homepage.why.items.map((item) => (
          <article key={item.title}>
            <h3>{item.title}</h3>
            <p>{item.description}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
export function JourneySection() {
  return (
    <section
      className={cx(
        "ui-container [width:min(1184px,_calc(100%_-_64px))] mx-auto max-[800px]:[width:calc(100%_-_40px)]",
        "u-features-home-brief-home-process [&.u-features-home-brief-home-process]:[background:#102e42]",
        "[&.u-features-home-brief-home-process]:[color:#fff] [&.u-features-home-brief-home-process]:[border-radius:24px]",
        "[&.u-features-home-brief-home-process]:[scroll-margin-top:112px]",
        "[&.u-features-home-brief-home-process_.u-features-home-brief-home-eyebrow]:[color:#b6dfd7]",
        "[&.u-features-home-brief-home-process_h2]:mb-0",
        "max-[600px]:[&.u-features-home-brief-home-process]:[border-radius:16px]",
      )}
      aria-labelledby="home-process-title"
    >
      <div
        className={cx(
          "u-features-home-brief-home-processInner [&.u-features-home-brief-home-processInner]:[padding:56px_48px]",
          "max-[1100px]:[&.u-features-home-brief-home-processInner]:[padding:48px_32px]",
          "max-[600px]:[&.u-features-home-brief-home-processInner]:[padding:32px_24px]",
        )}
      >
        <p
          className={cx(
            "u-features-home-brief-home-eyebrow [&.u-features-home-brief-home-eyebrow]:[color:#08676b]",
            "[&.u-features-home-brief-home-eyebrow]:[font-size:.875rem] [&.u-features-home-brief-home-eyebrow]:font-semibold",
            "[&.u-features-home-brief-home-eyebrow]:[margin-bottom:18px]",
            "max-[600px]:[&.u-features-home-brief-home-eyebrow]:[font-size:.8125rem]",
            "max-[600px]:[&.u-features-home-brief-home-eyebrow]:mb-4",
          )}
        >
          How We Work
        </p>
        <h2 id="home-process-title">{homepage.process.title}</h2>
        <ol
          className={cx(
            "u-features-home-brief-home-steps [&.u-features-home-brief-home-steps]:grid",
            "[&.u-features-home-brief-home-steps]:[grid-template-columns:repeat(5,_minmax(0,_1fr))]",
            "[&.u-features-home-brief-home-steps]:[gap:26px] [&.u-features-home-brief-home-steps]:list-none",
            "[&.u-features-home-brief-home-steps]:p-0 [&.u-features-home-brief-home-steps]:[margin:40px_0_0]",
            "[&.u-features-home-brief-home-steps_li]:pt-5",
            "[&.u-features-home-brief-home-steps_li]:[border-top:1px_solid_#ffffff35]",
            "[&.u-features-home-brief-home-steps_h3]:[font-size:1.125rem] [&.u-features-home-brief-home-steps_h3]:mb-3",
            "[&.u-features-home-brief-home-steps_p]:[color:#d1e0e7]",
            "[&.u-features-home-brief-home-steps_p]:[font-size:.9375rem]",
            "[&.u-features-home-brief-home-steps_p]:[line-height:1.75] [&.u-features-home-brief-home-steps_p]:m-0",
            "max-[1100px]:[&.u-features-home-brief-home-steps]:gap-5",
            "max-[900px]:[&.u-features-home-brief-home-steps]:[grid-template-columns:repeat(3,_minmax(0,_1fr))]",
            "max-[900px]:[&.u-features-home-brief-home-steps]:[gap:32px_24px]",
            "max-[600px]:[&.u-features-home-brief-home-steps]:[grid-template-columns:minmax(0,_1fr)]",
            "max-[600px]:[&.u-features-home-brief-home-steps]:mt-7 max-[600px]:[&.u-features-home-brief-home-steps]:gap-6",
            "max-[600px]:[&.u-features-home-brief-home-steps_li]:grid",
            "max-[600px]:[&.u-features-home-brief-home-steps_li]:[grid-template-columns:2rem_minmax(0,_1fr)]",
            "max-[600px]:[&.u-features-home-brief-home-steps_li]:gap-x-4",
            "max-[600px]:[&.u-features-home-brief-home-steps_li]:pt-6",
            "max-[600px]:[&.u-features-home-brief-home-steps_p]:[grid-column:2]",
          )}
        >
          {homepage.process.steps.map((step, index) => (
            <li key={step.title}>
              <span
                className={cx(
                  "u-features-home-brief-home-stepNumber [&.u-features-home-brief-home-stepNumber]:block",
                  "[&.u-features-home-brief-home-stepNumber]:[color:#aedbd2]",
                  "[&.u-features-home-brief-home-stepNumber]:[font-size:1.625rem]",
                  "[&.u-features-home-brief-home-stepNumber]:font-normal",
                  "[&.u-features-home-brief-home-stepNumber]:[line-height:1.2]",
                  "[&.u-features-home-brief-home-stepNumber]:[letter-spacing:-.04em]",
                  "[&.u-features-home-brief-home-stepNumber]:mb-6",
                  "max-[600px]:[&.u-features-home-brief-home-stepNumber]:[grid-row:1_/_3]",
                  "max-[600px]:[&.u-features-home-brief-home-stepNumber]:[font-size:1.25rem]",
                  "max-[600px]:[&.u-features-home-brief-home-stepNumber]:m-0",
                )}
                aria-hidden="true"
              >
                {String(index + 1).padStart(2, "0")}
              </span>
              <h3>{step.title}</h3>
              <p>{step.description}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
export function OutreachSection() {
  return (
    <section
      className={cx(
        "ui-container [width:min(1184px,_calc(100%_-_64px))] mx-auto max-[800px]:[width:calc(100%_-_40px)]",
        "u-features-home-brief-home-section [&.u-features-home-brief-home-section]:py-24",
        "[&.u-features-home-brief-home-section]:[scroll-margin-top:112px]",
        "max-[800px]:[&.u-features-home-brief-home-section]:py-18",
        "max-[600px]:[&.u-features-home-brief-home-section]:py-14",
        "u-features-home-brief-home-outreach",
        "[&.u-features-home-brief-home-outreach_p:not(.u-features-home-brief-home-eyebrow)]:[line-height:1.85]",
        "[&.u-features-home-brief-home-outreach_p:not(.u-features-home-brief-home-eyebrow)]:mb-5",
        "[&.u-features-home-brief-home-outreach]:grid",
        "[&.u-features-home-brief-home-outreach]:[grid-template-columns:minmax(0,_1fr)_minmax(0,_1fr)]",
        "[&.u-features-home-brief-home-outreach]:items-center [&.u-features-home-brief-home-outreach]:gap-20",
        "[&.u-features-home-brief-home-outreach_h2]:[max-width:480px] [&.u-features-home-brief-home-outreach_h2]:mb-6",
        "[&.u-features-home-brief-home-outreach_a]:mt-2 [&.u-features-home-brief-home-outreach_a]:[border-radius:8px]",
        "max-[1100px]:[&.u-features-home-brief-home-outreach]:gap-12",
        "max-[800px]:[&.u-features-home-brief-home-outreach]:[grid-template-columns:minmax(0,_1fr)]",
        "max-[800px]:[&.u-features-home-brief-home-outreach]:gap-8",
        "max-[600px]:[&.u-features-home-brief-home-outreach]:gap-7",
        "max-[600px]:[&.u-features-home-brief-home-outreach_a]:w-full",
      )}
      aria-labelledby="home-outreach-title"
    >
      <div
        className={cx(
          "u-features-home-brief-home-outreachImage [&.u-features-home-brief-home-outreachImage]:relative",
          "[&.u-features-home-brief-home-outreachImage]:[min-height:460px]",
          "[&.u-features-home-brief-home-outreachImage]:[align-self:stretch]",
          "[&.u-features-home-brief-home-outreachImage]:overflow-hidden",
          "[&.u-features-home-brief-home-outreachImage]:[border-radius:20px]",
          "[&.u-features-home-brief-home-outreachImage]:[background:var(--paper)]",
          "[&.u-features-home-brief-home-outreachImage_img]:object-cover",
          "[&.u-features-home-brief-home-outreachImage_img]:[object-position:50%_72%]",
          "max-[800px]:[&.u-features-home-brief-home-outreachImage]:[min-height:0]",
          "max-[800px]:[&.u-features-home-brief-home-outreachImage]:[height:380px]",
          "max-[600px]:[&.u-features-home-brief-home-outreachImage]:[height:300px]",
          "max-[600px]:[&.u-features-home-brief-home-outreachImage]:[border-radius:16px]",
        )}
      >
        <SiteImage
          src="/images/study-india.webp"
          alt="Students spending time together on campus"
          fill
          sizes="(max-width: 800px) 90vw, 540px"
        />
      </div>
      <div>
        <p
          className={cx(
            "u-features-home-brief-home-eyebrow [&.u-features-home-brief-home-eyebrow]:[color:#08676b]",
            "[&.u-features-home-brief-home-eyebrow]:[font-size:.875rem] [&.u-features-home-brief-home-eyebrow]:font-semibold",
            "[&.u-features-home-brief-home-eyebrow]:[margin-bottom:18px]",
            "max-[600px]:[&.u-features-home-brief-home-eyebrow]:[font-size:.8125rem]",
            "max-[600px]:[&.u-features-home-brief-home-eyebrow]:mb-4",
          )}
        >
          School & Student Outreach
        </p>
        <h2 id="home-outreach-title">{homepage.outreach.title}</h2>
        {homepage.outreach.paragraphs.map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
        <ButtonLink href="/school-student-outreach">
          {homepage.outreach.cta}
        </ButtonLink>
      </div>
    </section>
  );
}
export function FinalSection() {
  return (
    <section
      className={cx(
        "u-features-home-brief-home-final [&.u-features-home-brief-home-final]:py-18",
        "[&.u-features-home-brief-home-final]:[background:var(--paper)]",
        "[&.u-features-home-brief-home-final]:[scroll-margin-top:112px]",
        "[&.u-features-home-brief-home-final_>_.ui-container]:grid",
        "[&.u-features-home-brief-home-final_>_.ui-container]:[grid-template-columns:minmax(0,_1fr)_auto]",
        "[&.u-features-home-brief-home-final_>_.ui-container]:gap-x-18",
        "[&.u-features-home-brief-home-final_>_.ui-container]:items-center",
        "[&.u-features-home-brief-home-final_h2]:[max-width:700px] [&.u-features-home-brief-home-final_h2]:m-0",
        "[&.u-features-home-brief-home-final_p]:[max-width:700px]",
        "[&.u-features-home-brief-home-final_p]:[margin:20px_0_0] [&.u-features-home-brief-home-final_p]:[color:#405e63]",
        "[&.u-features-home-brief-home-final_p]:[line-height:1.8] [&.u-features-home-brief-home-final_a]:[grid-column:2]",
        "[&.u-features-home-brief-home-final_a]:[grid-row:1_/_3]",
        "[&.u-features-home-brief-home-final_a]:[border-radius:8px]",
        "[&.u-features-home-brief-home-final_a]:[background:#123158] [&.u-features-home-brief-home-final_a]:[color:#fff]",
        "[&.u-features-home-brief-home-final_a:hover]:[background:#08676b]",
        "max-[800px]:[&.u-features-home-brief-home-final]:py-16",
        "max-[800px]:[&.u-features-home-brief-home-final_>_.ui-container]:[grid-template-columns:minmax(0,_1fr)]",
        "max-[800px]:[&.u-features-home-brief-home-final_>_.ui-container]:gap-0",
        "max-[800px]:[&.u-features-home-brief-home-final_a]:[grid-column:1]",
        "max-[800px]:[&.u-features-home-brief-home-final_a]:[grid-row:auto]",
        "max-[800px]:[&.u-features-home-brief-home-final_a]:[justify-self:start]",
        "max-[800px]:[&.u-features-home-brief-home-final_a]:mt-7 max-[600px]:[&.u-features-home-brief-home-final]:py-12",
      )}
      id="book"
      aria-labelledby="home-final-title"
    >
      <div
        className={cx(
          "ui-container [width:min(1184px,_calc(100%_-_64px))] mx-auto max-[800px]:[width:calc(100%_-_40px)]",
        )}
      >
        <h2 id="home-final-title">{homepage.final.title}</h2>
        <p>{homepage.final.description}</p>
        <ButtonLink href="/contact-us" variant="light">
          {homepage.final.cta}
        </ButtonLink>
      </div>
    </section>
  );
}
