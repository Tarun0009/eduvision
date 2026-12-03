export const employmentTypes = [
  "Full-time",
  "Part-time",
  "Contract",
  "Temporary",
] as const;
export type Job = {
  slug: string;
  title: string;
  employer: string;
  country: string;
  city: string;
  employmentType: string;
  experience: string;
  salary: string;
  summary: string;
  description: string;
  requirements: string;
  benefits: string;
  closingDate: string;
  closingAt: number;
  featured: boolean;
  confirmed: boolean;
};
export const emptyJob = (): Job => ({
  slug: "",
  title: "",
  employer: "",
  country: "united-arab-emirates",
  city: "",
  employmentType: "Full-time",
  experience: "",
  salary: "",
  summary: "",
  description: "",
  requirements: "",
  benefits: "",
  closingDate: "",
  closingAt: 0,
  featured: false,
  confirmed: false,
});
export const jobStatuses = [
  "submitted",
  "reviewing",
  "shortlisted",
  "interview",
  "offered",
  "unsuccessful",
] as const;
export type ApplicationStatus = (typeof jobStatuses)[number];
export const statusLabels: Record<ApplicationStatus, string> = {
  submitted: "Application received",
  reviewing: "Under review",
  shortlisted: "Shortlisted",
  interview: "Interview stage",
  offered: "Offer stage",
  unsuccessful: "Not selected",
};
export type Applicant = {
  name: string;
  email: string;
  phone: string;
  city: string;
  qualification: string;
  currentRole: string;
  experience: string;
  skills: string;
  availability: string;
  message: string;
  consent: boolean;
};
export const emptyApplicant = (): Applicant => ({
  name: "",
  email: "",
  phone: "",
  city: "",
  qualification: "",
  currentRole: "",
  experience: "",
  skills: "",
  availability: "",
  message: "",
  consent: false,
});
export const availabilityOptions = [
  "Immediately",
  "Within 15 days",
  "Within 30 days",
  "Within 60 days",
  "Within 90 days",
  "To be discussed",
];
export type JobApplication = Applicant & {
  id: string;
  applicantId: string;
  jobId: string;
  jobTitle: string;
  employer: string;
  country: string;
  resumePath: string;
  resumeName: string;
  resumeSize: number;
  status: ApplicationStatus;
  statusMessage: string;
  createdAt: unknown;
  updatedAt: unknown;
  updatedBy: string;
  sourcePath: string;
};
export type ApplicationNotes = { assignedTo: string; notes: string };
export const applicationReference = (id: string) =>
  "EV-" + id.slice(0, 12).toUpperCase();
export function applicationDate(value: unknown) {
  if (typeof value === "string") return value;
  const timestamp = value as { toDate?: () => Date } | null;
  return timestamp?.toDate?.().toISOString() ?? "";
}
export const isJobOpen = (job: Job, now?: number) =>
  job.closingAt === 0 || job.closingAt > (now ?? Date.now());
