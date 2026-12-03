import Link from "next/link";
import PublicPage from "@/components/layout/PublicPage";
import type { WebsitePage } from "@/content/page-catalog";
import { pageEnquiryContext } from "@/features/enquiries/enquiry-config";
import EnquiryFormPanel from "@/features/enquiries/components/EnquiryFormPanel";
import ContactDetails from "./components/ContactDetails";

export default function ContactPage({ page }: { page: WebsitePage }) {
  return (
    <PublicPage compactFooter>
      <div className="mx-auto w-[min(1184px,calc(100%_-_64px))] pt-6 pb-16 max-[800px]:w-[calc(100%_-_40px)] max-[600px]:pt-4 max-[600px]:pb-10">
        <nav
          aria-label="Breadcrumb"
          className="mb-8 text-sm text-[#526b7c] max-[600px]:mb-6"
        >
          <ol className="m-0 flex list-none items-center gap-3 p-0">
            <li>
              <Link
                href="/"
                className="rounded-sm underline-offset-4 hover:text-[#08676b] hover:underline"
              >
                Home
              </Link>
            </li>
            <li aria-hidden="true">/</li>
            <li aria-current="page" className="text-[#123158]">
              {page.label}
            </li>
          </ol>
        </nav>
        <header className="mb-9 grid items-center gap-5 lg:grid-cols-[minmax(0,.82fr)_minmax(0,1.18fr)] lg:gap-16 max-[600px]:mb-7">
          <h1 className="m-0 max-w-[21ch] text-[clamp(2rem,3.2vw,2.875rem)] leading-[1.15] tracking-[-.04em] text-[#123158]">
            {page.title}
          </h1>
          <p className="m-0 max-w-[60ch] text-[.9375rem] leading-[1.8] text-[#526b7c] lg:pl-px xl:pl-[9px]">
            {page.intro[0]}
          </p>
        </header>
        <div className="grid items-stretch gap-2 rounded-[28px] border border-[#dce5eb] bg-white p-2 shadow-[0_16px_60px_-32px_#12315838] lg:grid-cols-[minmax(0,.82fr)_minmax(0,1.18fr)] max-[600px]:rounded-[22px]">
          <div className="min-w-0 lg:col-start-2 lg:row-start-1">
            <EnquiryFormPanel context={pageEnquiryContext(page)} />
          </div>
          <div className="min-w-0 lg:col-start-1 lg:row-start-1">
            <ContactDetails description={page.intro[1]} />
          </div>
        </div>
      </div>
    </PublicPage>
  );
}
