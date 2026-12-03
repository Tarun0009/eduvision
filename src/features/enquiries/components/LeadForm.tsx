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
      className={cx("lead-form")}
      onSubmit={handleSubmit}
      aria-busy={submitting}
    >
      <div className={cx("form-honeypot")} aria-hidden="true">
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
        <p className={cx("form-feedback form-offline")} role="status">
          Online form unavailable.{" "}
          <a href={`mailto:${content.brand.email}`}>Email us</a>.
        </p>
      )}
      {feedback && (
        <p
          className={cx(`form-feedback ${feedback.type}`)}
          role={feedback.type === "error" ? "alert" : "status"}
        >
          {feedback.text}
        </p>
      )}
      <Button
        className={cx("enquiry-submit")}
        type="submit"
        disabled={submitting || !firebaseConfigured}
      >
        {submitting ? "Sending your enquiry…" : "Enquire Now"}
      </Button>
    </form>
  );
}
