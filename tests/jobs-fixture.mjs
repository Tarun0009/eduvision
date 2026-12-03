import { moduleUrl } from "./blog-fixture.mjs";
export const jobTypesUrl = moduleUrl("../src/features/jobs/types.ts");
export const countriesUrl = moduleUrl("../src/features/jobs/countries.ts", {
  "@/lib/destination-images": moduleUrl("../src/lib/destination-images.ts"),
});
export const jobValidationUrl = moduleUrl(
  "../src/features/jobs/validation.ts",
  { "./countries": countriesUrl, "./types": jobTypesUrl },
);
export const {
  validateJob,
  validateApplicant,
  validateResume,
  closingTimestamp,
} = await import(jobValidationUrl);
export const { emptyJob, emptyApplicant, isJobOpen } = await import(
  jobTypesUrl
);
export const samplesUrl = moduleUrl("../src/features/jobs/sample-jobs.ts", {
  "./types": jobTypesUrl,
});
export const { sampleJobs } = await import(samplesUrl);
export const completeJob = (slug = "test-vacancy") => ({
  ...sampleJobs[0],
  slug,
  employer: "Test Employer",
  confirmed: true,
});
export const applicant = {
  ...emptyApplicant(),
  name: "Test Applicant",
  email: "test@example.com",
  phone: "+919876543210",
  city: "Pune, India",
  qualification: "Test qualification",
  currentRole: "Test role",
  experience: "3",
  skills: "Test skills",
  availability: "Within 30 days",
  consent: true,
};
