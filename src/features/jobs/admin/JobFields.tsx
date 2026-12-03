import { cx } from "@/lib/class-names";
import AdminField from "@/features/admin/components/AdminField";
import { jobCountries } from "../countries";
import { employmentTypes, type Job } from "../types";
import { closingTimestamp } from "../validation";
import { slugify } from "@/features/blog/types";
import styles from "@/features/admin/admin.styles";
export default function JobFields({
  job,
  onChange,
  locked,
}: {
  job: Job;
  onChange: (job: Job) => void;
  locked: boolean;
}) {
  const change = (key: keyof Job, value: string | boolean | number) =>
    onChange({ ...job, [key]: value });
  return (
    <>
      <section className={cx(styles.card)}>
        <h2>Vacancy details</h2>
        <div className={cx(styles.grid)}>
          <AdminField
            label="Job title"
            value={job.title}
            maxLength={140}
            onChange={(title) =>
              onChange({
                ...job,
                title,
                ...(!locked && (!job.slug || job.slug === slugify(job.title))
                  ? { slug: slugify(title) }
                  : {}),
              })
            }
          />
          <AdminField
            label="Job URL"
            value={job.slug}
            maxLength={100}
            disabled={locked}
            onChange={(value) => change("slug", value)}
            help="The URL stays fixed after the first save."
          />
          <AdminField
            label="Employer"
            value={job.employer}
            maxLength={140}
            onChange={(value) => change("employer", value)}
          />
          <div className={cx(styles.field)}>
            <label htmlFor="job-country">Country</label>
            <select
              id="job-country"
              value={job.country}
              onChange={(e) => change("country", e.target.value)}
            >
              {jobCountries.map((country) => (
                <option key={country.slug} value={country.slug}>
                  {country.name}
                </option>
              ))}
            </select>
          </div>
          <AdminField
            label="City"
            value={job.city}
            maxLength={100}
            onChange={(value) => change("city", value)}
          />
          <div className={cx(styles.field)}>
            <label htmlFor="job-employment">Employment type</label>
            <select
              id="job-employment"
              value={job.employmentType}
              onChange={(e) => change("employmentType", e.target.value)}
            >
              {employmentTypes.map((type) => (
                <option key={type}>{type}</option>
              ))}
            </select>
          </div>
          <AdminField
            label="Experience required"
            value={job.experience}
            maxLength={120}
            onChange={(value) => change("experience", value)}
            help="For example: 2–4 years in a related role."
          />
          <AdminField
            label="Salary (optional)"
            value={job.salary}
            maxLength={120}
            onChange={(value) => change("salary", value)}
            help="Include currency and pay period if supplied by the employer."
          />
          <AdminField
            label="Closing date (India time)"
            type="date"
            value={job.closingDate}
            maxLength={10}
            onChange={(value) =>
              onChange({
                ...job,
                closingDate: value,
                closingAt: closingTimestamp(value),
              })
            }
            help="Applications close at 11:59 PM India time. Leave empty for no fixed deadline."
          />
        </div>
      </section>
      <section className={cx(styles.card)}>
        <h2>Role information</h2>
        {(
          [
            ["summary", "Short summary", 400],
            ["description", "About the role", 10000],
            ["requirements", "Requirements (one per line)", 6000],
            ["benefits", "Benefits (optional, one per line)", 4000],
          ] as const
        ).map(([key, label, maxLength]) => (
          <AdminField
            key={key}
            label={label}
            value={job[key]}
            onChange={(value) => change(key, value)}
            multiline
            maxLength={maxLength}
          />
        ))}
      </section>
      <section className={cx(styles.card)}>
        <h2>Publication settings</h2>
        <label className={cx(styles.check)}>
          <input
            type="checkbox"
            checked={job.featured}
            onChange={(e) => change("featured", e.target.checked)}
          />
          Feature this vacancy on the homepage
        </label>
        <label className={cx(styles.check)}>
          <input
            type="checkbox"
            checked={job.confirmed}
            onChange={(e) => change("confirmed", e.target.checked)}
          />
          I have checked these vacancy details and have permission to publish
          them.
        </label>
        <p className={cx(styles.help)}>
          Country photography is illustrative. Only publish accurate employer
          information and terms.
        </p>
      </section>
    </>
  );
}
