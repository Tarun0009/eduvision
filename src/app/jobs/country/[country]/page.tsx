import { notFound } from "next/navigation";
import PublicPage from "@/components/layout/PublicPage";
import PageHero from "@/components/sections/PageHero";
import JobCatalogue from "@/features/jobs/components/JobCatalogue";
import { jobCountries, jobCountry } from "@/features/jobs/countries";
type Props = { params: Promise<{ country: string }> };
export function generateStaticParams() {
  return jobCountries.map(({ slug }) => ({ country: slug }));
}
export async function generateMetadata({ params }: Props) {
  const country = jobCountry((await params).country);
  return {
    title: country
      ? `Jobs in ${country.name} | Eduvision Enterprises`
      : "Country not found",
    alternates: {
      canonical: country ? "/jobs/country/" + country.slug : "/jobs",
    },
  };
}
export default async function Page({ params }: Props) {
  const country = jobCountry((await params).country);
  if (!country) notFound();
  return (
    <PublicPage>
      <PageHero
        label={country.name}
        eyebrow="JOBS ABROAD"
        title={"Explore jobs in " + country.name}
        description="Review available roles, employer requirements and application details."
        imageUrl={country.image.src}
        imageAlt={country.image.alt}
        breadcrumbs={[{ label: "Jobs Abroad", href: "/jobs" }]}
      />
      <JobCatalogue country={country.slug} />
    </PublicPage>
  );
}
