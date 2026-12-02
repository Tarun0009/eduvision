"use client";

import { useState, type FormEvent } from "react";
import { addDoc, collection, serverTimestamp } from "firebase/firestore";
import { db } from "@/lib/firebase";
import { useSiteContent } from "@/components/providers/ContentProvider";
import type { LeadContext } from "./types";

export function useLeadForm(context?: LeadContext) {
  const content = useSiteContent();
  const pathways = content.contact.goals;
  const contextKey = JSON.stringify([context?.goal, context?.country, context?.interest, context?.section]);
  const [submitting, setSubmitting] = useState(false);
  const [feedback, setFeedback] = useState<{ type: "error" | "success"; text: string } | null>(null);
  const [selection, setSelection] = useState<{ contextKey: string; goal?: string; country?: string; interest?: string }>({ contextKey });
  const overrides = selection.contextKey === contextKey ? selection : { contextKey };
  const { goal: goalOverride, country: countryOverride, interest: interestOverride } = overrides;
  const requestedGoal = goalOverride ?? (context?.goal || ({ "study-in-india": "Domestic Study", "domestic-study": "Domestic Study", "digital-marketing": "Digital marketing" }[context?.section ?? ""] ?? ""));
  const goal = pathways.includes(requestedGoal) ? requestedGoal : "";
  const country = countryOverride ?? context?.country ?? "";
  const interest = interestOverride ?? context?.interest ?? "";
  const section = ({ "Study abroad": "study-abroad", "Work abroad": "work-abroad", "Domestic Study": "domestic-study", "Digital marketing": "digital-marketing" } as Record<string, string>)[goal] ?? (context?.section || "general");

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
    if (formData.get("website")) return;
    const name = String(formData.get("name") ?? "").trim();
    const email = String(formData.get("email") ?? "").trim();
    const phone = String(formData.get("phone") ?? "").trim();
    const selectedGoal = String(formData.get("goal") ?? "");
    const selectedCountry = String(formData.get("country") ?? "");
    const selectedInterest = String(formData.get("interest") ?? "").trim();
    const selectedSection = String(formData.get("section") ?? "");
    const message = String(formData.get("message") ?? "").trim();

    if (name.length < 2) {
      setFeedback({ type: "error", text: "Please enter a name with at least two characters." });
      return;
    }

    if (!pathways.includes(selectedGoal) || !/^[+\d][\d\s().-]{6,19}$/.test(phone) || phone.replace(/\D/g, "").length < 7) {
      setFeedback({ type: "error", text: "Please choose a service and enter a valid phone number, including your country code." });
      return;
    }

    if (message.length > 2000) {
      setFeedback({ type: "error", text: "Please keep your message to 2,000 characters or fewer." });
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
        message,
        section: selectedSection,
        sourcePath: window.location.pathname.slice(0, 200),
        status: "new",
        createdAt: serverTimestamp(),
      });
      form.reset();
      setSelection({ contextKey, goal: "", country: "", interest: "" });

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

  const selectGoal = (value: string) => setSelection({ contextKey, goal: value, country: "", interest: "" });
  return { content, pathways, goal, country, interest, section, submitting, feedback, handleSubmit, selectGoal };
}
