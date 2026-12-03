"use client";

import { cx } from "@/lib/class-names";
import { ButtonLink } from "@/components/ui/Button";
import { usePublishedJobs } from "../hooks/usePublishedJobs";
import CountryCards from "./CountryCards";
import JobCard from "./JobCard";
import styles from "../jobs.styles";
export default function JobsSection() {
  const { openJobs, loading, error, retry } = usePublishedJobs("", true);
  return (
    <section className={cx(styles.section)} id="work-abroad-jobs">
      <div className={cx("container")}>
        <div className={cx(styles.heading)}>
          <div>
            <p className={cx(styles.eyebrow)}>WORK ABROAD</p>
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
          <p className={cx(styles.loading)} role="status">
            Loading opportunities…
          </p>
        ) : error ? (
          <p role="alert">
            {error} <button onClick={retry}>Try again</button>
          </p>
        ) : openJobs.length ? (
          <div className={cx(styles.grid)}>
            {openJobs.slice(0, 6).map((job) => (
              <JobCard key={job.slug} job={job} />
            ))}
          </div>
        ) : (
          <div className={cx(styles.empty)}>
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
