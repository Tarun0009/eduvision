import PublicPage from "@/components/layout/PublicPage";
import PageHero from "@/components/sections/PageHero";
import JobCatalogue from "@/features/jobs/components/JobCatalogue";
export const metadata = {
  title: "Jobs Abroad | Eduvision Enterprises",
  description:
    "Browse overseas vacancies by country and apply with your experience and résumé.",
  alternates: { canonical: "/jobs" },
};
export default function Page() {
  return (
    <PublicPage>
      <PageHero
        label="Jobs Abroad"
        eyebrow="WORK & EARN ABROAD"
        title="A new role. A wider world."
        description="Explore overseas vacancies by destination, review the role requirements and apply directly with your résumé."
        imageUrl="/images/work-abroad.webp"
        imageAlt="Professionals collaborating at work"
      />
      <JobCatalogue />
    </PublicPage>
  );
}
