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
import styles from "../jobs.styles";
type Props = { job: Job; preview?: boolean };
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
    <section className={cx(styles.applicationSection)} id="job-application">
      <div className={cx(styles.formLayout)}>
        <div className={cx(styles.formIntro)}>
          <p className={cx(styles.eyebrow)}>JOB APPLICATION</p>
          <h2>Your experience. Your next move.</h2>
          <p>
            Apply for <strong>{job.title}</strong>
            {job.employer ? ` at ${job.employer}` : ""}. Share your experience
            and résumé for this vacancy.
          </p>
          <p className={cx(styles.fine)}>
            You’ll receive an application reference. Keep the reference if you
            contact our team.
          </p>
        </div>
        {receipt ? (
          <div className={cx(styles.success)} role="status">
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
          <form className={cx(styles.form)} onSubmit={submit} aria-busy={busy}>
            <fieldset disabled={busy}>
              <legend>Personal details</legend>
              <div className={cx("form-honeypot")} aria-hidden="true">
                <label htmlFor={id + "honeypot"}>Leave empty</label>
                <input
                  id={id + "honeypot"}
                  name="company-website"
                  tabIndex={-1}
                  autoComplete="off"
                />
              </div>
              <div className={cx(styles.fields)}>
                {field("name", "Full name", "text", 100)}
                {field("email", "Email address", "email", 254)}
                {field("phone", "Phone number", "tel", 20)}
                {field("city", "Current city and country", "text", 120)}
              </div>
            </fieldset>
            <fieldset disabled={busy}>
              <legend>Experience & availability</legend>
              <div className={cx(styles.fields)}>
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
                <div className={cx(styles.wide)}>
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
                <div className={cx(styles.wide)}>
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
              <div className={cx(styles.upload)}>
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
                <p className={cx(styles.fine)}>
                  PDF only, up to 5 MB. Your résumé is private to you and the
                  recruitment team. Please exclude passport and payment details.
                </p>
              </div>
              <label className={cx(styles.check)}>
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
                className={cx(`${styles.feedback} ${styles.error}`)}
              >
                {error}
              </p>
            )}
            {!firebaseConfigured && !preview && (
              <p role="status" className={cx(styles.feedback)}>
                Online applications are not available yet. Contact{" "}
                <a href={"mailto:" + brand.email}>{brand.email}</a> about this
                role.
              </p>
            )}
            {preview && (
              <p className={cx(styles.fine)}>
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
