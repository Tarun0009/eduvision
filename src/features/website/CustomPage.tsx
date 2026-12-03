"use client";
import { cx } from "@/lib/class-names";
import { useSearchParams } from "next/navigation";
import {
  useSiteContent,
  useContentLoading,
} from "@/components/providers/ContentProvider";
import PublicPage from "@/components/layout/PublicPage";
import PageHero from "@/components/sections/PageHero";
import ContentSections from "./components/ContentSections";
export default function CustomPage() {
  const params = useSearchParams();
  const { pages } = useSiteContent();
  const loading = useContentLoading();
  const page = pages.find(
    (item) => item.slug === params.get("slug") && item.visible,
  );
  if (loading)
    return (
      <PublicPage>
        <div
          className={cx(
            "ui-container [width:min(1184px,_calc(100%_-_64px))] mx-auto max-[800px]:[width:calc(100%_-_40px)] ui-section",
            "py-20 max-[800px]:py-14",
          )}
        >
          <p role="status">Loading page…</p>
        </div>
      </PublicPage>
    );
  return (
    <PublicPage>
      {page ? (
        <>
          <PageHero
            label={page.title}
            eyebrow="More from EduVision"
            title={page.title}
            description={page.description}
          />
          <ContentSections sections={page.sections} />
        </>
      ) : (
        <PageHero
          label="Page unavailable"
          eyebrow="Let’s help you find your way"
          title="This page isn’t available."
          description="It may have moved or may not be published yet. Explore our services or get in touch if you need a hand."
          primary={{ label: "Back to home", href: "/" }}
          secondary={{ label: "Contact us", href: "/#book" }}
        />
      )}
    </PublicPage>
  );
}
