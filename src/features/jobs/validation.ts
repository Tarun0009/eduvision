import { jobCountry } from "./countries";
import {
  availabilityOptions,
  employmentTypes,
  type Job,
  type Applicant,
} from "./types";
export const validJobSlug = (value: string) =>
  /^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(value) &&
  value.length >= 3 &&
  value.length <= 100 &&
  !["apply", "track", "country", "new", "preview"].includes(value);
export function closingTimestamp(date: string) {
  if (!date) return 0;
  if (
    !/^\d{4}-\d{2}-\d{2}$/.test(date) ||
    !Number.isFinite(Date.parse(date)) ||
    new Date(date).toISOString().slice(0, 10) !== date
  )
    return NaN;
  return Date.parse(date + "T18:29:59.999Z");
}
export function validateJob(value: unknown, publish = false): string[] {
  if (!value || typeof value !== "object" || Array.isArray(value))
    return ["Invalid job record."];
  const p = value as Job;
  const fields: Record<string, number> = {
    slug: 100,
    title: 140,
    employer: 140,
    country: 80,
    city: 100,
    employmentType: 30,
    experience: 120,
    salary: 120,
    summary: 400,
    description: 10000,
    requirements: 6000,
    benefits: 4000,
    closingDate: 10,
  };
  if (
    Object.keys(p).some(
      (k) =>
        !Object.hasOwn(fields, k) &&
        !["closingAt", "featured", "confirmed"].includes(k),
    )
  )
    return ["Unsupported job fields."];
  const errors: string[] = [];
  for (const [key, max] of Object.entries(fields))
    if (
      typeof p[key as keyof Job] !== "string" ||
      (p[key as keyof Job] as string).length > max
    )
      errors.push("Check " + key + " (maximum " + max + " characters).");
  if (errors.length) return errors;
  if (!validJobSlug(p.slug))
    errors.push(
      "Choose a unique URL with 3–100 lowercase letters, numbers and single hyphens.",
    );
  if (p.title.trim().length < 3) errors.push("Add a job title.");
  if (!jobCountry(p.country)) errors.push("Choose a supported country.");
  if (
    !employmentTypes.includes(
      p.employmentType as (typeof employmentTypes)[number],
    )
  )
    errors.push("Choose an employment type.");
  if (typeof p.featured !== "boolean" || typeof p.confirmed !== "boolean")
    errors.push("Invalid publication settings.");
  if (
    !Number.isSafeInteger(p.closingAt) ||
    p.closingAt !== closingTimestamp(p.closingDate)
  )
    errors.push("Choose a valid closing date.");
  if (publish) {
    for (const key of [
      "employer",
      "city",
      "experience",
      "summary",
      "description",
      "requirements",
    ] as const)
      if (!p[key].trim()) errors.push("Add " + key + " before publishing.");
    if (!p.confirmed)
      errors.push("Confirm the vacancy details and permission to publish.");
  }
  return errors;
}
export function validateApplicant(p: Applicant) {
  const errors: string[] = [];
  const fields: Record<Exclude<keyof Applicant, "consent">, number> = {
    name: 100,
    email: 254,
    phone: 20,
    city: 120,
    qualification: 200,
    currentRole: 140,
    experience: 2,
    skills: 1000,
    availability: 40,
    message: 2000,
  };
  for (const [key, max] of Object.entries(fields))
    if (
      typeof p[key as keyof Applicant] !== "string" ||
      (p[key as keyof Applicant] as string).length > max
    )
      errors.push("Check " + key + ".");
  if (errors.length) return errors;
  if (
    p.name.trim().length < 2 ||
    !p.city.trim() ||
    !p.qualification.trim() ||
    !p.currentRole.trim() ||
    !p.skills.trim()
  )
    errors.push(
      "Complete your name, location, education, current role and skills.",
    );
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(p.email))
    errors.push("Enter a valid email address.");
  if (
    !/^\+?[\d\s()-]{7,20}$/.test(p.phone) ||
    p.phone.replace(/\D/g, "").length < 7
  )
    errors.push("Enter a valid phone number.");
  if (!/^\d{1,2}$/.test(p.experience) || Number(p.experience) > 60)
    errors.push("Enter 0–60 years of experience.");
  if (!availabilityOptions.includes(p.availability))
    errors.push("Choose your availability.");
  if (p.consent !== true)
    errors.push("Please confirm permission to review your application.");
  return errors;
}
export async function validateResume(file: File) {
  if (
    file.type !== "application/pdf" ||
    !file.name.toLowerCase().endsWith(".pdf") ||
    file.size < 5 ||
    file.size > 5 * 1024 * 1024
  )
    throw new Error("Choose a PDF résumé up to 5 MB.");
  if (
    new TextDecoder().decode(await file.slice(0, 5).arrayBuffer()) !== "%PDF-"
  )
    throw new Error("This file is not a valid PDF.");
}
