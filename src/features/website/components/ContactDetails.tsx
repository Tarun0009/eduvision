"use client";

import SiteIcon from "@/components/icons/SiteIcon";
import { useSiteContent } from "@/components/providers/ContentProvider";
import { socialHref } from "@/lib/site-content";

export default function ContactDetails({
  description,
}: {
  description?: string;
}) {
  const { brand, about } = useSiteContent();
  const directions =
    socialHref(about.mapUrl) ||
    `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(brand.address.replaceAll("\n", ", "))}`;
  const linkClasses =
    "inline-flex min-h-11 max-w-full items-center rounded-sm text-[1.0625rem] font-medium leading-relaxed text-white transition-colors hover:text-[#a2e3df] hover:underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#a2e3df] motion-reduce:transition-none [overflow-wrap:anywhere] max-[600px]:text-base";
  const iconClasses =
    "mt-0.5 grid size-11 shrink-0 place-items-center rounded-xl border border-[#ffffff29] text-[#b6dce7] [&_svg]:size-5";
  return (
    <section
      aria-labelledby="contact-information"
      className="flex h-full flex-col rounded-[20px] bg-[#102e53] p-8 text-white xl:p-10 max-[600px]:rounded-2xl max-[600px]:p-6"
    >
      <h2
        id="contact-information"
        className="m-0 text-[1.625rem] leading-[1.3] tracking-[-.025em] text-white max-[600px]:text-[1.375rem]"
      >
        Contact Information
      </h2>
      {description && (
        <p className="m-0 mt-3 max-w-[34ch] text-[.9375rem] leading-[1.75] text-[#c6d8e7]">
          {description}
        </p>
      )}
      <dl className="m-0 mt-8 flex flex-1 flex-col gap-6 [&_dt]:mb-0 [&_dt]:text-xs [&_dt]:font-medium [&_dt]:tracking-[.03em] [&_dt]:text-[#b6cce0] [&_dd]:m-0">
        {brand.phone && (
          <div className="relative pl-[60px] max-[600px]:pl-0">
            <dt>
              <span
                className="absolute top-0 left-0 max-[600px]:hidden"
                aria-hidden="true"
              >
                <span className={iconClasses}>
                  <SiteIcon name="phone" />
                </span>
              </span>
              Phone
            </dt>
            <dd>
              <a
                className={linkClasses}
                href={`tel:${brand.phone.replace(/[^+\d]/g, "")}`}
              >
                {brand.phone}
              </a>
            </dd>
          </div>
        )}
        {brand.email && (
          <div className="relative pl-[60px] max-[600px]:pl-0">
            <dt>
              <span
                className="absolute top-0 left-0 max-[600px]:hidden"
                aria-hidden="true"
              >
                <span className={iconClasses}>
                  <SiteIcon name="mail" />
                </span>
              </span>
              Email
            </dt>
            <dd>
              <a className={linkClasses} href={`mailto:${brand.email}`}>
                {brand.email}
              </a>
            </dd>
          </div>
        )}
        {brand.address && (
          <div className="relative mt-auto border-t border-[#ffffff29] pt-7 pl-[60px] max-[600px]:pl-0">
            <dt>
              <span
                className="absolute top-7 left-0 max-[600px]:hidden"
                aria-hidden="true"
              >
                <span className={iconClasses}>
                  <SiteIcon name="pin" />
                </span>
              </span>
              Office Address
            </dt>
            <dd>
              <address className="mt-2 text-sm leading-[1.85] whitespace-pre-line text-[#e1ebf4] not-italic">
                {brand.address}
              </address>
              <a
                className="mt-5 inline-flex min-h-11 items-center rounded-lg border border-[#ffffff4d] px-4 py-2 text-sm font-semibold text-white transition-colors hover:border-white hover:bg-white hover:text-[#102e53] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#a2e3df] motion-reduce:transition-none"
                href={directions}
                target="_blank"
                rel="noopener noreferrer"
              >
                Get directions
                <span className="sr-only"> (opens in a new tab)</span>
              </a>
            </dd>
          </div>
        )}
        {about.openingHours && (
          <div className="border-t border-[#ffffff29] pt-5">
            <dt>Opening hours</dt>
            <dd className="pt-2 text-sm leading-relaxed whitespace-pre-line text-[#e1ebf4]">
              {about.openingHours}
            </dd>
          </div>
        )}
      </dl>
    </section>
  );
}
