"use client";
import { cx } from "@/lib/class-names";
import { useId } from "react";
import { firebaseConfigured } from "@/lib/firebase";
import { Button } from "@/components/ui/Button";
import FormField from "@/components/ui/FormField";
import { useLeadForm } from "../hooks/useLeadForm";
import type { LeadContext } from "../types";
export type { LeadContext } from "../types";
export default function LeadForm({ context }: { context?: LeadContext }) {
  const formId = useId();
  const {
    content,
    pathways,
    goal,
    country,
    interest,
    section,
    submitting,
    feedback,
    handleSubmit,
    selectGoal,
    requirementsPlaceholder,
  } = useLeadForm(context);
  return (
    <form
      className={cx(
        "ui-lead-form grid [grid-template-columns:repeat(2,_minmax(0,_1fr))] gap-3",
        "[&_.ui-enquiry-submit]:[grid-column:1_/_-1] [&_.ui-enquiry-submit]:w-full",
      )}
      onSubmit={handleSubmit}
      aria-busy={submitting}
    >
      <div
        className={cx(
          "ui-form-honeypot absolute [left:-10000px] [width:1px] [height:1px] overflow-hidden",
        )}
        aria-hidden="true"
      >
        <label htmlFor={`${formId}-website`}>Leave this field empty</label>
        <input
          id={`${formId}-website`}
          name="website"
          autoComplete="off"
          tabIndex={-1}
        />
      </div>
      <FormField id={`${formId}-name`} label="Full Name">
        <input
          id={`${formId}-name`}
          name="name"
          autoComplete="name"
          placeholder="e.g. Ananya Shah"
          required
          minLength={2}
          maxLength={100}
        />
      </FormField>
      <FormField id={`${formId}-phone`} label="Mobile Number">
        <input
          id={`${formId}-phone`}
          name="phone"
          type="tel"
          autoComplete="tel"
          placeholder="+91 98765 43210"
          required
          minLength={7}
          maxLength={20}
        />
      </FormField>
      <FormField id={`${formId}-email`} label="Email Address">
        <input
          id={`${formId}-email`}
          name="email"
          type="email"
          autoComplete="email"
          placeholder="you@example.com"
          required
          maxLength={254}
        />
      </FormField>
      <FormField id={`${formId}-goal`} label="Service Interested In">
        <select
          id={`${formId}-goal`}
          name="goal"
          value={goal}
          onChange={(event) => selectGoal(event.target.value)}
          required
        >
          <option value="" disabled>
            Select a service
          </option>
          {pathways.map((pathway) => (
            <option key={pathway}>{pathway}</option>
          ))}
        </select>
      </FormField>
      <FormField
        id={`${formId}-message`}
        label="Your Requirements"
        optional
        wide
      >
        <textarea
          id={`${formId}-message`}
          name="message"
          rows={2}
          maxLength={2000}
          placeholder={requirementsPlaceholder}
        />
      </FormField>
      <input
        type="hidden"
        name="country"
        value={goal && goal !== "Digital Marketing Solutions" ? country : ""}
      />
      <input type="hidden" name="interest" value={goal ? interest : ""} />
      <input type="hidden" name="section" value={section} />
      {!firebaseConfigured && (
        <p
          className={cx(
            "ui-form-feedback [grid-column:1_/_-1] p-4 [border-radius:6px] [font-size:.9375rem] [background:#edf5ff]",
            "[color:var(--ink)] [&_a]:underline [&.ui-error]:[background:#fff0ed] [&.ui-error]:[color:#8a3025]",
            "[&.ui-error]:[border:1px_solid_#eac8bf] [&.ui-success]:[background:#ecf5e8] [&.ui-success]:[color:#21572e]",
            "[&.ui-success]:[border:1px_solid_#c3dbbb] ui-form-offline",
          )}
          role="status"
        >
          Online form unavailable.{" "}
          <a href={`mailto:${content.brand.email}`}>Email us</a>.
        </p>
      )}
      {feedback && (
        <p
          className={cx(
            "ui-form-feedback [grid-column:1_/_-1] p-4 [border-radius:6px] [font-size:.9375rem] [background:#edf5ff]",
            "[color:var(--ink)] [&_a]:underline [&.ui-error]:[background:#fff0ed] [&.ui-error]:[color:#8a3025]",
            "[&.ui-error]:[border:1px_solid_#eac8bf] [&.ui-success]:[background:#ecf5e8] [&.ui-success]:[color:#21572e]",
            "[&.ui-success]:[border:1px_solid_#c3dbbb]",
            feedback.type === "error" ? "ui-error" : "ui-success",
          )}
          role={feedback.type === "error" ? "alert" : "status"}
        >
          {feedback.text}
        </p>
      )}
      <Button
        className={cx("ui-enquiry-submit")}
        type="submit"
        disabled={submitting || !firebaseConfigured}
      >
        {submitting ? "Sending your enquiry…" : "Enquire Now"}
      </Button>
    </form>
  );
}
