"use client";

import { cx } from "@/lib/class-names";
import { useState } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/Button";
import { jobCountries } from "../countries";
import { usePublishedJobs } from "../hooks/usePublishedJobs";
import JobCard from "./JobCard";
import CountryCards from "./CountryCards";
import styles from "../jobs.styles";
export default function JobCatalogue({ country = "" }: { country?: string }) {
  const [search, setSearch] = useState("");
  const data = usePublishedJobs(country);
  const visible = data.openJobs.filter((job) =>
    [job.title, job.employer, job.city]
      .join(" ")
      .toLowerCase()
      .includes(search.toLowerCase()),
  );
  return (
    <section className={cx(`container ${styles.section}`)}>
      {!country && <CountryCards />}
      <div className={cx(styles.toolbar)}>
        <div>
          <label htmlFor="job-search">Search these vacancies</label>
          <input
            id="job-search"
            type="search"
            placeholder="Job title, employer or city"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
        {country && <Link href="/jobs">All countries</Link>}
      </div>
      {data.error ? (
        <p role="alert" className={cx(styles.feedback)}>
          {data.error}{" "}
          <Button onClick={data.retry} variant="secondary">
            Retry
          </Button>
        </p>
      ) : data.loading ? (
        <p role="status" className={cx(styles.loading)}>
          Loading vacancies…
        </p>
      ) : (
        <>
          <p className={cx(styles.resultCount)}>
            {visible.length} {visible.length === 1 ? "vacancy" : "vacancies"}
            {country
              ? " in " + jobCountries.find((c) => c.slug === country)?.name
              : ""}
            {data.hasMore ? " in this batch" : ""}
          </p>
          {visible.length ? (
            <div className={cx(styles.grid)}>
              {visible.map((job) => (
                <JobCard key={job.slug} job={job} />
              ))}
            </div>
          ) : (
            <div className={cx(styles.empty)}>
              <p>
                {search
                  ? "No matching roles in the loaded vacancies. Try another search or load more roles."
                  : "There are no current openings listed here. Check back for new roles."}
              </p>
            </div>
          )}
          {data.hasMore && (
            <div className="mt-7">
              <Button variant="secondary" onClick={data.loadMore}>
                Load more vacancies
              </Button>
              <p className={cx(styles.fine)}>
                Search applies to the vacancies loaded above.
              </p>
            </div>
          )}
        </>
      )}
    </section>
  );
}
