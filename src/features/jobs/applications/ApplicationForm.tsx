"use client";
import { cx } from "@/lib/class-names";
import { useId, useRef, useState, type FormEvent } from "react";
import Link from "next/link";
import FormField from "@/components/ui/FormField";
import { Button } from "@/components/ui/Button";
import { firebaseConfigured } from "@/lib/firebase";
import { useSiteContent } from "@/components/providers/ContentProvider";
import {
  applicationReference,
  availabilityOptions,
  emptyApplicant,
  type Applicant,
  type Job,
} from "../types";
import { validateApplicant, validateResume } from "../validation";
import { submitApplication } from "./submitApplication";
import { submitSampleApplication } from "./sample-store";
type Props = {
  job: Job;
  preview?: boolean;
};
export default function ApplicationForm({ job, preview = false }: Props) {
  const id = useId(),
    lock = useRef(false),
    { brand } = useSiteContent();
  const [value, setValue] = useState(emptyApplicant),
    [resume, setResume] = useState<File | null>(null),
    [busy, setBusy] = useState(false),
    [error, setError] = useState(""),
    [receipt, setReceipt] = useState("");
  const change = (key: keyof Applicant, next: string | boolean) =>
    setValue((p) => ({ ...p, [key]: next }));
  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (lock.current) return;
    const form = event.currentTarget;
    if (new FormData(form).get("company-website")) return;
    setError("");
    const errors = validateApplicant(value);
    if (errors.length) {
      setError(errors.join(" "));
      return;
    }
    if (!resume) {
      setError("Please attach your résumé as a PDF.");
      return;
    }
    lock.current = true;
    setBusy(true);
    try {
      await validateResume(resume);
      const reference = preview
        ? submitSampleApplication(job, value, resume)
        : await submitApplication(job, value, resume);
      setReceipt(reference);
      setValue(emptyApplicant());
      setResume(null);
    } catch (e) {
      setError(
        e instanceof Error
          ? e.message
          : "We couldn’t submit your application. Please try again.",
      );
    } finally {
      lock.current = false;
      setBusy(false);
    }
  }
  const field = (
    key: Exclude<keyof Applicant, "consent" | "availability">,
    label: string,
    type = "text",
    maxLength = 140,
    required = true,
  ) => (
    <FormField key={key} id={id + key} label={label} optional={!required}>
      <input
        id={id + key}
        name={key}
        type={type}
        value={value[key]}
        maxLength={maxLength}
        required={required}
        autoComplete={
          key === "name"
            ? "name"
            : key === "email"
              ? "email"
              : key === "phone"
                ? "tel"
                : "off"
        }
        onChange={(e) => change(key, e.target.value)}
      />
    </FormField>
  );
  return (
    <section
      className={cx(
        "u-features-jobs-jobs-applicationSection [&.u-features-jobs-jobs-applicationSection]:[padding-block:56px_80px]",
        "[&.u-features-jobs-jobs-applicationSection]:[border-top:1px_solid_#dce7e3]",
        "[&.u-features-jobs-jobs-applicationSection]:[scroll-margin-top:125px]",
      )}
      id="job-application"
    >
      <div
        className={cx(
          "u-features-jobs-jobs-formLayout [&.u-features-jobs-jobs-formLayout]:grid",
          "[&.u-features-jobs-jobs-formLayout]:[grid-template-columns:minmax(0,_0.7fr)_minmax(0,_1.3fr)]",
          "[&.u-features-jobs-jobs-formLayout]:gap-16 [&.u-features-jobs-jobs-formLayout]:items-start",
          "max-[1050px]:[&.u-features-jobs-jobs-formLayout]:gap-8",
          "max-[700px]:[&.u-features-jobs-jobs-formLayout]:[grid-template-columns:1fr]",
        )}
      >
        <div
          className={cx(
            "u-features-jobs-jobs-formIntro [&.u-features-jobs-jobs-formIntro]:sticky",
            "[&.u-features-jobs-jobs-formIntro]:[top:130px] [&.u-features-jobs-jobs-formIntro_h2]:[font-size:2.25rem]",
            "[&.u-features-jobs-jobs-formIntro_h2]:[line-height:1.15]",
            "[&.u-features-jobs-jobs-formIntro_h2]:[letter-spacing:-0.035em] [&.u-features-jobs-jobs-formIntro_h2]:mb-5",
            "max-[700px]:[&.u-features-jobs-jobs-formIntro]:static",
            "max-[700px]:[&.u-features-jobs-jobs-formIntro_h2]:[font-size:1.9rem]",
          )}
        >
          <p
            className={cx(
              "u-features-jobs-jobs-eyebrow [&.u-features-jobs-jobs-eyebrow]:[color:#08676b]",
              "[&.u-features-jobs-jobs-eyebrow]:[font-size:0.8125rem] [&.u-features-jobs-jobs-eyebrow]:font-semibold",
              "[&.u-features-jobs-jobs-eyebrow]:[letter-spacing:0.06em] [&.u-features-jobs-jobs-eyebrow]:[margin-bottom:14px]",
            )}
          >
            JOB APPLICATION
          </p>
          <h2>Your experience. Your next move.</h2>
          <p>
            Apply for <strong>{job.title}</strong>
            {job.employer ? ` at ${job.employer}` : ""}. Share your experience
            and résumé for this vacancy.
          </p>
          <p
            className={cx(
              "u-features-jobs-jobs-fine [&.u-features-jobs-jobs-fine]:[font-size:0.8125rem]",
              "[&.u-features-jobs-jobs-fine]:[line-height:1.7] [&.u-features-jobs-jobs-fine]:[color:#58707a]",
            )}
          >
            You’ll receive an application reference. Keep the reference if you
            contact our team.
          </p>
        </div>
        {receipt ? (
          <div
            className={cx(
              "u-features-jobs-jobs-success [&.u-features-jobs-jobs-success]:[padding:30px]",
              "[&.u-features-jobs-jobs-success]:[border:1px_solid_#a8c9ba]",
              "[&.u-features-jobs-jobs-success]:[border-radius:18px] [&.u-features-jobs-jobs-success_h3]:[font-size:1.5rem]",
            )}
            role="status"
          >
            <h3>
              {preview ? "Application preview saved" : "Application received"}
            </h3>
            <p>
              {preview
                ? "Your details were saved in this tab. No application or résumé was sent."
                : "Your application has been saved for review."}
            </p>
            <p>
              Reference: <strong>{applicationReference(receipt)}</strong>
            </p>
          </div>
        ) : (
          <form
            className={cx(
              "u-features-jobs-jobs-form [&.u-features-jobs-jobs-form]:[border:1px_solid_#d6e3df]",
              "[&.u-features-jobs-jobs-form]:[border-radius:20px] [&.u-features-jobs-jobs-form]:p-8",
              "[&.u-features-jobs-jobs-form]:min-w-0 [&.u-features-jobs-jobs-form]:[background:#fff]",
              "[&.u-features-jobs-jobs-form_fieldset]:p-0 [&.u-features-jobs-jobs-form_fieldset]:[border:0]",
              "[&.u-features-jobs-jobs-form_fieldset]:[margin:0_0_28px] [&.u-features-jobs-jobs-form_fieldset]:min-w-0",
              "[&.u-features-jobs-jobs-form_legend]:[font-size:1.125rem] [&.u-features-jobs-jobs-form_legend]:font-semibold",
              "[&.u-features-jobs-jobs-form_legend]:mb-5 max-[700px]:[&.u-features-jobs-jobs-form]:[padding:22px]",
            )}
            onSubmit={submit}
            aria-busy={busy}
          >
            <fieldset disabled={busy}>
              <legend>Personal details</legend>
              <div
                className={cx(
                  "ui-form-honeypot absolute [left:-10000px] [width:1px] [height:1px] overflow-hidden",
                )}
                aria-hidden="true"
              >
                <label htmlFor={id + "honeypot"}>Leave empty</label>
                <input
                  id={id + "honeypot"}
                  name="company-website"
                  tabIndex={-1}
                  autoComplete="off"
                />
              </div>
              <div
                className={cx(
                  "u-features-jobs-jobs-fields [&.u-features-jobs-jobs-fields]:grid",
                  "[&.u-features-jobs-jobs-fields]:[grid-template-columns:repeat(2,_minmax(0,_1fr))]",
                  "[&.u-features-jobs-jobs-fields]:gap-5 [&.u-features-jobs-jobs-fields_>_div]:min-w-0",
                  "max-[700px]:[&.u-features-jobs-jobs-fields]:[grid-template-columns:1fr]",
                )}
              >
                {field("name", "Full name", "text", 100)}
                {field("email", "Email address", "email", 254)}
                {field("phone", "Phone number", "tel", 20)}
                {field("city", "Current city and country", "text", 120)}
              </div>
            </fieldset>
            <fieldset disabled={busy}>
              <legend>Experience & availability</legend>
              <div
                className={cx(
                  "u-features-jobs-jobs-fields [&.u-features-jobs-jobs-fields]:grid",
                  "[&.u-features-jobs-jobs-fields]:[grid-template-columns:repeat(2,_minmax(0,_1fr))]",
                  "[&.u-features-jobs-jobs-fields]:gap-5 [&.u-features-jobs-jobs-fields_>_div]:min-w-0",
                  "max-[700px]:[&.u-features-jobs-jobs-fields]:[grid-template-columns:1fr]",
                )}
              >
                {field("qualification", "Highest qualification", "text", 200)}
                {field(
                  "currentRole",
                  "Current or most recent role",
                  "text",
                  140,
                )}
                {field("experience", "Years of experience", "text", 2)}
                <FormField
                  id={id + "availability"}
                  label="Availability to join"
                >
                  <select
                    id={id + "availability"}
                    required
                    value={value.availability}
                    onChange={(e) => change("availability", e.target.value)}
                  >
                    <option value="">Select availability</option>
                    {availabilityOptions.map((item) => (
                      <option key={item}>{item}</option>
                    ))}
                  </select>
                </FormField>
                <div
                  className={cx(
                    "u-features-jobs-jobs-wide [&.u-features-jobs-jobs-wide]:[grid-column:1/-1]",
                  )}
                >
                  <FormField id={id + "skills"} label="Relevant skills">
                    <textarea
                      id={id + "skills"}
                      value={value.skills}
                      required
                      maxLength={1000}
                      rows={3}
                      onChange={(e) => change("skills", e.target.value)}
                    />
                  </FormField>
                </div>
                <div
                  className={cx(
                    "u-features-jobs-jobs-wide [&.u-features-jobs-jobs-wide]:[grid-column:1/-1]",
                  )}
                >
                  <FormField
                    id={id + "message"}
                    label="Message for the recruitment team"
                    optional
                  >
                    <textarea
                      id={id + "message"}
                      value={value.message}
                      maxLength={2000}
                      rows={3}
                      onChange={(e) => change("message", e.target.value)}
                    />
                  </FormField>
                </div>
              </div>
            </fieldset>
            <fieldset disabled={busy}>
              <legend>Your résumé</legend>
              <div
                className={cx(
                  "u-features-jobs-jobs-upload [&.u-features-jobs-jobs-upload]:[padding:22px]",
                  "[&.u-features-jobs-jobs-upload]:[border:1px_dashed_#9cbcb4]",
                  "[&.u-features-jobs-jobs-upload]:[border-radius:12px] [&.u-features-jobs-jobs-upload]:mb-4",
                  "[&.u-features-jobs-jobs-upload_label]:block [&.u-features-jobs-jobs-upload_label]:font-semibold",
                  "[&.u-features-jobs-jobs-upload_label]:mb-3 [&.u-features-jobs-jobs-upload_input]:[font-size:0.9375rem]",
                  "[&.u-features-jobs-jobs-upload_input]:p-2 [&.u-features-jobs-jobs-upload_input]:[max-width:100%]",
                  "[&.u-features-jobs-jobs-upload_p]:[margin:12px_0_0]",
                )}
              >
                <label htmlFor={id + "resume"}>Upload résumé (PDF)</label>
                <input
                  id={id + "resume"}
                  type="file"
                  accept="application/pdf,.pdf"
                  required
                  onChange={async (e) => {
                    const input = e.currentTarget,
                      file = input.files?.[0];
                    setError("");
                    setResume(null);
                    if (!file) return;
                    try {
                      await validateResume(file);
                      setResume(file);
                    } catch (e) {
                      input.value = "";
                      setError(
                        e instanceof Error ? e.message : "Choose a valid PDF.",
                      );
                    }
                  }}
                />
                <p
                  className={cx(
                    "u-features-jobs-jobs-fine [&.u-features-jobs-jobs-fine]:[font-size:0.8125rem]",
                    "[&.u-features-jobs-jobs-fine]:[line-height:1.7] [&.u-features-jobs-jobs-fine]:[color:#58707a]",
                  )}
                >
                  PDF only, up to 5 MB. Your résumé is private to you and the
                  recruitment team. Please exclude passport and payment details.
                </p>
              </div>
              <label
                className={cx(
                  "u-features-jobs-jobs-check [&.u-features-jobs-jobs-check]:flex [&.u-features-jobs-jobs-check]:items-start",
                  "[&.u-features-jobs-jobs-check]:gap-3 [&.u-features-jobs-jobs-check]:[font-size:0.875rem]",
                  "[&.u-features-jobs-jobs-check]:[line-height:1.7] [&.u-features-jobs-jobs-check_input]:[min-height:0]",
                  "[&.u-features-jobs-jobs-check_input]:[width:18px] [&.u-features-jobs-jobs-check_input]:[height:18px]",
                  "[&.u-features-jobs-jobs-check_input]:[flex-shrink:0] [&.u-features-jobs-jobs-check_input]:[margin-top:5px]",
                )}
              >
                <input
                  type="checkbox"
                  required
                  checked={value.consent}
                  onChange={(e) => change("consent", e.target.checked)}
                />
                <span>
                  I agree that Eduvision may review my application and résumé
                  and contact me about this role.{" "}
                  <Link href="/privacy-policy">Privacy notice</Link>
                </span>
              </label>
            </fieldset>
            {error && (
              <p
                role="alert"
                className={cx(
                  "u-features-jobs-jobs-feedback [&.u-features-jobs-jobs-feedback]:p-4",
                  "[&.u-features-jobs-jobs-feedback]:[border:1px_solid_#bdd4cd]",
                  "[&.u-features-jobs-jobs-feedback]:[border-radius:10px] [&.u-features-jobs-jobs-feedback]:[margin:20px_0]",
                  "[&.u-features-jobs-jobs-feedback]:[font-size:0.9375rem]",
                  "u-features-jobs-jobs-error [&.u-features-jobs-jobs-error]:[color:#8b3027]",
                  "[&.u-features-jobs-jobs-error]:[border-color:#e4bcb5]",
                )}
              >
                {error}
              </p>
            )}
            {!firebaseConfigured && !preview && (
              <p
                role="status"
                className={cx(
                  "u-features-jobs-jobs-feedback [&.u-features-jobs-jobs-feedback]:p-4",
                  "[&.u-features-jobs-jobs-feedback]:[border:1px_solid_#bdd4cd]",
                  "[&.u-features-jobs-jobs-feedback]:[border-radius:10px] [&.u-features-jobs-jobs-feedback]:[margin:20px_0]",
                  "[&.u-features-jobs-jobs-feedback]:[font-size:0.9375rem]",
                )}
              >
                Online applications are not available yet. Contact{" "}
                <a href={"mailto:" + brand.email}>{brand.email}</a> about this
                role.
              </p>
            )}
            {preview && (
              <p
                className={cx(
                  "u-features-jobs-jobs-fine [&.u-features-jobs-jobs-fine]:[font-size:0.8125rem]",
                  "[&.u-features-jobs-jobs-fine]:[line-height:1.7] [&.u-features-jobs-jobs-fine]:[color:#58707a]",
                )}
              >
                Online submissions are not enabled yet. Preview details stay in
                this tab and your résumé is not uploaded.
              </p>
            )}
            <Button
              type="submit"
              disabled={busy || (!firebaseConfigured && !preview)}
            >
              {busy
                ? "Submitting application…"
                : preview
                  ? "Try application preview"
                  : "Submit job application"}
            </Button>
          </form>
        )}
      </div>
    </section>
  );
}
