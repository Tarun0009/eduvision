"use client";
import { cx } from "@/lib/class-names";
import { useState } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/Button";
import { jobCountries } from "../countries";
import { usePublishedJobs } from "../hooks/usePublishedJobs";
import JobCard from "./JobCard";
import CountryCards from "./CountryCards";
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
    <section
      className={cx(
        "ui-container [width:min(1184px,_calc(100%_-_64px))] mx-auto max-[800px]:[width:calc(100%_-_40px)]",
        "u-features-jobs-jobs-section [&.u-features-jobs-jobs-section]:py-19",
        "[&.u-features-jobs-jobs-section]:[background:#fff] [&.u-features-jobs-jobs-section]:[scroll-margin-top:120px]",
        "max-[700px]:[&.u-features-jobs-jobs-section]:py-12",
      )}
    >
      {!country && <CountryCards />}
      <div
        className={cx(
          "u-features-jobs-jobs-toolbar [&.u-features-jobs-jobs-toolbar]:flex [&.u-features-jobs-jobs-toolbar]:[gap:18px]",
          "[&.u-features-jobs-jobs-toolbar]:items-end [&.u-features-jobs-jobs-toolbar]:flex-wrap",
          "[&.u-features-jobs-jobs-toolbar]:[margin-bottom:26px] [&.u-features-jobs-jobs-toolbar_>_div]:[flex:1]",
          "[&.u-features-jobs-jobs-toolbar_>_div]:[min-width:200px] [&.u-features-jobs-jobs-toolbar_label]:block",
          "[&.u-features-jobs-jobs-toolbar_label]:[font-size:0.875rem]",
          "[&.u-features-jobs-jobs-toolbar_label]:font-semibold [&.u-features-jobs-jobs-toolbar_label]:mb-2",
        )}
      >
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
        <p
          role="alert"
          className={cx(
            "u-features-jobs-jobs-feedback [&.u-features-jobs-jobs-feedback]:p-4",
            "[&.u-features-jobs-jobs-feedback]:[border:1px_solid_#bdd4cd]",
            "[&.u-features-jobs-jobs-feedback]:[border-radius:10px] [&.u-features-jobs-jobs-feedback]:[margin:20px_0]",
            "[&.u-features-jobs-jobs-feedback]:[font-size:0.9375rem]",
          )}
        >
          {data.error}{" "}
          <Button onClick={data.retry} variant="secondary">
            Retry
          </Button>
        </p>
      ) : data.loading ? (
        <p
          role="status"
          className={cx(
            "u-features-jobs-jobs-loading [&.u-features-jobs-jobs-loading]:[padding:28px_0]",
            "[&.u-features-jobs-jobs-loading]:[color:#526a74]",
          )}
        >
          Loading vacancies…
        </p>
      ) : (
        <>
          <p
            className={cx(
              "u-features-jobs-jobs-resultCount [&.u-features-jobs-jobs-resultCount]:[font-size:0.875rem]",
              "[&.u-features-jobs-jobs-resultCount]:[margin:20px_0]",
            )}
          >
            {visible.length} {visible.length === 1 ? "vacancy" : "vacancies"}
            {country
              ? " in " + jobCountries.find((c) => c.slug === country)?.name
              : ""}
            {data.hasMore ? " in this batch" : ""}
          </p>
          {visible.length ? (
            <div
              className={cx(
                "u-features-jobs-jobs-grid [&.u-features-jobs-jobs-grid]:grid",
                "[&.u-features-jobs-jobs-grid]:[grid-template-columns:repeat(3,_minmax(0,_1fr))]",
                "[&.u-features-jobs-jobs-grid]:gap-6",
                "max-[1050px]:[&.u-features-jobs-jobs-grid]:[grid-template-columns:repeat(2,_minmax(0,_1fr))]",
                "max-[700px]:[&.u-features-jobs-jobs-grid]:[grid-template-columns:1fr]",
              )}
            >
              {visible.map((job) => (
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
              <p
                className={cx(
                  "u-features-jobs-jobs-fine [&.u-features-jobs-jobs-fine]:[font-size:0.8125rem]",
                  "[&.u-features-jobs-jobs-fine]:[line-height:1.7] [&.u-features-jobs-jobs-fine]:[color:#58707a]",
                )}
              >
                Search applies to the vacancies loaded above.
              </p>
            </div>
          )}
        </>
      )}
    </section>
  );
}
