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
import styles from "./home.styles";
import JobsSection from "@/features/jobs/components/JobsSection";

export default function HomePage({ preview = false }: { preview?: boolean }) {
  return (
    <div className={cx(styles.page)} data-preview={preview || undefined}>
      <SiteHeader />
      <main id="main-content">
        <HeroSection />
        <AboutSection />
        <ServicesSection />
        <JobsSection />
        <WhyChooseSection />
        <JourneySection />
        <OutreachSection />
        <FinalSection />
      </main>
      <SiteFooter />
    </div>
  );
}
