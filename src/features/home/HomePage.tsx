"use client";

import SiteHeader from "@/components/layout/SiteHeader";
import SiteFooter from "@/components/layout/SiteFooter";
import HeroSection from "./components/HeroSection";
import ServicesSection from "./components/ServicesSection";
import { AboutSection, WhyChooseSection, JourneySection, OutreachSection, FinalSection } from "./components/BriefHomeSections";
import styles from "./brief-home.module.css";

export default function HomePage({ preview = false }: { preview?: boolean }) {
  return <div className={styles.page} data-preview={preview || undefined}>
    <SiteHeader />
    <main id="main-content">
      <HeroSection />
      <AboutSection />
      <ServicesSection />
      <WhyChooseSection />
      <JourneySection />
      <OutreachSection />
      <FinalSection />
    </main>
    <SiteFooter />
  </div>;
}
