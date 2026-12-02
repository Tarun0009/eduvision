"use client";

import PublicPage from "@/components/layout/PublicPage";
import PageHero from "@/components/sections/PageHero";
import PageNavigation from "@/components/sections/PageNavigation";
import ProcessSection from "@/components/sections/ProcessSection";
import PreparationSection from "@/components/sections/PreparationSection";
import ContactSection from "@/components/sections/ContactSection";
import FaqSection from "@/components/sections/FaqSection";
import { useSiteContent } from "@/components/providers/ContentProvider";
import SupportSection from "./components/SupportSection";
import FocusExplorer from "./components/FocusExplorer";
import { serviceConfig, type ServiceKind } from "./service-config";
import { useServiceSelection } from "./useServiceSelection";

type ServicePageProps = { kind: ServiceKind; preview?: boolean; initialArea?: string; initialCourse?: string; initialService?: string };

export default function ServicePage({ kind, preview = false, initialArea, initialCourse, initialService }: ServicePageProps) {
  const content = useSiteContent();
  const service = content[kind];
  const info = serviceConfig[kind];
  const selection = useServiceSelection(service.focusAreas, { initialArea, initialCourse, initialService });

  return <PublicPage>
    <PageHero label={info.label} eyebrow={service.eyebrow} title={service.title} description={service.description} imageUrl={service.imageUrl} imageAlt={service.imageAlt} caption={info.caption} note={info.note} dark={kind === "marketing"} primary={{ label: service.buttonLabel, href: "#book" }} secondary={{ label: kind === "india" ? "Explore courses" : "Explore our services", href: kind === "india" ? "#find-your-fit" : "#service-support" }} />
    <PageNavigation items={[{ label: "Our support", href: "#service-support" }, { label: kind === "india" ? "Courses & subjects" : "Your priorities", href: "#find-your-fit" }, { label: "How it works", href: "#service-process" }, { label: "Your questions", href: "#questions" }, { label: "Let’s talk", href: "#book" }]} />
    <SupportSection kind={kind} title={service.supportTitle} eyebrow={service.audienceTitle} description={service.audience} items={service.support} selected={selection.interest} onDiscuss={selection.chooseInterest} />
    {selection.selected && <FocusExplorer kind={kind} title={service.focusTitle} description={service.focusDescription} areas={service.focusAreas} selected={selection.selected} course={selection.course} onAreaChange={selection.chooseArea} onCourseChange={selection.chooseCourse} onDiscuss={selection.chooseInterest} />}
    <ProcessSection id="service-process" title={service.stepsTitle} description={info.processDescription} steps={service.steps} />
    <PreparationSection title={service.preparationTitle} items={service.preparation} scopeTitle={service.scopeTitle} scope={service.scope} />
    <FaqSection id="questions" title={service.faqsTitle} items={service.faqs} />
    <ContactSection preview={preview} intro={info.contact} context={{ goal: info.goal, section: info.section, interest: selection.interest }} />
  </PublicPage>;
}
