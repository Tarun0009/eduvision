import { cx } from "@/lib/class-names";
import JobApplicationDialog from "../applications/JobApplicationDialog";
import { jobCountry } from "../countries";
import { isJobOpen, type Job } from "../types";
export default function JobDetails({
  job,
  preview = false,
}: {
  job: Job;
  preview?: boolean;
}) {
  const open = isJobOpen(job);
  return (
    <div
      className={cx(
        "u-features-jobs-jobs-detail [&.u-features-jobs-jobs-detail]:[padding-block:52px_72px]",
        "[&.u-features-jobs-jobs-detail]:grid",
        "[&.u-features-jobs-jobs-detail]:[grid-template-columns:minmax(0,_1fr)_330px]",
        "[&.u-features-jobs-jobs-detail]:gap-16 [&.u-features-jobs-jobs-detail]:items-start",
        "max-[1050px]:[&.u-features-jobs-jobs-detail]:gap-8",
        "max-[1050px]:[&.u-features-jobs-jobs-detail]:[grid-template-columns:minmax(0,_1fr)_280px]",
        "max-[700px]:[&.u-features-jobs-jobs-detail]:[grid-template-columns:1fr]",
        "max-[700px]:[&.u-features-jobs-jobs-detail]:py-9 max-[700px]:[&.u-features-jobs-jobs-detail]:[gap:22px]",
      )}
    >
      <div
        className={cx(
          "u-features-jobs-jobs-copy [&.u-features-jobs-jobs-copy_h2]:[font-size:1.75rem]",
          "[&.u-features-jobs-jobs-copy_h2]:[line-height:1.3] [&.u-features-jobs-jobs-copy_h2]:[margin-bottom:18px]",
          "[&.u-features-jobs-jobs-copy_section]:mb-9 [&.u-features-jobs-jobs-copy_p]:whitespace-pre-line",
          "[&.u-features-jobs-jobs-copy_p]:[line-height:1.85] [&.u-features-jobs-jobs-copy_ul]:[padding-left:22px]",
          "[&.u-features-jobs-jobs-copy_ul]:list-disc [&.u-features-jobs-jobs-copy_ul]:[line-height:1.85]",
          "[&.u-features-jobs-jobs-copy_li]:[margin-bottom:10px]",
        )}
      >
        <section>
          <h2>About the role</h2>
          <p>{job.description}</p>
        </section>
        <section>
          <h2>What you’ll need</h2>
          <ul>
            {job.requirements
              .split("\n")
              .filter(Boolean)
              .map((text, i) => (
                <li key={i}>{text}</li>
              ))}
          </ul>
        </section>
        {job.benefits && (
          <section>
            <h2>Role benefits</h2>
            <ul>
              {job.benefits
                .split("\n")
                .filter(Boolean)
                .map((text, i) => (
                  <li key={i}>{text}</li>
                ))}
            </ul>
          </section>
        )}
        <p
          className={cx(
            "u-features-jobs-jobs-fine [&.u-features-jobs-jobs-fine]:[font-size:0.8125rem]",
            "[&.u-features-jobs-jobs-fine]:[line-height:1.7] [&.u-features-jobs-jobs-fine]:[color:#58707a]",
          )}
        >
          Applications are reviewed against the role’s requirements. Employment
          offers and visa approvals are not guaranteed.
        </p>
      </div>
      <aside
        className={cx(
          "u-features-jobs-jobs-summary [&.u-features-jobs-jobs-summary]:sticky",
          "[&.u-features-jobs-jobs-summary]:[top:130px] [&.u-features-jobs-jobs-summary]:[border:1px_solid_#d5e3df]",
          "[&.u-features-jobs-jobs-summary]:[border-radius:20px] [&.u-features-jobs-jobs-summary]:p-7",
          "[&.u-features-jobs-jobs-summary_dl]:grid [&.u-features-jobs-jobs-summary_dl]:gap-5",
          "[&.u-features-jobs-jobs-summary_dl]:[margin:0_0_26px] [&.u-features-jobs-jobs-summary_dt]:[font-size:0.8125rem]",
          "[&.u-features-jobs-jobs-summary_dt]:[color:#526a74] [&.u-features-jobs-jobs-summary_dt]:[margin-bottom:3px]",
          "[&.u-features-jobs-jobs-summary_dd]:m-0 [&.u-features-jobs-jobs-summary_dd]:font-semibold",
          "[&.u-features-jobs-jobs-summary_a]:w-full max-[700px]:[&.u-features-jobs-jobs-summary]:static",
        )}
      >
        <dl>
          {[
            ...(job.employer ? [["Employer", job.employer]] : []),
            ["Location", job.city + ", " + jobCountry(job.country)?.name],
            ["Employment", job.employmentType],
            ["Experience", job.experience],
            ...(job.salary ? [["Salary", job.salary]] : []),
            ...(job.closingDate
              ? [["Apply by", job.closingDate + " (India time)"]]
              : []),
          ].map(([label, value]) => (
            <div key={label}>
              <dt>{label}</dt>
              <dd>{value}</dd>
            </div>
          ))}
        </dl>
        {preview && (
          <p
            className={cx(
              "u-features-jobs-jobs-fine [&.u-features-jobs-jobs-fine]:[font-size:0.8125rem]",
              "[&.u-features-jobs-jobs-fine]:[line-height:1.7] [&.u-features-jobs-jobs-fine]:[color:#58707a]",
            )}
          >
            Preview only. This vacancy has not been submitted as an application.
          </p>
        )}
        {preview || open ? (
          <JobApplicationDialog key={job.slug} job={job} preview={preview} />
        ) : (
          <p
            className={cx(
              "u-features-jobs-jobs-status [&.u-features-jobs-jobs-status]:[align-self:flex-start]",
              "[&.u-features-jobs-jobs-status]:inline-block [&.u-features-jobs-jobs-status]:[padding:5px_12px]",
              "[&.u-features-jobs-jobs-status]:[border:1px_solid_#a9c9bd] [&.u-features-jobs-jobs-status]:[border-radius:30px]",
              "[&.u-features-jobs-jobs-status]:[color:#08676b] [&.u-features-jobs-jobs-status]:[font-size:0.8125rem]",
              "[&.u-features-jobs-jobs-status]:font-semibold",
            )}
          >
            Applications closed
          </p>
        )}
      </aside>
    </div>
  );
}
