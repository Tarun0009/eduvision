"use client";

import { Suspense } from "react";
import Link from "next/link";
import { useSiteContent } from "@/components/providers/ContentProvider";
import { cx } from "@/lib/class-names";
import type { LeadContext } from "../types";
import LeadFormFromQuery from "./LeadFormFromQuery";

type Props = { description?: string; context?: LeadContext };

export default function EnquiryFormPanel({ description, context }: Props) {
  const { contact } = useSiteContent();
  return (
    <section
      id="book"
      aria-labelledby="contact-form-title"
      className="h-full scroll-mt-28 bg-white p-8 xl:p-10 max-[600px]:px-4 max-[600px]:py-6"
    >
      <h2
        id="contact-form-title"
        className="m-0 text-[1.625rem] leading-[1.3] tracking-[-.025em] text-[#123158] max-[600px]:text-[1.375rem]"
      >
        {contact.formTitle}
      </h2>
      {description && (
        <p className="m-0 mt-3 text-[.9375rem] leading-relaxed text-[#526b7c]">
          {description}
        </p>
      )}
      <div
        className={cx(
          "mt-7 @container [&_.ui-lead-form]:gap-5 [&_.ui-lead-form]:grid-cols-2",
          "[&_.ui-field]:gap-2 [&_.ui-field_label]:leading-snug @max-[420px]:[&_.ui-lead-form]:grid-cols-1",
          "max-[600px]:[&_.ui-lead-form]:gap-4",
          "[&_.ui-form-feedback]:m-0 [&_.ui-form-feedback]:break-words [&_.ui-form-feedback]:text-sm [&_.ui-form-feedback]:leading-relaxed",
          "[&_.ui-form-offline]:bg-transparent [&_.ui-form-offline]:p-0 [&_.ui-form-offline]:text-[#526b7c]",
          "[&_.ui-field_:is(input,select,textarea)]:min-w-0 [&_.ui-field_:is(input,select,textarea)]:rounded-lg",
          "[&_.ui-field_:is(input,select,textarea)]:border-[#c6d6d3] [&_.ui-field_:is(input,select,textarea)]:bg-white",
          "[&_.ui-field_:is(input,select,textarea)]:px-3.5 [&_.ui-field_:is(input,select,textarea)]:py-2.5",
          "[&_.ui-field_:is(input,select,textarea)]:text-base [&_.ui-field_:is(input,select,textarea)]:leading-normal",
          "[&_.ui-field_:is(input,select,textarea)]:shadow-none [&_.ui-field_:is(input,select,textarea)]:outline-none",
          "[&_.ui-field_:is(input,select,textarea)]:transition-[border-color,box-shadow]",
          "[&_.ui-field_:is(input,select,textarea):hover]:border-[#9bb7b0]",
          "[&_.ui-field_:is(input,select,textarea):focus]:border-[#08676b]",
          "[&_.ui-field_:is(input,select,textarea):focus]:shadow-[inset_0_0_0_1px_#08676b]",
          "[&_.ui-field_:is(input,select,textarea):focus-visible]:outline-none",
          "[&_.ui-field_textarea]:h-28 [&_.ui-field_textarea]:max-h-60",
          "[&_.ui-field_select]:appearance-none [&_.ui-field_select]:bg-[url(/icons/chevron-down.svg)]",
          "[&_.ui-field_select]:bg-[position:right_12px_center] [&_.ui-field_select]:bg-no-repeat",
          "[&_.ui-field_select]:pr-10 [&_.ui-field_select]:text-ellipsis",
          "[&_.ui-enquiry-submit.u-components-ui-button-button]:rounded-lg",
        )}
      >
        <Suspense fallback={<p role="status">Loading enquiry form…</p>}>
          <LeadFormFromQuery defaultContext={context} />
        </Suspense>
      </div>
      <p className="m-0 mt-4 text-xs leading-relaxed text-[#526b7c]">
        We use your details to respond to your enquiry.{" "}
        <Link
          href="/privacy-policy"
          className="rounded-sm font-medium text-[#08676b] underline underline-offset-4 hover:text-[#123158]"
        >
          Privacy Policy
        </Link>
      </p>
    </section>
  );
}
