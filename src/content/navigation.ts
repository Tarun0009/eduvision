import { marketingAdditions } from "./marketing-additions";
import { jobCountries } from "@/features/jobs/countries";
export type NavigationLink = { label: string; href: string; image?: string };
export type NavigationGroup = { title: string; links: NavigationLink[] };
export type NavigationItem = NavigationLink & { groups?: NavigationGroup[] };

const international = "/international-admissions";
const domestic = "/domestic-admissions";
const work = "/work-and-earn-abroad";
const marketing = "/digital-marketing-solutions";

export const educationGroups: NavigationGroup[] = [
  {
    title: "Education",
    links: [
      { label: "About Education", href: "/education" },
      { label: "International Admissions", href: international },
      { label: "Domestic Admissions", href: domestic },
      { label: "MBBS Admissions", href: "/mbbs-admissions" },
      { label: "Study Abroad", href: international },
      {
        label: "Career Counselling",
        href: `${international}/study-abroad-counselling`,
      },
    ],
  },
  {
    title: "International Admissions",
    links: [
      {
        label: "Undergraduate Admissions Abroad",
        href: `${international}/undergraduate-admissions`,
      },
      {
        label: "Postgraduate Admissions Abroad",
        href: `${international}/postgraduate-admissions`,
      },
      { label: "MBBS Abroad", href: `${international}/mbbs-abroad` },
      {
        label: "Study Abroad Counselling",
        href: `${international}/study-abroad-counselling`,
      },
    ],
  },
  {
    title: "Domestic Admissions",
    links: [
      {
        label: "Undergraduate Admissions in India",
        href: `${domestic}/undergraduate-admissions`,
      },
      {
        label: "Postgraduate Admissions in India",
        href: `${domestic}/postgraduate-admissions`,
      },
      {
        label: "MBBS Admissions in India",
        href: `${domestic}/mbbs-admissions-india`,
      },
    ],
  },
];
export const workGroups: NavigationGroup[] = [
  {
    title: "Work & Earn",
    links: [
      { label: "About Work Abroad", href: work },
      { label: "Work Abroad", href: `${work}/work-abroad` },
      { label: "Study & Work", href: `${work}/study-and-work-abroad` },
      { label: "Job Opportunities", href: "/jobs" },
      {
        label: "Application Support",
        href: `${work}/application-and-documentation`,
      },
      { label: "Visa Guidance", href: `${work}/visa-guidance` },
      {
        label: "International Career Counselling",
        href: `${work}/international-career-counselling`,
      },
    ],
  },
  {
    title: "Jobs by Country",
    links: [
      ...jobCountries.map((country) => ({
        label: country.name,
        href: "/jobs/country/" + country.slug,
        image: country.image.src,
      })),
      { label: "Browse All Jobs", href: "/jobs" },
    ],
  },
];
export const marketingGroups: NavigationGroup[] = [
  {
    title: "Performance & Automation",
    links: marketingAdditions.map((label) => ({
      label,
      href: `${marketing}#services`,
    })),
  },
  {
    title: "Digital Marketing",
    links: [
      { label: "SEO Services", href: `${marketing}/seo-services` },
      { label: "Google Ads", href: `${marketing}/google-ads-management` },
      { label: "Meta Ads", href: `${marketing}/meta-ads-management` },
      { label: "Social Media", href: `${marketing}/social-media-marketing` },
      {
        label: "Website Development",
        href: `${marketing}/website-design-development`,
      },
      { label: "Lead Generation", href: `${marketing}/lead-generation` },
    ],
  },
  {
    title: "More Digital Services",
    links: [
      { label: "Content Marketing", href: `${marketing}/content-marketing` },
      { label: "YouTube Marketing", href: `${marketing}/youtube-marketing` },
      {
        label: "Healthcare Digital Marketing",
        href: `${marketing}/healthcare-digital-marketing`,
      },
      { label: "Online Reputation Management", href: `${marketing}#services` },
      {
        label: "Graphic Designing & Video Editing",
        href: `${marketing}#services`,
      },
    ],
  },
];
export const mainNavigation: NavigationItem[] = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about-us" },
  { label: "Admissions", href: "/education", groups: educationGroups },
  { label: "Work & Earn Abroad", href: work, groups: workGroups },
  { label: "Digital Marketing", href: marketing, groups: marketingGroups },
  { label: "Blog", href: "/blog" },
  { label: "Contact Us", href: "/contact-us" },
];
export const footerGroups: NavigationGroup[] = [
  {
    title: "Company",
    links: [
      { label: "About Us", href: "/about-us" },
      { label: "Our Team", href: "/our-team" },
      { label: "Why Choose Us", href: "/why-choose-us" },
      { label: "Careers", href: "/careers" },
    ],
  },
  {
    title: "Education",
    links: [
      { label: "International Admissions", href: international },
      { label: "Domestic Admissions", href: domestic },
      { label: "MBBS Admissions", href: "/mbbs-admissions" },
    ],
  },
  {
    title: "Work Abroad",
    links: [
      { label: "Work Opportunities", href: `${work}/work-abroad` },
      { label: "Study & Work Abroad", href: `${work}/study-and-work-abroad` },
      {
        label: "Career Counselling",
        href: `${work}/international-career-counselling`,
      },
    ],
  },
  { title: "Digital Marketing", links: marketingGroups[1].links.slice(0, 5) },
  {
    title: "Resources",
    links: [
      { label: "Blog", href: "/blog" },
      { label: "FAQs", href: "/faqs" },
      { label: "Events", href: "/events" },
      { label: "Contact Us", href: "/contact-us" },
      { label: "Success Stories", href: "/success-stories" },
      { label: "Student Resources", href: "/student-resources" },
    ],
  },
];
