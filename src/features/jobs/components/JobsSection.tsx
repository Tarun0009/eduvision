"use client";
import { cx } from "@/lib/class-names";
import { ButtonLink } from "@/components/ui/Button";
import { usePublishedJobs } from "../hooks/usePublishedJobs";
import CountryCards from "./CountryCards";
import JobCard from "./JobCard";
export default function JobsSection() {
  const { openJobs, loading, error, retry } = usePublishedJobs("", true);
  return (
    <section
      className={cx(
        "u-features-jobs-jobs-section [&.u-features-jobs-jobs-section]:py-19",
        "[&.u-features-jobs-jobs-section]:[background:#fff] [&.u-features-jobs-jobs-section]:[scroll-margin-top:120px]",
        "max-[700px]:[&.u-features-jobs-jobs-section]:py-12",
      )}
      id="work-abroad-jobs"
    >
      <div
        className={cx(
          "ui-container [width:min(1184px,_calc(100%_-_64px))] mx-auto max-[800px]:[width:calc(100%_-_40px)]",
        )}
      >
        <div
          className={cx(
            "u-features-jobs-jobs-heading [&.u-features-jobs-jobs-heading]:flex",
            "[&.u-features-jobs-jobs-heading]:justify-between [&.u-features-jobs-jobs-heading]:items-end",
            "[&.u-features-jobs-jobs-heading]:gap-7 [&.u-features-jobs-jobs-heading]:[margin-bottom:30px]",
            "[&.u-features-jobs-jobs-heading_h2]:[font-size:clamp(1.9rem,_3.2vw,_2.75rem)]",
            "[&.u-features-jobs-jobs-heading_h2]:[letter-spacing:-0.035em]",
            "[&.u-features-jobs-jobs-heading_h2]:[line-height:1.18] [&.u-features-jobs-jobs-heading_h2]:mb-3",
            "[&.u-features-jobs-jobs-heading_p]:[max-width:64ch] [&.u-features-jobs-jobs-heading_p]:mb-0",
            "max-[700px]:[&.u-features-jobs-jobs-heading]:block max-[700px]:[&.u-features-jobs-jobs-heading_>_a]:mt-5",
          )}
        >
          <div>
            <p
              className={cx(
                "u-features-jobs-jobs-eyebrow [&.u-features-jobs-jobs-eyebrow]:[color:#08676b]",
                "[&.u-features-jobs-jobs-eyebrow]:[font-size:0.8125rem] [&.u-features-jobs-jobs-eyebrow]:font-semibold",
                "[&.u-features-jobs-jobs-eyebrow]:[letter-spacing:0.06em] [&.u-features-jobs-jobs-eyebrow]:[margin-bottom:14px]",
              )}
            >
              WORK ABROAD
            </p>
            <h2>Find your next opportunity abroad</h2>
            <p>
              Explore destinations, review available roles and apply with your
              experience and résumé.
            </p>
          </div>
          <ButtonLink href="/jobs" variant="secondary">
            Browse all jobs
          </ButtonLink>
        </div>
        <CountryCards />
        {loading ? (
          <p
            className={cx(
              "u-features-jobs-jobs-loading [&.u-features-jobs-jobs-loading]:[padding:28px_0]",
              "[&.u-features-jobs-jobs-loading]:[color:#526a74]",
            )}
            role="status"
          >
            Loading opportunities…
          </p>
        ) : error ? (
          <p role="alert">
            {error} <button onClick={retry}>Try again</button>
          </p>
        ) : openJobs.length ? (
          <div
            className={cx(
              "u-features-jobs-jobs-grid [&.u-features-jobs-jobs-grid]:grid",
              "[&.u-features-jobs-jobs-grid]:[grid-template-columns:repeat(3,_minmax(0,_1fr))]",
              "[&.u-features-jobs-jobs-grid]:gap-6",
              "max-[1050px]:[&.u-features-jobs-jobs-grid]:[grid-template-columns:repeat(2,_minmax(0,_1fr))]",
              "max-[700px]:[&.u-features-jobs-jobs-grid]:[grid-template-columns:1fr]",
            )}
          >
            {openJobs.slice(0, 6).map((job) => (
              <JobCard key={job.slug} job={job} />
            ))}
          </div>
        ) : (
          <div
            className={cx(
              "u-features-jobs-jobs-empty [&.u-features-jobs-jobs-empty]:[padding:28px_30px]",
              "[&.u-features-jobs-jobs-empty]:[border:1px_solid_#dce7e3] [&.u-features-jobs-jobs-empty]:[border-radius:16px]",
              "[&.u-features-jobs-jobs-empty]:flex [&.u-features-jobs-jobs-empty]:justify-between",
              "[&.u-features-jobs-jobs-empty]:items-center [&.u-features-jobs-jobs-empty]:gap-6",
              "[&.u-features-jobs-jobs-empty_p]:m-0 [&.u-features-jobs-jobs-empty_p]:[max-width:65ch]",
              "max-[700px]:[&.u-features-jobs-jobs-empty]:items-start max-[700px]:[&.u-features-jobs-jobs-empty]:flex-col",
              "max-[700px]:[&.u-features-jobs-jobs-empty]:p-6",
            )}
          >
            <p>
              There are no featured vacancies at the moment. Browse by country
              to check current openings.
            </p>
          </div>
        )}
      </div>
    </section>
  );
}
