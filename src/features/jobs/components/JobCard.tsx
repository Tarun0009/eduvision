import { cx } from "@/lib/class-names";
import Link from "next/link";
import { jobCountry } from "../countries";
import { isJobOpen, type Job } from "../types";
import JobApplicationDialog from "../applications/JobApplicationDialog";
export default function JobCard({
  job,
  preview = false,
}: {
  job: Job;
  preview?: boolean;
}) {
  const country = jobCountry(job.country);
  const actionClasses =
    "relative z-10 inline-flex min-h-11 items-center justify-center rounded-xl border border-[#c6dcd6] px-3 py-2.5 text-center text-sm font-semibold leading-[1.4] text-[#08676b] transition-[background-color,border-color,color,box-shadow] duration-300 hover:border-[#08676b] hover:bg-[#eef5f3] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#08676b] motion-reduce:transition-none";
  return (
    <article
      className={cx(
        "group relative flex min-h-[260px] min-w-0 flex-col gap-5 rounded-[20px] border border-[#d8e4e2] bg-white p-6",
        "shadow-[0_3px_14px_#12364205] transition-[translate,border-color,box-shadow] duration-300 ease-out",
        "focus-within:border-[#438e84] focus-within:shadow-[0_18px_40px_-12px_#12364230]",
        "motion-safe:hover:-translate-y-1.5 hover:border-[#438e84] hover:shadow-[0_18px_40px_-12px_#12364230]",
        "motion-reduce:transition-none sm:min-h-[280px] sm:p-7",
      )}
    >
      <div className={cx("flex items-start justify-between gap-5")}>
        <div className={cx("min-w-0")}>
          <p className={cx("mb-2.5 text-sm leading-relaxed text-[#58707a]")}>
            {[job.city, country?.name].filter(Boolean).join(", ")}
          </p>
          <h3
            className={cx(
              "m-0 text-[1.375rem] leading-snug font-semibold tracking-[-0.025em] text-[#123158] transition-colors",
              "duration-300 group-hover:text-[#08676b] group-focus-within:text-[#08676b] [overflow-wrap:anywhere]",
              "motion-reduce:transition-none",
            )}
          >
            {preview ? (
              job.title
            ) : (
              <Link
                className={cx(
                  "after:absolute after:inset-0 after:rounded-[20px] after:content-[''] focus-visible:outline-none",
                  "focus-visible:after:outline-2 focus-visible:after:outline-offset-4 focus-visible:after:outline-[#08676b]",
                )}
                href={"/jobs/" + job.slug}
              >
                {job.title}
              </Link>
            )}
          </h3>
        </div>
        {country && (
          <div
            className={cx(
              "size-18 shrink-0 overflow-hidden rounded-2xl sm:size-20",
            )}
          >
            <img
              className={cx(
                "size-full object-cover transition-transform duration-500 ease-out motion-safe:group-hover:scale-110",
                "motion-safe:group-focus-within:scale-110 motion-reduce:transition-none",
              )}
              src={country.image.src}
              alt=""
              width={80}
              height={80}
              loading="lazy"
            />
          </div>
        )}
      </div>
      {job.employer && (
        <p className={cx("m-0 text-sm leading-relaxed text-[#58707a]")}>
          {job.employer}
        </p>
      )}
      <div
        className={cx(
          "flex flex-wrap items-center gap-2 text-[0.8125rem] leading-relaxed text-[#365766]",
        )}
      >
        {job.experience && (
          <span className="rounded-lg border border-[#dce7e3] px-3 py-1.5">
            {job.experience} experience
          </span>
        )}
        {job.employmentType && (
          <span className="rounded-lg border border-[#dce7e3] px-3 py-1.5">
            {job.employmentType}
          </span>
        )}
      </div>
      <div
        className={cx(
          "mt-auto grid gap-3 border-t border-[#e3eae7] pt-5 transition-colors",
          "duration-300 group-hover:border-[#bfd8d1] motion-reduce:transition-none",
        )}
      >
        {job.salary && (
          <p className={cx("m-0 text-sm font-semibold")}>{job.salary}</p>
        )}
        <div className="grid grid-cols-2 items-stretch gap-2">
          {preview ? (
            <span className={actionClasses}>View details</span>
          ) : (
            <Link
              className={actionClasses}
              href={"/jobs/" + job.slug}
              aria-label={"View " + job.title + " in " + country?.name}
            >
              View details
            </Link>
          )}
          {(preview || isJobOpen(job)) && (
            <JobApplicationDialog
              key={job.slug}
              job={job}
              preview={preview}
              compact
            />
          )}
        </div>
      </div>
    </article>
  );
}
