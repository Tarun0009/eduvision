"use client";

import SiteHeader from "@/components/layout/SiteHeader";
import SiteFooter from "@/components/layout/SiteFooter";
import ContentSections from "@/components/sections/ContentSections";
import ContactSection from "@/components/sections/ContactSection";
import FaqSection from "@/components/sections/FaqSection";
import Testimonials from "@/components/sections/Testimonials";
import { useSiteContent } from "@/components/providers/ContentProvider";
import HeroSection from "./components/HeroSection";
import ServicesSection from "./components/ServicesSection";
import DestinationsSection from "./components/DestinationsSection";
import DomesticStudySection from "./components/DomesticStudySection";
import MarketingSection from "./components/MarketingSection";
import ApproachSection from "./components/ApproachSection";
import { useHeaderMetrics } from "./useHeaderMetrics";
import styles from "./home.module.css";

export default function HomePage({ preview = false }: { preview?: boolean }) {
  const { home } = useSiteContent();
  const pageRef = useHeaderMetrics();
  return (
    <div className={`home-page ${styles.page}`} ref={pageRef}>
      <SiteHeader />
      <main id="main-content">
        <HeroSection />
        <ServicesSection />
        <DestinationsSection />
        <DomesticStudySection />
        <MarketingSection />
        <ApproachSection />
        <ContentSections sections={home.sections} />
        <Testimonials />
        <FaqSection title={home.faqsTitle} items={home.faqs} />
        <ContactSection preview={preview} fromQuery />
      </main>
      <SiteFooter />
    </div>
  );
}
