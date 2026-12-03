import { cx } from "@/lib/class-names";
import AdminField from "@/features/admin/components/AdminField";
import { jobCountries } from "../countries";
import { employmentTypes, type Job } from "../types";
import { closingTimestamp } from "../validation";
import { slugify } from "@/lib/slug";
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
      <section
        className={cx(
          "u-features-admin-admin-card [&.u-features-admin-admin-card]:[background:#fff]",
          "[&.u-features-admin-admin-card]:[border:1px_solid_var(--admin-line)]",
          "[&.u-features-admin-admin-card]:[border-radius:16px] [&.u-features-admin-admin-card]:[padding:26px]",
          "[&.u-features-admin-admin-card]:min-w-0 [&.u-features-admin-admin-card]:mb-6",
          "[&.u-features-admin-admin-card_h2]:[font-size:1.375rem] [&.u-features-admin-admin-card_h2]:mb-5",
          "[&.u-features-admin-admin-card_h3]:[font-size:1.125rem]",
          "[&.u-features-admin-admin-card_>_.u-features-admin-admin-field]:mb-5",
          "[&.u-features-admin-admin-card_>_.u-features-admin-admin-grid]:mb-5",
          "[&.u-features-admin-admin-card_>_p]:[margin-bottom:22px] max-[550px]:[&.u-features-admin-admin-card]:p-5",
        )}
      >
        <h2>Vacancy details</h2>
        <div
          className={cx(
            "u-features-admin-admin-grid [&.u-features-admin-admin-grid]:grid",
            "[&.u-features-admin-admin-grid]:[grid-template-columns:repeat(2,_minmax(0,_1fr))]",
            "[&.u-features-admin-admin-grid]:gap-5 max-[550px]:[&.u-features-admin-admin-grid]:[grid-template-columns:1fr]",
          )}
        >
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
          <div
            className={cx(
              "u-features-admin-admin-field [&.u-features-admin-admin-field]:grid",
              "[&.u-features-admin-admin-field]:[align-content:start] [&.u-features-admin-admin-field]:gap-2",
              "[&.u-features-admin-admin-field]:min-w-0 [&.u-features-admin-admin-field_label]:[font-size:0.875rem]",
              "[&.u-features-admin-admin-field_label]:font-semibold",
            )}
          >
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
          <div
            className={cx(
              "u-features-admin-admin-field [&.u-features-admin-admin-field]:grid",
              "[&.u-features-admin-admin-field]:[align-content:start] [&.u-features-admin-admin-field]:gap-2",
              "[&.u-features-admin-admin-field]:min-w-0 [&.u-features-admin-admin-field_label]:[font-size:0.875rem]",
              "[&.u-features-admin-admin-field_label]:font-semibold",
            )}
          >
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
      <section
        className={cx(
          "u-features-admin-admin-card [&.u-features-admin-admin-card]:[background:#fff]",
          "[&.u-features-admin-admin-card]:[border:1px_solid_var(--admin-line)]",
          "[&.u-features-admin-admin-card]:[border-radius:16px] [&.u-features-admin-admin-card]:[padding:26px]",
          "[&.u-features-admin-admin-card]:min-w-0 [&.u-features-admin-admin-card]:mb-6",
          "[&.u-features-admin-admin-card_h2]:[font-size:1.375rem] [&.u-features-admin-admin-card_h2]:mb-5",
          "[&.u-features-admin-admin-card_h3]:[font-size:1.125rem]",
          "[&.u-features-admin-admin-card_>_.u-features-admin-admin-field]:mb-5",
          "[&.u-features-admin-admin-card_>_.u-features-admin-admin-grid]:mb-5",
          "[&.u-features-admin-admin-card_>_p]:[margin-bottom:22px] max-[550px]:[&.u-features-admin-admin-card]:p-5",
        )}
      >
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
      <section
        className={cx(
          "u-features-admin-admin-card [&.u-features-admin-admin-card]:[background:#fff]",
          "[&.u-features-admin-admin-card]:[border:1px_solid_var(--admin-line)]",
          "[&.u-features-admin-admin-card]:[border-radius:16px] [&.u-features-admin-admin-card]:[padding:26px]",
          "[&.u-features-admin-admin-card]:min-w-0 [&.u-features-admin-admin-card]:mb-6",
          "[&.u-features-admin-admin-card_h2]:[font-size:1.375rem] [&.u-features-admin-admin-card_h2]:mb-5",
          "[&.u-features-admin-admin-card_h3]:[font-size:1.125rem]",
          "[&.u-features-admin-admin-card_>_.u-features-admin-admin-field]:mb-5",
          "[&.u-features-admin-admin-card_>_.u-features-admin-admin-grid]:mb-5",
          "[&.u-features-admin-admin-card_>_p]:[margin-bottom:22px] max-[550px]:[&.u-features-admin-admin-card]:p-5",
        )}
      >
        <h2>Publication settings</h2>
        <label
          className={cx(
            "u-features-admin-admin-check [&.u-features-admin-admin-check]:flex",
            "[&.u-features-admin-admin-check]:items-center [&.u-features-admin-admin-check]:[gap:10px]",
            "[&.u-features-admin-admin-check]:[font-size:0.9375rem] [&.u-features-admin-admin-check]:py-3",
          )}
        >
          <input
            type="checkbox"
            checked={job.featured}
            onChange={(e) => change("featured", e.target.checked)}
          />
          Feature this vacancy on the homepage
        </label>
        <label
          className={cx(
            "u-features-admin-admin-check [&.u-features-admin-admin-check]:flex",
            "[&.u-features-admin-admin-check]:items-center [&.u-features-admin-admin-check]:[gap:10px]",
            "[&.u-features-admin-admin-check]:[font-size:0.9375rem] [&.u-features-admin-admin-check]:py-3",
          )}
        >
          <input
            type="checkbox"
            checked={job.confirmed}
            onChange={(e) => change("confirmed", e.target.checked)}
          />
          I have checked these vacancy details and have permission to publish
          them.
        </label>
        <p
          className={cx(
            "u-features-admin-admin-help [&.u-features-admin-admin-help]:[font-size:0.875rem]",
            "[&.u-features-admin-admin-help]:[color:#536c73] [&.u-features-admin-admin-help]:[line-height:1.6]",
            "[&.u-features-admin-admin-help]:m-0",
          )}
        >
          Country photography is illustrative. Only publish accurate employer
          information and terms.
        </p>
      </section>
    </>
  );
}
