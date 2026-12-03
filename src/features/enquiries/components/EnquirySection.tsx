import { cx } from "@/lib/class-names";
import { Suspense } from "react";
import Link from "next/link";
import LeadFormFromQuery from "./LeadFormFromQuery";
import type { LeadContext } from "../types";
import { homepage } from "@/content/homepage";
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
    <section
      className={cx(
        "ui-contact-section [background:#102e53] py-22 [border-top:1px_solid_var(--line)] max-[600px]:py-14 relative",
        "isolate overflow-hidden [&::before]:[content:''] [&::before]:[width:650px] [&::before]:[height:650px]",
        "[&::before]:absolute [&::before]:[border:1px_solid_#ffffff0a] [&::before]:[border-radius:50%]",
        "[&::before]:[left:-360px] [&::before]:[bottom:-400px] [&::before]:[z-index:-1]",
        "[&::before]:[box-shadow:0_0_0_80px_#ffffff03,_0_0_0_160px_#ffffff02]",
        "u-features-enquiries-enquirysection-section",
        "[&.u-features-enquiries-enquirysection-section.ui-contact-section]:py-14",
        "[&.u-features-enquiries-enquirysection-section.ui-contact-section]:[border:0]",
        "[&.u-features-enquiries-enquirysection-section.ui-contact-section]:[background:#fff]",
        "[&.u-features-enquiries-enquirysection-section.ui-contact-section]:[scroll-margin-top:100px]",
        "[&.u-features-enquiries-enquirysection-section_.ui-contact-grid]:[grid-template-columns:minmax(0,_1fr)_minmax(0,_548px)]",
        "[&.u-features-enquiries-enquirysection-section_.ui-contact-grid]:gap-0",
        "[&.u-features-enquiries-enquirysection-section_.ui-contact-grid]:p-0",
        "[&.u-features-enquiries-enquirysection-section_.ui-contact-grid]:[border-radius:24px]",
        "[&.u-features-enquiries-enquirysection-section_.ui-contact-grid]:overflow-hidden",
        "[&.u-features-enquiries-enquirysection-section_.ui-contact-grid]:[background:var(--paper)]",
        "[&.u-features-enquiries-enquirysection-section_.ui-contact-copy]:flex",
        "[&.u-features-enquiries-enquirysection-section_.ui-contact-copy]:flex-col",
        "[&.u-features-enquiries-enquirysection-section_.ui-contact-copy]:justify-center",
        "[&.u-features-enquiries-enquirysection-section_.ui-contact-copy]:[align-self:stretch]",
        "[&.u-features-enquiries-enquirysection-section_.ui-contact-copy]:p-10",
        "[&.u-features-enquiries-enquirysection-section_.ui-contact-copy]:[background:#102e42]",
        "[&.u-features-enquiries-enquirysection-section_.ui-contact-copy_h2]:[font-size:clamp(1.875rem,_3vw,_2.625rem)]",
        "[&.u-features-enquiries-enquirysection-section_.ui-contact-copy_h2]:[max-width:440px]",
        "[&.u-features-enquiries-enquirysection-section_.ui-contact-copy_h2]:[line-height:1.18]",
        "[&.u-features-enquiries-enquirysection-section_.ui-contact-copy_h2]:mb-5",
        "[&.u-features-enquiries-enquirysection-section_.ui-contact-copy_h2]:text-pretty",
        "[&.u-features-enquiries-enquirysection-section_.ui-contact-copy_>_p]:[max-width:400px]",
        "[&.u-features-enquiries-enquirysection-section_.ui-contact-copy_>_p]:[font-size:1rem]",
        "[&.u-features-enquiries-enquirysection-section_.ui-contact-copy_>_p]:font-normal",
        "[&.u-features-enquiries-enquirysection-section_.ui-contact-copy_>_p]:[line-height:1.8]",
        "[&.u-features-enquiries-enquirysection-section_.ui-contact-copy_>_p]:mb-0",
        "[&.u-features-enquiries-enquirysection-section_.ui-contact-copy_>_p]:[color:#d5e5ed]",
        "[&.u-features-enquiries-enquirysection-section_.ui-book-form-wrap]:w-full",
        "[&.u-features-enquiries-enquirysection-section_.ui-book-form-wrap]:[max-width:548px]",
        "[&.u-features-enquiries-enquirysection-section_.ui-book-form-wrap]:p-8",
        "[&.u-features-enquiries-enquirysection-section_.ui-book-form-wrap]:[border-radius:0]",
        "[&.u-features-enquiries-enquirysection-section_.ui-book-form-wrap]:[background:var(--paper)]",
        "[&.u-features-enquiries-enquirysection-section_.ui-book-form-wrap]:[box-shadow:none]",
        "[&.u-features-enquiries-enquirysection-section_.ui-lead-form]:[grid-template-columns:repeat(2,_minmax(0,_1fr))]",
        "[&.u-features-enquiries-enquirysection-section_.ui-lead-form]:gap-4",
        "[&.u-features-enquiries-enquirysection-section_.ui-book-form-wrap_input]:[background-color:#fff]",
        "[&.u-features-enquiries-enquirysection-section_.ui-book-form-wrap_input]:[border-color:#cbd9df]",
        "[&.u-features-enquiries-enquirysection-section_.ui-book-form-wrap_input]:[font-size:1rem]",
        "[&.u-features-enquiries-enquirysection-section_.ui-book-form-wrap_select]:[background-color:#fff]",
        "[&.u-features-enquiries-enquirysection-section_.ui-book-form-wrap_select]:[border-color:#cbd9df]",
        "[&.u-features-enquiries-enquirysection-section_.ui-book-form-wrap_select]:[font-size:1rem]",
        "[&.u-features-enquiries-enquirysection-section_.ui-book-form-wrap_textarea]:[background-color:#fff]",
        "[&.u-features-enquiries-enquirysection-section_.ui-book-form-wrap_textarea]:[border-color:#cbd9df]",
        "[&.u-features-enquiries-enquirysection-section_.ui-book-form-wrap_textarea]:[font-size:1rem]",
        "[&.u-features-enquiries-enquirysection-section_.ui-book-form-wrap_input:hover]:[border-color:#819fa5]",
        "[&.u-features-enquiries-enquirysection-section_.ui-book-form-wrap_select:hover]:[border-color:#819fa5]",
        "[&.u-features-enquiries-enquirysection-section_.ui-book-form-wrap_textarea:hover]:[border-color:#819fa5]",
        "[&.u-features-enquiries-enquirysection-section_.ui-privacy-note]:[color:#526b7c]",
        "[&.u-features-enquiries-enquirysection-section_.ui-privacy-note]:[font-size:.875rem]",
        "max-[1000px]:[&.u-features-enquiries-enquirysection-section_.ui-contact-grid]:[max-width:720px]",
        "max-[1000px]:[&.u-features-enquiries-enquirysection-section_.ui-contact-grid]:[grid-template-columns:minmax(0,_1fr)]",
        "max-[1000px]:[&.u-features-enquiries-enquirysection-section_.ui-contact-copy]:p-7",
        "max-[1000px]:[&.u-features-enquiries-enquirysection-section_.ui-contact-copy_h2]:[max-width:600px]",
        "max-[1000px]:[&.u-features-enquiries-enquirysection-section_.ui-contact-copy_>_p]:[max-width:600px]",
        "max-[1000px]:[&.u-features-enquiries-enquirysection-section_.ui-book-form-wrap]:max-w-none",
        "max-[600px]:[&.u-features-enquiries-enquirysection-section.ui-contact-section]:py-10",
        "max-[600px]:[&.u-features-enquiries-enquirysection-section_.ui-contact-grid]:[border-radius:20px]",
        "max-[600px]:[&.u-features-enquiries-enquirysection-section_.ui-contact-copy]:p-6",
        "max-[600px]:[&.u-features-enquiries-enquirysection-section_.ui-book-form-wrap]:p-6",
        "max-[600px]:[&.u-features-enquiries-enquirysection-section_.ui-lead-form]:[grid-template-columns:minmax(0,_1fr)]",
      )}
      id="book"
    >
      <div
        className={cx(
          "ui-container [width:min(1184px,_calc(100%_-_64px))] mx-auto max-[800px]:[width:calc(100%_-_40px)]",
          "ui-contact-grid grid [grid-template-columns:minmax(0,_1fr)_minmax(0,_500px)] gap-20 items-center",
          "max-[800px]:[grid-template-columns:1fr] max-[800px]:gap-10 max-[800px]:[max-width:600px]",
          "max-[600px]:[grid-template-columns:1fr] max-[1050px]:gap-9",
          "max-[1050px]:[grid-template-columns:minmax(0,_.8fr)_minmax(0,_1.2fr)]",
        )}
      >
        <div
          className={cx(
            "ui-contact-copy [color:white] [&_p]:[color:#d5e5fa] [&_.ui-eyebrow]:[color:#b9d7ff]",
            "[&_.ui-text-link]:[color:white] [&_h2]:[max-width:500px] [&_>_p:not(.ui-eyebrow)]:[max-width:460px]",
            "[&_>_p:not(.ui-eyebrow)]:mb-6 [&_a]:[overflow-wrap:anywhere] max-[800px]:text-left max-[800px]:[&_h2]:mx-0",
            "max-[800px]:[&_>_p:not(.ui-eyebrow)]:mx-0 max-[600px]:pt-0 [&_.ui-eyebrow]:[font-size:.875rem]",
            "[&_.ui-eyebrow]:[letter-spacing:.04em] [&_h2]:[font-size:clamp(2.3rem,_4vw,_3.75rem)] [&_h2]:[line-height:1.12]",
            "max-[600px]:[&_h2]:[max-width:350px]",
          )}
        >
          <h2>{title}</h2>
          <p>{description}</p>
        </div>
        <div
          className={cx(
            "ui-book-form-wrap w-full [max-width:500px] min-w-0 [justify-self:end] [background:white] [border:0]",
            "[border-radius:12px] p-7 [box-shadow:none] [&_h3]:[font-size:1.125rem] [&_h3]:[margin-bottom:18px]",
            "[&_.ui-field]:[gap:6px] [&_.ui-field_label]:[font-size:.875rem] [&_.ui-field_label]:[line-height:1.4]",
            "[&_input]:[min-height:44px] [&_input]:[padding:9px_12px] [&_input]:[line-height:1.5]",
            "[&_select]:[min-height:44px] [&_select]:[padding:9px_12px] [&_select]:[line-height:1.5]",
            "[&_.ui-submit-button]:[min-height:44px] [&_.ui-submit-button]:[padding-block:10px] [&_.ui-form-feedback]:m-0",
            "[&_.ui-form-feedback]:[padding:10px_12px] [&_.ui-form-feedback]:[font-size:.875rem]",
            "[&_.ui-form-feedback]:[line-height:1.5] [&_.ui-form-feedback]:[overflow-wrap:anywhere]",
            "max-[800px]:[justify-self:center] max-[420px]:p-5 max-[420px]:[&_.ui-lead-form]:[grid-template-columns:1fr]",
            "[container-type:inline-size] [&_.ui-form-heading_h3]:[font-size:1.25rem]",
            "[&_.ui-form-heading_h3]:[line-height:1.4] [&_.ui-form-heading_h3]:m-0",
            "[&_.ui-lead-form]:[grid-template-columns:repeat(2,_minmax(0,_1fr))] [&_.ui-lead-form]:[gap:14px_16px]",
            "[&_input]:[border:1px_solid_#d2ddeb] [&_input]:[background-color:var(--paper)] [&_input]:[border-radius:6px]",
            "[&_input]:[box-shadow:none] [&_select]:[border:1px_solid_#d2ddeb] [&_select]:[background-color:var(--paper)]",
            "[&_select]:[border-radius:6px] [&_select]:[box-shadow:none] [&_textarea]:[border:1px_solid_#d2ddeb]",
            "[&_textarea]:[background-color:var(--paper)] [&_textarea]:[border-radius:6px] [&_textarea]:[min-height:76px]",
            "[&_textarea]:[padding:9px_12px] [&_textarea]:[line-height:1.5] [&_textarea]:[box-shadow:none]",
            "[&_input:focus-visible]:[background-color:white] [&_input:focus-visible]:[outline:2px_solid_var(--accent)]",
            "[&_input:focus-visible]:[outline-offset:0] [&_select:focus-visible]:[background-color:white]",
            "[&_select:focus-visible]:[outline:2px_solid_var(--accent)] [&_select:focus-visible]:[outline-offset:0]",
            "[&_textarea:focus-visible]:[background-color:white]",
            "[&_textarea:focus-visible]:[outline:2px_solid_var(--accent)] [&_textarea:focus-visible]:[outline-offset:0]",
            "[&_textarea]:[height:76px] [&_textarea]:[max-height:240px] [&_select]:appearance-none",
            "[&_select]:[background-image:url(/icons/chevron-down.svg)] [&_select]:[background-repeat:no-repeat]",
            "[&_select]:[background-position:right_12px_center] [&_select]:[padding-right:38px]",
            "[&_select]:[text-overflow:ellipsis] [&_.ui-submit-button]:[font-size:.9375rem]",
            "[&_.ui-submit-button]:[border-radius:6px] [&_.ui-form-offline]:p-0 [&_.ui-form-offline]:[border:0]",
            "[&_.ui-form-offline]:[background:transparent] [&_.ui-form-offline]:[color:var(--muted)]",
            "[@container(max-width:_360px)]:[&_.ui-lead-form]:[grid-template-columns:1fr] max-[800px]:max-w-none",
            "max-[800px]:p-7 max-[600px]:p-5 max-[600px]:[&_.ui-form-heading_h3]:[font-size:1.125rem]",
          )}
        >
          {title !== "Enquire Now" && (
            <div className={cx("ui-form-heading mb-5")}>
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
          <p
            className={cx(
              "ui-privacy-note [margin:12px_0_0] [font-size:.8125rem] [line-height:1.5] mt-3 [&_a]:underline",
              "[&_a]:[text-underline-offset:3px]",
            )}
          >
            We use your details to respond to your enquiry.{" "}
            <Link href="/privacy-policy">Privacy Policy</Link>
          </p>
        </div>
      </div>
    </section>
  );
}
