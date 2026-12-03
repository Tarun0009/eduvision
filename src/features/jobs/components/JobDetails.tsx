import { cx } from "@/lib/class-names";
import { ButtonLink } from "@/components/ui/Button";
import { jobCountry } from "../countries";
import { isJobOpen, type Job } from "../types";
import styles from "../jobs.styles";
export default function JobDetails({
  job,
  preview = false,
}: {
  job: Job;
  preview?: boolean;
}) {
  const open = isJobOpen(job);
  return (
    <div className={cx(styles.detail)}>
      <div className={cx(styles.copy)}>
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
        <p className={cx(styles.fine)}>
          Applications are reviewed against the role’s requirements. Employment
          offers and visa approvals are not guaranteed.
        </p>
      </div>
      <aside className={cx(styles.summary)}>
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
        {preview ? (
          <p className={cx(styles.fine)}>
            Preview only. This vacancy has not been submitted as an application.
          </p>
        ) : open ? (
          <ButtonLink href="#job-application">Apply for this job</ButtonLink>
        ) : (
          <p className={cx(styles.status)}>Applications closed</p>
        )}
      </aside>
    </div>
  );
}
