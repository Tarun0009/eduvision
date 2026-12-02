"use client";

import { useSearchParams } from "next/navigation";
import LeadForm, { type LeadContext } from "@/features/enquiries/LeadForm";
import { useSiteContent } from "@/components/providers/ContentProvider";
import { enquiryServices, normalizeEnquiryService } from "./enquiry-config";

const allowedSections = ["general", "study-abroad", "work-abroad", "domestic-study", "digital-marketing"];

export default function LeadFormFromQuery({ defaultContext }: { defaultContext?: LeadContext }) {
  const pathways = useSiteContent();
  const allowedGoals = enquiryServices;
  const searchParams = useSearchParams();
  const requestedCountry = searchParams.get("country") ?? "";
  const validCountries = [
    ...pathways.study.countries,
    ...pathways.work.countries,
  ].map((destination) => destination.country);
  const goalParam = searchParams.get("goal") ?? "";
  const requestedGoal = normalizeEnquiryService(goalParam);
  const sectionParam = searchParams.get("section") ?? "";
  const requestedSection = sectionParam === "study-in-india" ? "domestic-study" : sectionParam;
  const context: LeadContext = {
    goal: allowedGoals.includes(requestedGoal) ? requestedGoal : defaultContext?.goal ?? "",
    country: validCountries.includes(requestedCountry) ? requestedCountry : "",
    interest: searchParams.get("interest")?.slice(0, 120) ?? defaultContext?.interest ?? "",
    section: allowedSections.includes(requestedSection) ? requestedSection : defaultContext?.section ?? "",
  };
  return <LeadForm context={context} />;
}
