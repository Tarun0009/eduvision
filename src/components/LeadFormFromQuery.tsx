"use client";

import { useSearchParams } from "next/navigation";
import LeadForm, { type LeadContext } from "@/components/LeadForm";
import { useSiteContent } from "./ContentProvider";

const allowedSections = ["general", "study-abroad", "work-abroad", "study-in-india", "digital-marketing"];

export default function LeadFormFromQuery() {
  const pathways = useSiteContent();
  const allowedGoals = pathways.contact.goals;
  const searchParams = useSearchParams();
  const requestedCountry = searchParams.get("country") ?? "";
  const validCountries = [
    ...pathways.study.countries,
    ...pathways.work.countries,
  ].map((destination) => destination.country);
  const requestedGoal = searchParams.get("goal") ?? "";
  const requestedSection = searchParams.get("section") ?? "";
  const context: LeadContext = {
    goal: allowedGoals.includes(requestedGoal) ? requestedGoal : "",
    country: validCountries.includes(requestedCountry) ? requestedCountry : "",
    interest: searchParams.get("interest")?.slice(0, 120) ?? "",
    section: allowedSections.includes(requestedSection) ? requestedSection : "",
  };
  const key = searchParams.toString();

  return <LeadForm key={key} context={context} />;
}
