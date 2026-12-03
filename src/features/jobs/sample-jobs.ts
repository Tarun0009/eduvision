import { emptyJob, type Job } from "./types";
// Demonstration listings only. Never seed these into the live jobs collection.
const roles = [
  [
    "registered-nurse-uae",
    "Registered Nurse",
    "united-arab-emirates",
    "Dubai",
    "2–5 years",
    "Healthcare qualification and relevant nursing experience.\nAbility to communicate clearly with patients and clinical teams.",
  ],
  [
    "software-developer-germany",
    "Software Developer",
    "germany",
    "Berlin",
    "2–4 years",
    "Experience building and maintaining web applications.\nStrong problem-solving and collaboration skills.",
  ],
  [
    "hospitality-supervisor-uk",
    "Hospitality Supervisor",
    "united-kingdom",
    "London",
    "2–5 years",
    "Experience supporting hospitality operations.\nStrong guest service and team coordination skills.",
  ],
  [
    "logistics-coordinator-canada",
    "Logistics Coordinator",
    "canada",
    "Toronto",
    "1–3 years",
    "Experience coordinating deliveries or inventory.\nClear communication and accurate record keeping.",
  ],
  [
    "electrical-technician-australia",
    "Electrical Technician",
    "australia",
    "Melbourne",
    "3–5 years",
    "Relevant technical qualification and practical experience.\nAbility to follow documented safety procedures.",
  ],
  [
    "customer-support-ireland",
    "Customer Support Specialist",
    "ireland",
    "Dublin",
    "1–3 years",
    "Experience supporting customers by email or phone.\nStrong written communication and attention to detail.",
  ],
];
export const sampleJobs: Job[] = roles.map(
  ([slug, title, country, city, experience, requirements]) => ({
    ...emptyJob(),
    slug: "sample-" + slug,
    title,
    employer: "",
    country,
    city,
    experience,
    summary: `${title} in ${city}. Review the role requirements and share your experience and résumé.`,
    description:
      (
        {
          "registered-nurse-uae":
            "Support patient care, maintain clinical records and work with the wider healthcare team.",
          "software-developer-germany":
            "Build and maintain web applications, review code and collaborate with product and engineering teams.",
          "hospitality-supervisor-uk":
            "Coordinate daily hospitality operations, support the service team and help resolve guest enquiries.",
          "logistics-coordinator-canada":
            "Coordinate deliveries, maintain inventory records and communicate with suppliers and operations teams.",
          "electrical-technician-australia":
            "Support electrical installation and maintenance, identify faults and follow documented safety procedures.",
          "customer-support-ireland":
            "Respond to customer enquiries, maintain accurate support records and coordinate with colleagues to resolve issues.",
        } as Record<string, string>
      )[slug] ?? "",
    requirements,
    featured: true,
    confirmed: false,
  }),
);
export const SAMPLE_APPLICATIONS_KEY = "eduvision.sample-job-applications";
