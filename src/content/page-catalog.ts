import authoredPages from "./website-pages.json";
import faqs from "./website-faqs.json";
import topics from "./blog-topics.json";
import { homepage } from "./homepage";
import { marketingAdditions } from "./marketing-additions";

export type Vertical = "education" | "work" | "marketing" | "company" | "resource" | "conversion" | "legal";
export type PageKind = "service" | "standard" | "about" | "blog" | "stories" | "contact" | "hub" | "team" | "careers" | "events" | "faqs" | "form" | "thank-you" | "policy";
export type ContentSection = { title: string; paragraphs: string[]; items: string[] };
export type WebsitePage = {
  path: string; label: string; vertical: Vertical; kind: PageKind;
  title: string; metaTitle: string; intro: string[]; sections: ContentSection[];
  cta: string; note: string; subtitle?: string; related?: string[]; noindex?: boolean;
};

const authored = authoredPages as WebsitePage[];
export const websiteFaqs = faqs;
export const blogTopics = topics;

function additional(path: string, label: string, vertical: Vertical, kind: PageKind, intro: string[] = [], extra: Partial<WebsitePage> = {}): WebsitePage {
  return { path, label, vertical, kind, title: label, metaTitle: `${label} | Eduvision Enterprises`, intro, sections: [], cta: "", note: "", ...extra };
}

const supplementary: WebsitePage[] = [
  additional("/education", "Education", "education", "hub", [homepage.services[0].description], { title: "International & Domestic Admissions", related: ["/international-admissions", "/domestic-admissions", "/mbbs-admissions", "/international-admissions/study-abroad-counselling"] }),
  additional("/mbbs-admissions", "MBBS Admissions", "education", "hub", ["Dreaming of becoming a doctor? Explore international medical education opportunities with professional admission guidance.", "We provide guidance to students and parents regarding medical admission pathways, eligibility requirements, counselling procedures and documentation."], { related: ["/international-admissions/mbbs-abroad", "/domestic-admissions/mbbs-admissions-india"] }),
  additional("/work-and-earn-abroad/visa-guidance", "Visa Guidance", "work", "standard", [faqs.find(item => item.question === "Do you provide visa assistance?")!.answer], { note: "Employment placement, job offers and visa approvals are not guaranteed.", related: ["/work-and-earn-abroad/application-and-documentation", "/work-and-earn-abroad/study-and-work-abroad"] }),
  additional("/our-team", "Our Team", "company", "team", ["Leadership and team profiles"]),
  additional("/careers", "Careers", "company", "careers", ["Job openings and recruitment"]),
  additional("/events", "Events & Webinars", "resource", "events", ["Seminars and upcoming sessions"], { related: ["/school-student-outreach", "/partner-with-us"] }),
  additional("/faqs", "FAQs", "resource", "faqs", ["Common questions about services"]),
  additional("/student-resources", "Student Resources", "resource", "hub", [], { related: ["/international-admissions", "/domestic-admissions", "/mbbs-admissions", "/international-admissions/study-abroad-counselling", "/school-student-outreach", "/faqs"] }),
  additional("/free-consultation", "Free Consultation", "conversion", "form", [homepage.final.description], { title: "Get Free Consultation" }),
  additional("/apply-now", "Apply Now", "conversion", "form", ["Student admission enquiry"]),
  additional("/enquiry-form", "Enquiry Form", "conversion", "form", ["Connect with our team and tell us about your goals."], { title: "Enquire Now" }),
  additional("/partner-with-us", "Partner With Us", "conversion", "form", [homepage.outreach.paragraphs[1]], { title: "Partner With Us for a School Session" }),
  additional("/thank-you", "Thank You", "conversion", "thank-you", [], { noindex: true }),
  additional("/privacy-policy", "Privacy Policy", "legal", "policy", ["Personal data and privacy"]),
  additional("/terms-and-conditions", "Terms & Conditions", "legal", "policy", ["Website and service terms"], { noindex: true }),
  additional("/disclaimer", "Disclaimer", "legal", "policy", [], { sections: [
    { title: "Education", paragraphs: ["Admission eligibility, entrance examination requirements, university recognition and licensing conditions depend on the destination and applicable Indian regulations.", "All admissions remain subject to applicable NEET, regulatory, merit and counselling requirements."], items: [] },
    { title: "Employment and visas", paragraphs: ["Employment placement, job offers and visa approvals are not guaranteed.", "Work rights and permitted working hours depend on the destination country's immigration regulations and visa conditions."], items: [] },
  ] }),
  additional("/refund-policy", "Refund & Cancellation", "legal", "policy", ["Applicable payment and refund terms"], { noindex: true }),
];

export const websitePages = [...authored.map(page=>page.path==="/digital-marketing-solutions"?{...page,sections:page.sections.map((section,index)=>index===0?{...section,items:[...section.items,...marketingAdditions]}:section)}:page), ...supplementary];
export const getWebsitePage = (path: string) => websitePages.find(page => page.path === path);
export const childPages = (page: WebsitePage) => page.related
  ? page.related.map(path => getWebsitePage(path)).filter((item): item is WebsitePage => Boolean(item))
  : websitePages.filter(item => item.path.startsWith(`${page.path}/`));

export const verticalLabels: Record<Vertical, string> = {
  education: "Education", work: "Work & Earn Abroad", marketing: "Digital Marketing Solutions",
  company: "Eduvision Enterprises Pvt. Ltd.", resource: "Resources", conversion: "Connect with our team", legal: "Eduvision Enterprises Pvt. Ltd.",
};

export function pageImage(page: WebsitePage) {
  if (page.vertical === "work") return { src: "/images/work-abroad.webp", alt: "Professionals working together in an office" };
  if (page.vertical === "marketing") return { src: "/images/digital-marketing.webp", alt: "Website analytics and digital campaign performance" };
  if (page.path.startsWith("/domestic")) return { src: "/images/study-india.webp", alt: "Students spending time together on campus" };
  if (page.vertical === "education") return { src: "/images/study-abroad.webp", alt: "Graduates celebrating their academic achievement" };
  if (page.kind === "about") return { src: "/images/students-campus.webp", alt: "Students discussing their academic plans" };
  return undefined;
}
