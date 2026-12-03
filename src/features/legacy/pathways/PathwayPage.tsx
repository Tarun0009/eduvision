"use client";
import { cx } from "@/lib/class-names";
import PublicPage from "@/components/layout/PublicPage";
import PageHero from "@/components/sections/PageHero";
import PageNavigation from "../sections/PageNavigation";
import ProcessSection from "../sections/ProcessSection";
import PreparationSection from "../sections/PreparationSection";
import ContactSection from "../sections/ContactSection";
import FaqSection from "../sections/FaqSection";
import SectionHeading from "@/components/ui/SectionHeading";
import { useSiteContent } from "@/components/providers/ContentProvider";
import type { PathwayKind } from "@/lib/pathway-data";
import DestinationExplorer from "./components/DestinationExplorer";
import { usePathwaySelection } from "./usePathwaySelection";
import { pathwayCopy } from "./pathway-copy";
type PathwayPageProps = {
  kind: PathwayKind;
  initialCountry?: string;
  initialInterest?: string;
  preview?: boolean;
};
export default function PathwayPage({
  kind,
  initialCountry,
  initialInterest,
  preview = false,
}: PathwayPageProps) {
  const content = useSiteContent();
  const pathway = content[kind];
  const copy = pathwayCopy[kind];
  const { selected, interest, chooseCountry, chooseInterest } =
    usePathwaySelection(
      kind,
      pathway.countries,
      initialCountry,
      initialInterest,
    );
  return (
    <PublicPage>
      <PageHero
        label={pathway.label}
        eyebrow={pathway.eyebrow}
        title={pathway.title}
        description={pathway.description}
        imageUrl={pathway.imageUrl}
        imageAlt={pathway.imageAlt}
        caption={copy.caption}
        note={copy.note}
        primary={{ label: pathway.cta, href: "#destination-guide" }}
        secondary={{ label: "Book a free consultation", href: "#book" }}
      />
      <PageNavigation
        items={[
          { label: "Explore destinations", href: "#destination-guide" },
          { label: "How it works", href: "#how-it-works" },
          { label: "Your questions", href: "#questions" },
          { label: "Let’s talk", href: "#book" },
        ]}
      />
      <section
        className={cx(
          "ui-container [width:min(1184px,_calc(100%_-_64px))] mx-auto max-[800px]:[width:calc(100%_-_40px)]",
          "u-features-pathways-pathways-section [&.u-features-pathways-pathways-section]:py-20",
          "[&.u-features-pathways-pathways-section]:[scroll-margin-top:110px]",
          "max-[800px]:[&.u-features-pathways-pathways-section]:py-16",
        )}
        id="destination-guide"
        aria-labelledby="destinations-heading"
      >
        <SectionHeading
          id="destinations-heading"
          eyebrow={
            kind === "study" ? "Find your place" : "Choose your direction"
          }
          title={pathway.introTitle}
          description={pathway.introDescription}
        />
        {selected && (
          <DestinationExplorer
            kind={kind}
            countries={pathway.countries}
            selected={selected}
            interest={interest}
            onCountryChange={chooseCountry}
            onInterestChange={chooseInterest}
          />
        )}
      </section>
      <ProcessSection
        title={pathway.stepsTitle}
        description={copy.processDescription}
        steps={pathway.steps}
      />
      <PreparationSection
        title="A useful starting point for your first call"
        items={copy.preparation}
        scopeTitle={copy.scopeTitle}
        scope={copy.scope}
      />
      <FaqSection id="questions" title={copy.faqsTitle} items={copy.faqs} />
      <ContactSection
        preview={preview}
        intro={copy.contact}
        context={{
          goal: kind === "study" ? "Study abroad" : "Work abroad",
          country: selected?.country,
          interest,
          section: `${kind}-abroad`,
        }}
      />
    </PublicPage>
  );
}
