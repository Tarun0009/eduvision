import { cx } from "@/lib/class-names";
import { notFound } from "next/navigation";
import { connection } from "next/server";
import PublicPage from "@/components/layout/PublicPage";
import PageHero from "@/components/sections/PageHero";
import {
  getPublicJob,
  publicJobsConfigured,
} from "@/features/jobs/api/public-jobs";
import { jobCountry } from "@/features/jobs/countries";
import { isJobOpen } from "@/features/jobs/types";
import JobDetails from "@/features/jobs/components/JobDetails";
import ApplicationForm from "@/features/jobs/applications/ApplicationForm";
type Props = {
  params: Promise<{
    slug: string;
  }>;
};
export async function generateMetadata({ params }: Props) {
  const job = await getPublicJob((await params).slug);
  return job
    ? {
        title: `${job.title} in ${jobCountry(job.country)?.name} | Eduvision`,
        description: job.summary,
        robots: !publicJobsConfigured
          ? { index: false, follow: false }
          : undefined,
        alternates: { canonical: "/jobs/" + job.slug },
      }
    : { title: "Vacancy not found", robots: { index: false } };
}
export default async function Page({ params }: Props) {
  await connection();
  const job = await getPublicJob((await params).slug);
  if (!job) notFound();
  const country = jobCountry(job.country)!;
  return (
    <PublicPage>
      <PageHero
        label={job.title}
        eyebrow={job.employer || "WORK ABROAD"}
        title={job.title}
        description={job.summary}
        imageUrl={country.image.src}
        imageAlt={country.image.alt}
        breadcrumbs={[
          { label: "Jobs Abroad", href: "/jobs" },
          { label: country.name, href: "/jobs/country/" + country.slug },
        ]}
      />
      <div
        className={cx(
          "ui-container [width:min(1184px,_calc(100%_-_64px))] mx-auto max-[800px]:[width:calc(100%_-_40px)]",
        )}
      >
        <JobDetails job={job} />
        {isJobOpen(job) && (
          <ApplicationForm job={job} preview={!publicJobsConfigured} />
        )}
      </div>
    </PublicPage>
  );
}
