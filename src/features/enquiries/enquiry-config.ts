import type { WebsitePage } from "@/content/page-catalog";
import type { LeadContext } from "./types";

export const enquiryServices = ["International Admissions", "Domestic Admissions", "MBBS Admissions", "Work & Earn Abroad", "Study & Work Abroad", "Digital Marketing Solutions", "School & Student Outreach"];
const aliases: Record<string, string> = { "Study abroad": "International Admissions", "Work abroad": "Work & Earn Abroad", "Domestic Study": "Domestic Admissions", "Study in India": "Domestic Admissions", "Digital marketing": "Digital Marketing Solutions" };
export const normalizeEnquiryService = (value: string) => aliases[value] ?? value;
export const enquirySections: Record<string, string> = {
  "International Admissions": "study-abroad", "Domestic Admissions": "domestic-study", "MBBS Admissions": "general",
  "Work & Earn Abroad": "work-abroad", "Study & Work Abroad": "work-abroad", "Digital Marketing Solutions": "digital-marketing", "School & Student Outreach": "general",
};
export const requirementPrompts: Record<string, string> = {
  "International Admissions": "Tell us about your qualifications, preferred program and study destination.",
  "Domestic Admissions": "Tell us about your qualifications, preferred course and college options in India.",
  "MBBS Admissions": "Tell us about your medical study plans, qualifications and preferred destination.",
  "Work & Earn Abroad": "Tell us about your qualifications, work experience and career goals.",
  "Study & Work Abroad": "Tell us about your study plans and the work pathways you want to understand.",
  "Digital Marketing Solutions": "Tell us about your business, website and marketing requirements.",
  "School & Student Outreach": "Tell us about your school, student year groups and preferred session format.",
};

export function pageEnquiryContext(page: WebsitePage): LeadContext {
  const goal = page.path.includes("mbbs") ? "MBBS Admissions"
    : page.path.startsWith("/domestic-admissions") ? "Domestic Admissions"
    : page.path.includes("study-and-work") ? "Study & Work Abroad"
    : page.path === "/partner-with-us" || page.path === "/school-student-outreach" ? "School & Student Outreach"
    : page.vertical === "education" ? "International Admissions"
    : page.vertical === "work" ? "Work & Earn Abroad"
    : page.vertical === "marketing" ? "Digital Marketing Solutions" : "";
  const section = page.path.startsWith("/domestic-admissions") ? "domestic-study"
    : page.path.startsWith("/international-admissions") ? "study-abroad"
    : enquirySections[goal] ?? "general";
  return { goal, interest: goal ? page.label : "", section };
}
