"use client";

import { useId, useState, type FormEvent } from "react";
import { addDoc, collection, serverTimestamp } from "firebase/firestore";
import { db, firebaseConfigured } from "@/lib/firebase";
import { useSiteContent } from "./ContentProvider";

export type LeadContext = {
  goal?: string;
  country?: string;
  interest?: string;
  section?: string;
};

export default function LeadForm({ context }: { context?: LeadContext }) {
  const formId = useId();
  const content = useSiteContent();
  const pathways = content.contact.goals;
  const countries = [...new Set([...content.study.countries, ...content.work.countries].map((item) => item.country))];
  const [submitting, setSubmitting] = useState(false);
  const [feedback, setFeedback] = useState<{ type: "error" | "success"; text: string } | null>(null);
  const [goalOverride, setGoal] = useState<string | null>(null);
  const [countryOverride, setCountry] = useState<string | null>(null);
  const [interestOverride, setInterest] = useState<string | null>(null);
  const requestedGoal = goalOverride ?? (context?.goal || ({ "study-in-india": "Study in India", "digital-marketing": "Digital marketing" }[context?.section ?? ""] ?? ""));
  const goal = pathways.includes(requestedGoal) ? requestedGoal : "";
  const country = countryOverride ?? context?.country ?? "";
  const interest = interestOverride ?? context?.interest ?? "";
  const [section, setSection] = useState(context?.section ?? "");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setFeedback(null);
    const form = event.currentTarget;

    if (!db) {
      setFeedback({
        type: "error",
        text: `Enquiries are temporarily unavailable. Please email ${content.brand.email}.`,
      });
      return;
    }

    const formData = new FormData(form);
    const name = String(formData.get("name") ?? "").trim();
    const email = String(formData.get("email") ?? "").trim();
    const phone = String(formData.get("phone") ?? "").trim();
    const selectedGoal = String(formData.get("goal") ?? "");
    const selectedCountry = String(formData.get("country") ?? "");
    const selectedInterest = String(formData.get("interest") ?? "").trim();
    const selectedSection = String(formData.get("section") ?? "");

    if (name.length < 2) {
      setFeedback({ type: "error", text: "Please enter a name with at least two characters." });
      return;
    }

    setSubmitting(true);
    try {
      const enquiry = await addDoc(collection(db, "leads"), {
        name,
        email,
        phone,
        goal: selectedGoal,
        country: selectedCountry,
        interest: selectedInterest,
        section: selectedSection,
        sourcePath: window.location.pathname.slice(0, 200),
        status: "new",
        createdAt: serverTimestamp(),
      });
      form.reset();
      setGoal("");
      setCountry("");
      setInterest("");
      setSection("");
      setFeedback({ type: "success", text: `${content.contact.successMessage} Your reference: ${enquiry.id}.` });
    } catch (error) {
      console.error("Unable to submit the enquiry.", error);
      setFeedback({
        type: "error",
        text: `We couldn’t send your enquiry just now. Please try again or email ${content.brand.email}.`,
      });
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <form className="lead-form" onSubmit={handleSubmit}>
      <div className="field">
        <label htmlFor={`${formId}-name`}>Your name</label>
        <input id={`${formId}-name`} name="name" autoComplete="name" placeholder="e.g. Ananya Shah" required minLength={2} maxLength={100} />
      </div>
      <div className="field">
        <label htmlFor={`${formId}-phone`}>Phone number</label>
        <input id={`${formId}-phone`} name="phone" type="tel" autoComplete="tel" placeholder="+91 98765 43210" required minLength={7} maxLength={20} />
      </div>
      <div className="field field-wide">
        <label htmlFor={`${formId}-email`}>Email address</label>
        <input id={`${formId}-email`} name="email" type="email" autoComplete="email" placeholder="you@example.com" required maxLength={254} />
      </div>
      <div className="field field-wide">
        <label htmlFor={`${formId}-goal`}>How can we help?</label>
        <select id={`${formId}-goal`} name="goal" value={goal} onChange={(event) => { setGoal(event.target.value); setCountry(""); setInterest(""); }} required>
          <option value="" disabled>Choose a path</option>
          {pathways.map((pathway) => <option key={pathway}>{pathway}</option>)}
        </select>
      </div>
      {(goal === "Study abroad" || goal === "Work abroad" || country) && (
        <div className="field field-wide">
          <label htmlFor={`${formId}-country`}>Preferred country</label>
          <select id={`${formId}-country`} name="country" value={country} onChange={(event) => setCountry(event.target.value)}>
            <option value="">I’m still exploring</option>
            {countries.map((destination) => <option key={destination}>{destination}</option>)}
          </select>
        </div>
      )}
      {(interest || goal === "Study abroad" || goal === "Work abroad") && (
        <div className="field field-wide">
          <label htmlFor={`${formId}-interest`}>{goal === "Work abroad" ? "Role or industry" : "Course or area of interest"}</label>
          <input
            id={`${formId}-interest`}
            name="interest"
            value={interest}
            onChange={(event) => setInterest(event.target.value)}
            placeholder={goal === "Work abroad" ? "e.g. Data analyst, healthcare" : "e.g. Computer science, business"}
            maxLength={120}
          />
        </div>
      )}
      <input type="hidden" name="section" value={section} />
      {!firebaseConfigured && (
        <p className="form-feedback error" role="status">
          Online enquiries are unavailable. <a href={`mailto:${content.brand.email}`}>Email us instead</a>.
        </p>
      )}
      {feedback && <p className={`form-feedback ${feedback.type}`} role="status">{feedback.text}</p>}
      <button className="submit-button" type="submit" disabled={submitting || !firebaseConfigured}>
        {submitting ? "Sending your enquiry…" : content.contact.submitLabel} <span aria-hidden="true">→</span>
      </button>
    </form>
  );
}
