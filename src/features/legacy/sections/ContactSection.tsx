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
  intro?: {
    title: string;
    description: string;
  };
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
    <section
      className={cx(
        "ui-contact-section [background:#102e53] py-22 [border-top:1px_solid_var(--line)] max-[600px]:py-14 relative",
        "isolate overflow-hidden [&::before]:[content:''] [&::before]:[width:650px] [&::before]:[height:650px]",
        "[&::before]:absolute [&::before]:[border:1px_solid_#ffffff0a] [&::before]:[border-radius:50%]",
        "[&::before]:[left:-360px] [&::before]:[bottom:-400px] [&::before]:[z-index:-1]",
        "[&::before]:[box-shadow:0_0_0_80px_#ffffff03,_0_0_0_160px_#ffffff02]",
      )}
      id={id}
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
          <p
            className={cx(
              "ui-eyebrow [font-size:.8125rem] font-semibold [color:var(--accent)] [letter-spacing:.065em]",
              "[margin-bottom:22px]",
            )}
          >
            Good things start with a conversation
          </p>
          <h2>{intro?.title ?? contact.title}</h2>
          <p>{intro?.description ?? contact.description}</p>
          <div
            className={cx(
              "ui-contact-expectations grid gap-3 [margin-block:30px] [&_span]:flex [&_span]:items-center [&_span]:gap-3",
              "[&_span]:[color:#e2edfa] [&_span]:[font-size:.9375rem] [&_svg]:[width:18px] [&_svg]:[height:18px]",
              "[&_svg]:[color:#a9d0ff]",
            )}
          >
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
          <div className={cx("ui-form-heading mb-5")}>
            <h3>{contact.formTitle}</h3>
          </div>
          {preview ? (
            <p
              className={cx(
                "ui-notice p-4 [border-radius:6px] [font-size:.9375rem] [background:#edf5ff] [color:var(--ink)]",
              )}
            >
              The enquiry form appears here on the live website.
            </p>
          ) : fromQuery ? (
            <Suspense fallback={<p role="status">Loading enquiry form…</p>}>
              <LeadFormFromQuery />
            </Suspense>
          ) : (
            <LeadForm context={context} />
          )}
          <p
            className={cx(
              "ui-privacy-note [margin:12px_0_0] [font-size:.8125rem] [line-height:1.5] mt-3 [&_a]:underline",
              "[&_a]:[text-underline-offset:3px]",
            )}
          >
            {contact.privacyText} <Link href="/privacy">Privacy notice</Link>
          </p>
        </div>
      </div>
    </section>
  );
}
