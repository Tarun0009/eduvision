import { cx } from "@/lib/class-names";
import type { Metadata } from "next";
import { Suspense } from "react";
import "tailwindcss/index.css";
import ContentProvider from "@/components/providers/ContentProvider";
import SitePreloader from "@/components/layout/SitePreloader";
import { SITE_URL } from "@/lib/site-config";
export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: "Eduvision Enterprises | Study Abroad & Digital Marketing",
  description:
    "Explore international and domestic admissions, MBBS guidance, work abroad opportunities and professional digital marketing solutions with Eduvision Enterprises Pvt. Ltd., New Delhi.",
};
export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      className={cx(
        "[--ink:#123158] [--muted:#50647d] [--accent:#1767d5] [--paper:#ffffff] [--line:#dae5f2] [--soft:var(--paper)]",
        "[--white:#fff] [scroll-behavior:smooth] [scroll-padding-top:100px] motion-reduce:[scroll-behavior:auto]",
      )}
      lang="en"
      data-scroll-behavior="smooth"
    >
      <body
        className={cx(
          "[:where(&,&_*)]:box-border m-0 [background:var(--paper)] [color:var(--ink)]",
          "[font-family:'Segoe_UI',_-apple-system,_BlinkMacSystemFont,_Arial,_sans-serif] [font-size:16px]",
          "[line-height:1.65] [-webkit-font-smoothing:antialiased] [:where(&_button)]:[font:inherit]",
          "[:where(&_input)]:[font:inherit] [:where(&_select)]:[font:inherit] [:where(&_textarea)]:[font:inherit]",
          "[:where(&_button)]:[-webkit-tap-highlight-color:transparent]",
          "[:where(&_a)]:[-webkit-tap-highlight-color:transparent]",
          "[:where(&_input)]:[-webkit-tap-highlight-color:transparent]",
          "[:where(&_select)]:[-webkit-tap-highlight-color:transparent]",
          "[:where(&_textarea)]:[-webkit-tap-highlight-color:transparent]",
          "[:where(&_summary)]:[-webkit-tap-highlight-color:transparent] [:where(&_a)]:[color:inherit]",
          "[:where(&_a)]:no-underline [:where(&_button)]:cursor-pointer [:where(&_summary)]:cursor-pointer",
          "[:where(&_button)]:[color:inherit] [:where(&_button)]:m-0 [:where(&_input)]:m-0 [:where(&_select)]:m-0",
          "[:where(&_textarea)]:m-0 [:where(&_fieldset)]:min-w-0 [:where(&_button:disabled)]:cursor-not-allowed",
          "[:where(&_button:disabled)]:[opacity:.55] [:where(&_:focus-visible)]:[outline:3px_solid_#1874df]",
          "[:where(&_:focus-visible)]:[outline-offset:4px] [:where(&_[hidden])]:hidden!",
          "[:where(&,&_*)::selection]:[background:#d5e8ff] [:where(&_h1)]:mt-0 [:where(&_h2)]:mt-0 [:where(&_h3)]:mt-0",
          "[:where(&_p)]:mt-0 [:where(&_p)]:mb-[1em] [:where(&_h1)]:font-semibold [:where(&_h1)]:text-balance [:where(&_h2)]:font-semibold",
          "[:where(&_h2)]:text-balance [:where(&_h3)]:font-semibold [:where(&_h3)]:text-balance",
          "[:where(&_h1)]:[font-size:clamp(2.5rem,_4.5vw,_4.25rem)] [:where(&_h1)]:[line-height:1.1]",
          "[:where(&_h1)]:[letter-spacing:-.045em] [:where(&_h1)]:mb-6",
          "[:where(&_h2)]:[font-size:clamp(1.85rem,_3vw,_2.75rem)] [:where(&_h2)]:[line-height:1.2]",
          "[:where(&_h2)]:[letter-spacing:-.035em] [:where(&_h2)]:[margin-bottom:18px] [:where(&_h3)]:[font-size:1.2rem]",
          "[:where(&_h3)]:[line-height:1.35] [:where(&_h3)]:[letter-spacing:-.02em] [:where(&_h3)]:mb-3",
          "[:where(&_p)]:[color:var(--muted)] [:where(&_small)]:[font-size:.875rem] [:where(&_img)]:[max-width:100%]",
          "[:where(&_img)]:inline [:where(&_img)]:align-baseline",
          "[:where(&_details)]:[border-bottom:1px_solid_var(--line)] [:where(&_summary)]:[min-height:56px]",
          "[:where(&_summary)]:[padding:16px_0] [:where(&_summary)]:font-semibold [:where(&_input)]:w-full",
          "[:where(&_input)]:[min-height:46px] [:where(&_input)]:[border:1px_solid_#b8cbe4]",
          "[:where(&_input)]:[border-radius:6px] [:where(&_input)]:[padding:10px_12px]",
          "[:where(&_input)]:[background:white] [:where(&_input)]:[color:var(--ink)] [:where(&_input)]:[font-size:1rem]",
          "[:where(&_select)]:w-full [:where(&_select)]:[min-height:46px] [:where(&_select)]:[border:1px_solid_#b8cbe4]",
          "[:where(&_select)]:[border-radius:6px] [:where(&_select)]:[padding:10px_12px]",
          "[:where(&_select)]:[background:white] [:where(&_select)]:[color:var(--ink)] [:where(&_select)]:[font-size:1rem]",
          "[:where(&_textarea)]:w-full [:where(&_textarea)]:[min-height:96px]",
          "[:where(&_textarea)]:[border:1px_solid_#b8cbe4] [:where(&_textarea)]:[border-radius:6px]",
          "[:where(&_textarea)]:[padding:10px_12px] [:where(&_textarea)]:[background:white]",
          "[:where(&_textarea)]:[color:var(--ink)] [:where(&_textarea)]:[font-size:1rem] [:where(&_textarea)]:resize-y",
          "[:where(&_input::placeholder)]:[color:#62758d] [:where(&_textarea::placeholder)]:[color:#62758d]",
          "max-[600px]:[:where(&_h1)]:[font-size:2.5rem] motion-reduce:[:where(&,&_*)]:[transition:none]!",
          "motion-reduce:[:where(&,&_*)]:[animation:none]! motion-reduce:[:where(&_*::before)]:[transition:none]!",
          "motion-reduce:[:where(&_*::before)]:[animation:none]! motion-reduce:[:where(&_*::after)]:[transition:none]!",
          "motion-reduce:[:where(&_*::after)]:[animation:none]! [:where(&_#approach)]:[border-top:1px_solid_var(--line)]",
        )}
      >
        <ContentProvider>
          <Suspense fallback={null}>
            <SitePreloader />
          </Suspense>
          {children}
        </ContentProvider>
      </body>
    </html>
  );
}
