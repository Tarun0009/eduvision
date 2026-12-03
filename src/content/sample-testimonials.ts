import type { SiteContent } from "@/lib/site-content";

type TestimonialItem = SiteContent["testimonials"]["items"][number];

/**
 * Local development samples, shown only when Firebase is unconfigured and no
 * testimonials are published. Add real reviews via /admin/settings -> Testimonials.
 */
export const sampleTestimonials: TestimonialItem[] = [
  {
    name: "Aarav Mehta (Sample)",
    detail: "MSc Computer Science · United Kingdom",
    quote:
      "EduVision helped me shortlist universities that genuinely matched my academic profile and budget, and kept every application and visa document clear from day one.",
    imageUrl: "",
    imageAlt: "",
    sourceUrl: "",
    consentConfirmed: true,
    visible: true,
  },
  {
    name: "Priya Nair (Sample)",
    detail: "International Career Guidance · Germany",
    quote:
      "From structuring my CV for European employers to preparing for interviews and relocation steps, the team gave practical, step-by-step guidance without false promises.",
    imageUrl: "",
    imageAlt: "",
    sourceUrl: "",
    consentConfirmed: true,
    visible: true,
  },
  {
    name: "Rohan Malhotra (Sample)",
    detail: "Healthcare Clinic · Digital Marketing Solutions",
    quote:
      "Their search and Google Ads plan brought structure to our patient enquiries. Every deliverable, landing page update and monthly metric was transparent.",
    imageUrl: "",
    imageAlt: "",
    sourceUrl: "",
    consentConfirmed: true,
    visible: true,
  },
];
