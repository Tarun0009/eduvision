"use client";
import { cx } from "@/lib/class-names";
import SiteHeader from "@/components/layout/header/SiteHeader";
import SiteFooter from "@/components/layout/footer/SiteFooter";
import HeroSection from "./components/HeroSection";
import ServicesSection from "./components/ServicesSection";
import {
  AboutSection,
  WhyChooseSection,
  JourneySection,
  OutreachSection,
  FinalSection,
} from "./components/BriefHomeSections";
import JobsSection from "@/features/jobs/components/JobsSection";
import GlobalPartnersSection from "./components/GlobalPartnersSection";
import MarketingPartnersSection from "./components/MarketingPartnersSection";
export default function HomePage({ preview = false }: { preview?: boolean }) {
  // Partner records are illustrative until verified business details are supplied.
  const showPartnerPreviews = process.env.NODE_ENV === "development";
  return (
    <div
      className={cx(
        "u-features-home-brief-home-page [&.u-features-home-brief-home-page]:[overflow-wrap:anywhere]",
        "[&.u-features-home-brief-home-page_>_main_h2]:[font-size:clamp(1.875rem,_3.1vw,_2.75rem)]",
        "[&.u-features-home-brief-home-page_>_main_h2]:[line-height:1.16]",
      )}
      data-preview={preview || undefined}
    >
      <SiteHeader />
      <main id="main-content">
        <HeroSection />
        <AboutSection />
        <ServicesSection />
        {showPartnerPreviews && <GlobalPartnersSection />}
        <JobsSection />
        <WhyChooseSection />
        <JourneySection />
        {showPartnerPreviews && <MarketingPartnersSection />}
        <OutreachSection />
        <FinalSection />
      </main>
      <SiteFooter />
    </div>
  );
}
