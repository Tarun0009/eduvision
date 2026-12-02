"use client";

import { useSearchParams } from "next/navigation";
import LeadForm, { type LeadContext } from "@/features/enquiries/LeadForm";
import { useSiteContent } from "@/components/providers/ContentProvider";

const allowedSections = ["general", "study-abroad", "work-abroad", "domestic-study", "digital-marketing"];

export default function LeadFormFromQuery() {
  const pathways = useSiteContent();
  const allowedGoals = pathways.contact.goals;
  const searchParams = useSearchParams();
  const requestedCountry = searchParams.get("country") ?? "";
  const validCountries = [
    ...pathways.study.countries,
    ...pathways.work.countries,
  ].map((destination) => destination.country);
  const goalParam = searchParams.get("goal") ?? "";
  const requestedGoal = goalParam === "Study in India" ? "Domestic Study" : goalParam;
  const sectionParam = searchParams.get("section") ?? "";
  const requestedSection = sectionParam === "study-in-india" ? "domestic-study" : sectionParam;
  const context: LeadContext = {
    goal: allowedGoals.includes(requestedGoal) ? requestedGoal : "",
    country: validCountries.includes(requestedCountry) ? requestedCountry : "",
    interest: searchParams.get("interest")?.slice(0, 120) ?? "",
    section: allowedSections.includes(requestedSection) ? requestedSection : "",
  };
  const key = searchParams.toString();

  return <LeadForm key={key} context={context} />;
}
